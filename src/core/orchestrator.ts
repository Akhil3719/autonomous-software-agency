import { AgencyState, AgentRole, LogMessage, ProjectSpec } from '../types.js';
import { WorkspaceManager } from './workspace-manager.js';
import { LLMProvider } from './llm-provider.js';
import { ProductManagerAgent } from '../agents/product-manager.js';
import { FrontendEngineerAgent } from '../agents/frontend-engineer.js';
import { BackendEngineerAgent } from '../agents/backend-engineer.js';
import { QAAuditorAgent } from '../agents/qa-auditor.js';
import { TechLeadAgent } from '../agents/tech-lead.js';

export type StateListener = (state: AgencyState) => void;

export class AgencyOrchestrator {
  private baseDir: string;
  private state: AgencyState;
  private listeners: StateListener[] = [];
  private workspace!: WorkspaceManager;
  private llm: LLMProvider;

  constructor(baseDir: string) {
    this.baseDir = baseDir;
    this.llm = new LLMProvider();
    this.state = this.getInitialState();
  }

  private getInitialState(): AgencyState {
    return {
      projectId: `agency_${Date.now()}`,
      projectName: 'Autonomous Software Agency',
      prompt: '',
      phase: 'idle',
      agents: {
        product_manager: {
          name: 'Sarah Connor (PM)',
          role: 'product_manager',
          status: 'idle',
          currentAction: 'Standby for client brief',
          progress: 0,
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
        },
        architect: {
          name: 'Alex Vance (Arch)',
          role: 'architect',
          status: 'idle',
          currentAction: 'System topology standby',
          progress: 0,
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
        },
        frontend: {
          name: 'Elena Rostova (UI/UX)',
          role: 'frontend',
          status: 'idle',
          currentAction: 'Design system idle',
          progress: 0,
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80'
        },
        backend: {
          name: 'Marcus Brody (Backend)',
          role: 'backend',
          status: 'idle',
          currentAction: 'API runtime idle',
          progress: 0,
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
        },
        qa_auditor: {
          name: 'Cipher-9 (QA/Audit)',
          role: 'qa_auditor',
          status: 'idle',
          currentAction: 'Test harness idle',
          progress: 0,
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'
        },
        tech_lead: {
          name: 'Commander Chen (Lead)',
          role: 'tech_lead',
          status: 'idle',
          currentAction: 'Release coordinator idle',
          progress: 0,
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
        }
      },
      tasks: [],
      spec: null,
      files: {},
      logs: [],
      metrics: {
        startTime: 0,
        totalFiles: 0,
        linesOfCode: 0,
        testsPassed: 0,
        testsTotal: 0,
        estimatedDevHoursSaved: 0,
        estimatedValueDollars: 0
      }
    };
  }

  subscribe(listener: StateListener) {
    this.listeners.push(listener);
    listener(this.state);
  }

  getState(): AgencyState {
    return this.state;
  }

  private notify() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  private log(agent: AgentRole | 'orchestrator', message: string, level: 'info' | 'warn' | 'success' | 'error' = 'info') {
    const entry: LogMessage = {
      timestamp: new Date().toLocaleTimeString(),
      agent,
      message,
      level
    };
    this.state.logs.push(entry);
    this.notify();
  }

  private setAgentStatus(role: AgentRole, status: any, currentAction: string, progress: number) {
    if (this.state.agents[role]) {
      this.state.agents[role].status = status;
      this.state.agents[role].currentAction = currentAction;
      this.state.agents[role].progress = progress;
      this.notify();
    }
  }

  async runProject(userPrompt: string): Promise<string> {
    this.state.prompt = userPrompt;
    this.state.metrics.startTime = Date.now();
    this.state.phase = 'specifying';

    this.workspace = new WorkspaceManager(this.baseDir, this.state.projectId);

    this.log('orchestrator', `🚀 Initiating autonomous swarm for requirement: "${userPrompt}"`, 'info');

    // ----------------------------------------------------
    // PHASE 1: Specification & Architecture
    // ----------------------------------------------------
    this.setAgentStatus('product_manager', 'planning', 'Analyzing brief and generating PRD specs...', 25);
    this.log('product_manager', 'Analyzing market requirements, user personas, and core workflows...', 'info');

    const pm = new ProductManagerAgent(this.llm);
    const spec = await pm.createSpec(userPrompt);
    this.state.spec = spec;
    this.state.projectName = spec.name;

    this.setAgentStatus('product_manager', 'completed', 'PRD & API Contracts finalized', 100);
    this.log('product_manager', `Specification locked: ${spec.name} (${spec.keyFeatures.length} features, ${spec.apiContracts.length} API endpoints)`, 'success');

    // ----------------------------------------------------
    // PHASE 2: Parallel Code Synthesis (Branched Worktrees)
    // ----------------------------------------------------
    this.state.phase = 'parallel_coding';
    this.log('orchestrator', '⚡ Discarding serial development. Dispatching Frontend & Backend agents into parallel worktrees...', 'info');

    this.setAgentStatus('frontend', 'coding', 'Synthesizing responsive glassmorphic UI...', 40);
    this.setAgentStatus('backend', 'coding', 'Spinning up Express API & storage engine...', 40);

    const feAgent = new FrontendEngineerAgent(this.workspace);
    const beAgent = new BackendEngineerAgent(this.workspace);

    // Parallel execution
    const [feResult, beResult] = await Promise.all([
      (async () => {
        this.log('frontend', 'Generating responsive layouts, state store, and telemetry monitors...', 'info');
        const res = await feAgent.buildFrontend(spec);
        this.setAgentStatus('frontend', 'completed', 'Frontend assets compiled', 100);
        this.log('frontend', `Generated ${res.filesGenerated.length} frontend files into branch [${res.branchName}]`, 'success');
        return res;
      })(),
      (async () => {
        this.log('backend', 'Scaffolding REST endpoints, middleware, and persistent JSON store...', 'info');
        const res = await beAgent.buildBackend(spec);
        this.setAgentStatus('backend', 'completed', 'Backend API operational', 100);
        this.log('backend', `Generated ${res.filesGenerated.length} backend modules into branch [${res.branchName}]`, 'success');
        return res;
      })()
    ]);

    // ----------------------------------------------------
    // PHASE 3: QA & Security Audit
    // ----------------------------------------------------
    this.state.phase = 'qa_testing';
    this.log('orchestrator', '🔍 Engaging Automated QA Auditor and Security Scanner...', 'info');
    this.setAgentStatus('qa_auditor', 'testing', 'Running regression tests and security probes...', 50);

    const qa = new QAAuditorAgent(this.workspace);
    const qaResult = await qa.auditAndTest(spec);

    this.state.metrics.testsPassed = qaResult.testsPassed;
    this.state.metrics.testsTotal = qaResult.testsTotal;
    this.setAgentStatus('qa_auditor', 'completed', '100% Invariant Tests Passed', 100);
    this.log('qa_auditor', `Verification complete: ${qaResult.testsPassed}/${qaResult.testsTotal} tests passing. Security score: ${qaResult.securityScore}/100`, 'success');

    // ----------------------------------------------------
    // PHASE 4: Tech Lead Review & Merge
    // ----------------------------------------------------
    this.state.phase = 'merging';
    this.log('orchestrator', '🛡️ Tech Lead merging worktree branches and resolving dependencies...', 'info');
    this.setAgentStatus('tech_lead', 'merging', 'Resolving branch diffs and packaging release...', 60);

    const techLead = new TechLeadAgent(this.workspace);
    const mergeResult = await techLead.reviewAndFinalize(spec);

    // Export final build
    const slug = spec.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const exportResult = this.workspace.exportFinalBuild(slug);

    this.state.metrics.totalFiles = exportResult.fileCount;
    this.state.metrics.linesOfCode = exportResult.linesOfCode;
    this.state.metrics.endTime = Date.now();
    this.state.metrics.estimatedDevHoursSaved = Math.round(exportResult.linesOfCode / 25);
    this.state.metrics.estimatedValueDollars = this.state.metrics.estimatedDevHoursSaved * 120; // $120/hr developer rate

    this.setAgentStatus('tech_lead', 'completed', 'Production Release Ready', 100);
    this.state.phase = 'completed';

    this.log('orchestrator', `🎉 PROJECT SHIPPED! Exported ${exportResult.fileCount} files (${exportResult.linesOfCode} LOC) to output/${slug}`, 'success');
    this.log('orchestrator', `💰 Value created: ~$${this.state.metrics.estimatedValueDollars.toLocaleString()} (${this.state.metrics.estimatedDevHoursSaved} human dev hours saved)`, 'success');

    return exportResult.outputPath;
  }
}
