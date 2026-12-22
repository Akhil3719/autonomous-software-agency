export type AgentRole =
  | 'product_manager'
  | 'architect'
  | 'frontend'
  | 'backend'
  | 'qa_auditor'
  | 'tech_lead';

export type AgentStatus =
  | 'idle'
  | 'planning'
  | 'coding'
  | 'testing'
  | 'merging'
  | 'completed'
  | 'error';

export interface TechStackConfig {
  frontend: string;
  backend: string;
  database: string;
  auth: string;
  styling: string;
}

export interface ProjectSpec {
  id: string;
  name: string;
  tagline: string;
  prompt: string;
  overview: string;
  targetAudience: string[];
  keyFeatures: {
    id: string;
    title: string;
    description: string;
    assignedRole: 'frontend' | 'backend';
  }[];
  apiContracts: {
    endpoint: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    description: string;
    requestBody?: Record<string, any>;
    responseSchema: Record<string, any>;
  }[];
  techStack: TechStackConfig;
  createdAt: string;
}

export interface TaskItem {
  id: string;
  agent: AgentRole;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'review' | 'done';
  filesChanged: string[];
  logs: string[];
}

export interface FileEntry {
  path: string;
  content: string;
  author: AgentRole;
  timestamp: string;
}

export interface WorktreeBranch {
  branchName: string;
  role: AgentRole;
  files: Map<string, FileEntry>;
}

export interface LogMessage {
  timestamp: string;
  agent: AgentRole | 'orchestrator';
  message: string;
  level: 'info' | 'warn' | 'success' | 'error';
}

export interface AgencyState {
  projectId: string;
  projectName: string;
  prompt: string;
  phase:
    | 'idle'
    | 'specifying'
    | 'parallel_coding'
    | 'qa_testing'
    | 'merging'
    | 'completed'
    | 'failed';
  agents: Record<
    AgentRole,
    {
      name: string;
      role: AgentRole;
      status: AgentStatus;
      currentAction: string;
      progress: number;
      avatar: string;
    }
  >;
  tasks: TaskItem[];
  spec: ProjectSpec | null;
  files: Record<string, FileEntry>;
  logs: LogMessage[];
  metrics: {
    startTime: number;
    endTime?: number;
    totalFiles: number;
    linesOfCode: number;
    testsPassed: number;
    testsTotal: number;
    estimatedDevHoursSaved: number;
    estimatedValueDollars: number;
  };
}
