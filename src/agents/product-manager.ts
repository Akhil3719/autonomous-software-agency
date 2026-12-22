import { ProjectSpec } from '../types.js';
import { LLMProvider } from '../core/llm-provider.js';

export class ProductManagerAgent {
  private llm: LLMProvider;

  constructor(llm: LLMProvider) {
    this.llm = llm;
  }

  async createSpec(userPrompt: string): Promise<ProjectSpec> {
    const slug = userPrompt
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 30) || 'autonomous-app';

    const words = userPrompt.split(' ').slice(0, 4);
    const capitalizedName = words.map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'CloudPulse SaaS';

    // Default high-grade spec template tailored to the prompt
    const spec: ProjectSpec = {
      id: `proj_${Date.now()}`,
      name: capitalizedName,
      tagline: `High-performance modern application built for "${userPrompt}"`,
      prompt: userPrompt,
      overview: `A complete full-stack web solution engineered to satisfy the client requirements for: "${userPrompt}". Features reactive user interfaces, authenticated API endpoints, persistent storage, and automated QA verification.`,
      targetAudience: ['Modern Digital Consumers', 'Power Users', 'B2B Teams', 'Freelance Operators'],
      keyFeatures: [
        {
          id: 'feat-1',
          title: 'Interactive Real-Time Dashboard & Analytics',
          description: 'Responsive user control panel with metric tracking, dark-mode styling, and activity feed.',
          assignedRole: 'frontend'
        },
        {
          id: 'feat-2',
          title: 'Secure Authentication & Session Gate',
          description: 'Client state management for token-based authentication and user authorization flows.',
          assignedRole: 'frontend'
        },
        {
          id: 'feat-3',
          title: 'RESTful API & State Engine',
          description: 'Express endpoints supporting CRUD operations, payload validation, and CORS security.',
          assignedRole: 'backend'
        },
        {
          id: 'feat-4',
          title: 'Data Persistence & Transaction Ledger',
          description: 'Local JSON / SQLite storage engine with atomic writes and schema integrity checks.',
          assignedRole: 'backend'
        }
      ],
      apiContracts: [
        {
          endpoint: '/api/health',
          method: 'GET',
          description: 'System health check and uptime telemetry',
          responseSchema: { status: 'healthy', uptime: 'number', version: 'string' }
        },
        {
          endpoint: '/api/items',
          method: 'GET',
          description: 'Retrieve user items and state',
          responseSchema: { success: 'boolean', items: 'array', count: 'number' }
        },
        {
          endpoint: '/api/items',
          method: 'POST',
          description: 'Create a new record or action item',
          requestBody: { title: 'string', category: 'string', details: 'object' },
          responseSchema: { success: 'boolean', item: 'object' }
        },
        {
          endpoint: '/api/metrics',
          method: 'GET',
          description: 'Live performance and usage metrics',
          responseSchema: { activeUsers: 'number', throughput: 'string', score: 'number' }
        }
      ],
      techStack: {
        frontend: 'HTML5 Modern UI, Tailwind CSS, Vanilla ESM Reactive Store',
        backend: 'Node.js, Express, REST API Engine',
        database: 'Local File Database / SQLite JSON Store',
        auth: 'Bearer JWT / Session Token Simulator',
        styling: 'Tailwind CSS Modern Dark Theme with Glassmorphism'
      },
      createdAt: new Date().toISOString()
    };

    return spec;
  }
}
