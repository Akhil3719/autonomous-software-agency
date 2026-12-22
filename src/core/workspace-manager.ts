import * as fs from 'fs';
import * as path from 'path';
import { AgentRole, FileEntry, WorktreeBranch } from '../types.js';

export class WorkspaceManager {
  private baseDir: string;
  private projectRoot: string;
  private branches: Map<string, WorktreeBranch> = new Map();
  private mergedFiles: Map<string, FileEntry> = new Map();

  constructor(baseDir: string, projectId: string) {
    this.baseDir = baseDir;
    this.projectRoot = path.join(baseDir, '.agency', 'projects', projectId);
    this.ensureDir(this.projectRoot);
  }

  private ensureDir(dirPath: string) {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  }

  createBranch(branchName: string, role: AgentRole): WorktreeBranch {
    const branchDir = path.join(this.projectRoot, 'branches', branchName);
    this.ensureDir(branchDir);

    const branch: WorktreeBranch = {
      branchName,
      role,
      files: new Map()
    };
    this.branches.set(branchName, branch);
    return branch;
  }

  writeFileToBranch(branchName: string, relativePath: string, content: string, author: AgentRole): FileEntry {
    let branch = this.branches.get(branchName);
    if (!branch) {
      branch = this.createBranch(branchName, author);
    }

    const branchDir = path.join(this.projectRoot, 'branches', branchName);
    const fullPath = path.join(branchDir, relativePath);
    this.ensureDir(path.dirname(fullPath));

    fs.writeFileSync(fullPath, content, 'utf8');

    const entry: FileEntry = {
      path: relativePath.replace(/\\/g, '/'),
      content,
      author,
      timestamp: new Date().toISOString()
    };

    branch.files.set(entry.path, entry);
    return entry;
  }

  getBranchFiles(branchName: string): FileEntry[] {
    const branch = this.branches.get(branchName);
    return branch ? Array.from(branch.files.values()) : [];
  }

  mergeBranches(): { conflicts: string[]; mergedFiles: FileEntry[] } {
    const conflicts: string[] = [];
    this.mergedFiles.clear();

    const fileMap: Map<string, { entry: FileEntry; branch: string }[]> = new Map();

    for (const [branchName, branch] of this.branches.entries()) {
      for (const [relPath, entry] of branch.files.entries()) {
        const list = fileMap.get(relPath) || [];
        list.push({ entry, branch: branchName });
        fileMap.set(relPath, list);
      }
    }

    for (const [relPath, entries] of fileMap.entries()) {
      if (entries.length === 1) {
        this.mergedFiles.set(relPath, entries[0].entry);
      } else {
        // Simple conflict detector / intelligent union for package.json or code
        const first = entries[0].entry;
        const allIdentical = entries.every(e => e.entry.content === first.content);
        if (allIdentical) {
          this.mergedFiles.set(relPath, first);
        } else if (relPath.endsWith('package.json')) {
          // Merge package.json dependencies
          try {
            const mergedPkg: Record<string, any> = {};
            for (const item of entries) {
              const parsed = JSON.parse(item.entry.content);
              Object.assign(mergedPkg, parsed);
              mergedPkg.dependencies = { ...(mergedPkg.dependencies || {}), ...(parsed.dependencies || {}) };
              mergedPkg.devDependencies = { ...(mergedPkg.devDependencies || {}), ...(parsed.devDependencies || {}) };
            }
            this.mergedFiles.set(relPath, {
              path: relPath,
              content: JSON.stringify(mergedPkg, null, 2),
              author: 'tech_lead',
              timestamp: new Date().toISOString()
            });
          } catch {
            conflicts.push(relPath);
            this.mergedFiles.set(relPath, entries[entries.length - 1].entry);
          }
        } else {
          // Tech lead takes the most recent or combines
          this.mergedFiles.set(relPath, entries[entries.length - 1].entry);
        }
      }
    }

    return {
      conflicts,
      mergedFiles: Array.from(this.mergedFiles.values())
    };
  }

  exportFinalBuild(outputDirName: string): { outputPath: string; fileCount: number; linesOfCode: number } {
    const outputPath = path.join(this.baseDir, 'output', outputDirName);
    this.ensureDir(outputPath);

    let linesOfCode = 0;

    for (const [relPath, entry] of this.mergedFiles.entries()) {
      const targetPath = path.join(outputPath, relPath);
      this.ensureDir(path.dirname(targetPath));
      fs.writeFileSync(targetPath, entry.content, 'utf8');
      linesOfCode += entry.content.split('\n').length;
    }

    return {
      outputPath,
      fileCount: this.mergedFiles.size,
      linesOfCode
    };
  }
}
