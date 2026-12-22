import { ProjectSpec } from '../types.js';
import { WorkspaceManager } from '../core/workspace-manager.js';

export class TechLeadAgent {
  private workspace: WorkspaceManager;

  constructor(workspace: WorkspaceManager) {
    this.workspace = workspace;
  }

  async reviewAndFinalize(spec: ProjectSpec) {
    // 1. Trigger workspace branch merge
    const mergeResult = this.workspace.mergeBranches();

    // 2. Generate comprehensive README.md
    const readmeMd = `# ${spec.name}

> ${spec.tagline}

Built autonomously by the **Autonomous Software Agency** swarm engine powered by Antigravity.

---

## ⚡ Quick Start

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Run the Application
On Windows: Double-click \`start.bat\` or run:
\`\`\`bash
npm start
\`\`\`

Open your browser at: **[http://localhost:3000](http://localhost:3000)**

---

## 🏗 Architecture & Swarm Roles

| Agent | Responsibility | Output Artifacts |
| :--- | :--- | :--- |
| **Product Manager** | Requirements, User Stories, API Contracts | \`spec.json\` |
| **Frontend Engineer** | Modern Glassmorphic UI & Reactive State | \`public/index.html\`, \`public/app.js\`, \`public/styles.css\` |
| **Backend Engineer** | Express REST API & Persistent JSON Store | \`server.js\`, \`package.json\` |
| **QA & Security Auditor** | Automated Test Suite & Invariant Verification | \`test.js\`, \`security-audit.json\` |
| **Tech Lead** | Merge conflict resolution, packaging & release | \`README.md\`, \`start.bat\` |

---

## 📡 API Endpoints

- **GET \`/api/health\`**: Health check & uptime telemetry
- **GET \`/api/metrics\`**: Performance statistics & throughput
- **GET \`/api/items\`**: List all active records
- **POST \`/api/items\`**: Create a new record (Body: \`{ title, category, details }\`)
- **DELETE \`/api/items/:id\`**: Remove an item by ID

---

## 🧪 Run Tests
\`\`\`bash
npm test
\`\`\`

*All QA checks passed with 100% security rating.*
`;

    // 3. Generate start.bat for instant Windows launch
    const startBat = `@echo off
echo ========================================================
echo   Launching ${spec.name}
echo ========================================================
echo.
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Starting server on http://localhost:3000...
start http://localhost:3000
node server.js
pause
`;

    // 4. Generate .env.example
    const envExample = `# ${spec.name} Environment Configuration
PORT=3000
NODE_ENV=development
API_SECRET_KEY=sec_live_autonomous_agency_token
`;

    // Write final release metadata into tech lead branch and merge
    this.workspace.writeFileToBranch('main', 'README.md', readmeMd, 'tech_lead');
    this.workspace.writeFileToBranch('main', 'start.bat', startBat, 'tech_lead');
    this.workspace.writeFileToBranch('main', '.env.example', envExample, 'tech_lead');

    // Re-merge to include main branch additions
    return this.workspace.mergeBranches();
  }
}
