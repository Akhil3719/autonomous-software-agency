# 🤖 Autonomous Software Agency (Swarm Factory)

> A production-ready multi-agent autonomous software factory built with **Google Antigravity**. Dispatches specialized agents across parallel worktrees to plan, code, audit, merge, and ship full-stack web applications from a single prompt.

---

## ⚡ Quick Start

### 1. Launch the Cyber Command Dashboard
Double-click **`run-dashboard.bat`** or run:
```bash
npm run dashboard
```
Open your browser at: **[http://localhost:4004](http://localhost:4004)**

From the dashboard:
- Enter any client brief or choose a quick preset.
- Watch the 6 specialized agents plan, code, test, and merge in real time.
- Track live dev hours saved and dollar value generated.
- Inspect real-time neural terminal logs and export packages.

### 2. Launch via CLI
Double-click **`run-cli.bat`** or run:
```bash
npm start "Your SaaS or App Idea"
```

---

## 👥 The Autonomous Agent Swarm

| Specialist | Avatar / Persona | Role & Branch | Output |
| :--- | :--- | :--- | :--- |
| **Sarah Connor** | Product Manager | `spec/requirements` | PRD, User Stories, API Contracts |
| **Alex Vance** | System Architect | `arch/topology` | Component Hierarchy, Data Flow |
| **Elena Rostova** | Frontend Engineer | `feat/frontend-core` | Responsive Glassmorphic UI & Reactive State Store |
| **Marcus Brody** | Backend Engineer | `feat/backend-core` | Express REST API, JSON Store, Telemetry |
| **Cipher-9** | QA & Security Auditor | `qa/security-tests` | Invariant Verification & Security Audits |
| **Commander Chen** | Tech Lead Integrator | `main` | Worktree Merging, Conflict Resolution, Release Packaging |

---

## 📁 System Architecture

```
Autonomous Software Agency/
├── .agency/projects/         # Isolated agent worktree branches
├── output/                   # Shipped, production-ready software packages
├── public/                   # Cyber Command Center Web Dashboard
│   └── index.html
├── src/
│   ├── agents/               # Swarm agent logic
│   │   ├── product-manager.ts
│   │   ├── frontend-engineer.ts
│   │   ├── backend-engineer.ts
│   │   ├── qa-auditor.ts
│   │   └── tech-lead.ts
│   ├── core/
│   │   ├── orchestrator.ts   # Multi-agent coordinator
│   │   ├── workspace-manager.ts # Virtual worktrees & branch merging
│   │   └── llm-provider.ts   # Optional Gemini / OpenAI / Anthropic bridge
│   ├── server/
│   │   └── dashboard-server.ts # Express + WebSocket realtime server (Port 4004)
│   ├── cli.ts                # Terminal runner
│   └── types.ts              # Agent state & schema models
├── run-dashboard.bat         # One-click dashboard launcher
├── run-cli.bat               # One-click CLI runner
└── package.json
```

---

## 🛠️ Tech Stack & Setup

- **Runtime & Language:** TypeScript, Node.js (`tsx`)
- **Server & Realtime Telemetry:** Express (`4.x`), WebSockets (`ws`), Port `4004`
- **Multi-Agent Orchestration:** Isolated branch worktrees, automated QA/security audit stage, and LLM provider bridge (Gemini / OpenAI / Anthropic)

```bash
git clone https://github.com/Akhil3719/autonomous-software-agency.git
cd autonomous-software-agency
npm install
npm run build        # Compile TypeScript
npm run dashboard    # Launch Cyber Command Dashboard at http://localhost:4004
```
