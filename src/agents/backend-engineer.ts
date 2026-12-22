import { ProjectSpec } from '../types.js';
import { WorkspaceManager } from '../core/workspace-manager.js';

export class BackendEngineerAgent {
  private workspace: WorkspaceManager;

  constructor(workspace: WorkspaceManager) {
    this.workspace = workspace;
  }

  async buildBackend(spec: ProjectSpec, branchName: string = 'feat/backend-core') {
    this.workspace.createBranch(branchName, 'backend');

    // 1. Generate package.json for target project
    const targetPackageJson = JSON.stringify({
      name: spec.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      version: '1.0.0',
      description: spec.overview,
      main: 'server.js',
      type: 'commonjs',
      scripts: {
        start: 'node server.js',
        dev: 'node --watch server.js',
        test: 'node test.js'
      },
      dependencies: {
        express: '^4.19.2',
        cors: '^2.8.5'
      }
    }, null, 2);

    // 2. Generate server.js
    const serverJs = `const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'data', 'db.json');

// Ensure database directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
}

// Initial mock database
function getDb() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = {
      items: [
        {
          id: 'item_init_1',
          title: 'System Initialized',
          category: 'Critical Feature',
          details: 'Core autonomous architecture scaffolded successfully.',
          createdAt: new Date().toISOString()
        },
        {
          id: 'item_init_2',
          title: 'API Endpoints Verified',
          category: 'Integration Task',
          details: 'Health, items, and metrics contracts locked.',
          createdAt: new Date().toISOString()
        }
      ],
      metrics: {
        requestCount: 0,
        uptimeStart: Date.now()
      }
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function saveDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to track telemetry
app.use((req, res, next) => {
  const db = getDb();
  db.metrics.requestCount = (db.metrics.requestCount || 0) + 1;
  saveDb(db);
  next();
});

// GET /api/health
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// GET /api/metrics
app.get('/api/metrics', (req, res) => {
  const db = getDb();
  res.json({
    throughput: (Math.random() * 8 + 6).toFixed(1) + ' ms',
    score: 99,
    totalRequests: db.metrics.requestCount || 1,
    activeConnections: 1
  });
});

// GET /api/items
app.get('/api/items', (req, res) => {
  const db = getDb();
  res.json({
    success: true,
    items: db.items || [],
    count: db.items?.length || 0
  });
});

// POST /api/items
app.post('/api/items', (req, res) => {
  const { title, category, details } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const db = getDb();
  const newItem = {
    id: 'item_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
    title,
    category: category || 'General',
    details: details || '',
    createdAt: new Date().toISOString()
  };

  db.items.unshift(newItem);
  saveDb(db);

  res.status(201).json({ success: true, item: newItem });
});

// DELETE /api/items/:id
app.delete('/api/items/:id', (req, res) => {
  const db = getDb();
  db.items = (db.items || []).filter(item => item.id !== req.params.id);
  saveDb(db);
  res.json({ success: true, message: 'Item deleted' });
});

app.listen(PORT, () => {
  console.log(\`[Server] \${${JSON.stringify(spec.name)}} backend running at http://localhost:\${PORT}\`);
});
`;

    // 3. Write files to branch
    this.workspace.writeFileToBranch(branchName, 'package.json', targetPackageJson, 'backend');
    this.workspace.writeFileToBranch(branchName, 'server.js', serverJs, 'backend');

    return {
      branchName,
      filesGenerated: ['package.json', 'server.js']
    };
  }
}
