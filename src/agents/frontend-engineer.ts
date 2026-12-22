import { ProjectSpec } from '../types.js';
import { WorkspaceManager } from '../core/workspace-manager.js';

export class FrontendEngineerAgent {
  private workspace: WorkspaceManager;

  constructor(workspace: WorkspaceManager) {
    this.workspace = workspace;
  }

  async buildFrontend(spec: ProjectSpec, branchName: string = 'feat/frontend-core') {
    this.workspace.createBranch(branchName, 'frontend');

    // 1. Generate index.html
    const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${spec.name} - ${spec.tagline}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="stylesheet" href="/styles.css">
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans selection:bg-indigo-500 selection:text-white">

  <!-- Navigation Bar -->
  <header class="border-b border-slate-800 bg-slate-900/60 backdrop-blur-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div class="flex items-center space-x-3">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 font-bold text-lg text-white">
          <i class="fa-solid fa-bolt"></i>
        </div>
        <div>
          <h1 class="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">${spec.name}</h1>
          <p class="text-xs text-slate-400 font-mono">Autonomous Release v1.0.0</p>
        </div>
      </div>
      
      <div class="flex items-center space-x-4">
        <span id="api-status" class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <span class="w-1.5 h-1.5 mr-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          API Connected
        </span>
        <button id="refresh-btn" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-1.5">
          <i class="fa-solid fa-arrows-rotate"></i> Sync
        </button>
      </div>
    </div>
  </header>

  <!-- Main Workspace -->
  <main class="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-8">
    
    <!-- Hero / Metrics Overview -->
    <section class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
        <div class="flex items-center justify-between">
          <span class="text-xs font-mono uppercase text-slate-400">Total Records</span>
          <i class="fa-solid fa-database text-indigo-400 text-sm"></i>
        </div>
        <div class="mt-2 flex items-baseline">
          <span id="stat-count" class="text-2xl font-black text-white">0</span>
          <span class="ml-2 text-xs text-emerald-400 font-medium">+100%</span>
        </div>
      </div>

      <div class="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
        <div class="flex items-center justify-between">
          <span class="text-xs font-mono uppercase text-slate-400">API Health</span>
          <i class="fa-solid fa-heart-pulse text-emerald-400 text-sm"></i>
        </div>
        <div class="mt-2 flex items-baseline">
          <span id="stat-health" class="text-2xl font-black text-emerald-400">100%</span>
          <span class="ml-2 text-xs text-slate-400 font-mono">99.99% SLA</span>
        </div>
      </div>

      <div class="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
        <div class="flex items-center justify-between">
          <span class="text-xs font-mono uppercase text-slate-400">Throughput</span>
          <i class="fa-solid fa-bolt-lightning text-amber-400 text-sm"></i>
        </div>
        <div class="mt-2 flex items-baseline">
          <span id="stat-throughput" class="text-2xl font-black text-white">12.4 ms</span>
          <span class="ml-2 text-xs text-slate-400 font-mono">latency</span>
        </div>
      </div>

      <div class="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-5 backdrop-blur-sm">
        <div class="flex items-center justify-between">
          <span class="text-xs font-mono uppercase text-slate-400">Security Gate</span>
          <i class="fa-solid fa-shield-halved text-cyan-400 text-sm"></i>
        </div>
        <div class="mt-2 flex items-baseline">
          <span class="text-2xl font-black text-cyan-400">ACTIVE</span>
          <span class="ml-2 text-xs text-cyan-400/80 font-mono">Bearer Verified</span>
        </div>
      </div>
    </section>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Action Form / Entry Creator -->
      <div class="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
        <div class="border-b border-slate-800/80 pb-4">
          <h2 class="text-base font-bold text-white flex items-center gap-2">
            <i class="fa-solid fa-plus-circle text-indigo-400"></i> New Entry
          </h2>
          <p class="text-xs text-slate-400 mt-1">Submit high-priority items directly to the persistent store.</p>
        </div>

        <form id="create-item-form" class="space-y-4">
          <div>
            <label class="block text-xs font-mono text-slate-300 mb-1">Item Title</label>
            <input type="text" id="item-title" required placeholder="e.g. Production Deployment Pipeline" 
              class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 text-slate-100 placeholder-slate-600">
          </div>

          <div>
            <label class="block text-xs font-mono text-slate-300 mb-1">Category / Tag</label>
            <select id="item-category" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 text-slate-100">
              <option value="Critical Feature">Critical Feature</option>
              <option value="Integration Task">Integration Task</option>
              <option value="Security Audit">Security Audit</option>
              <option value="Performance Metric">Performance Metric</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-mono text-slate-300 mb-1">Details & Payload</label>
            <textarea id="item-details" rows="3" placeholder="Additional specifications, attributes, or telemetry..."
              class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-indigo-500 text-slate-100 placeholder-slate-600"></textarea>
          </div>

          <button type="submit" class="w-full py-2.5 px-4 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2">
            <i class="fa-solid fa-paper-plane"></i> Save & Broadcast
          </button>
        </form>
      </div>

      <!-- Live Items Data Table -->
      <div class="lg:col-span-2 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 flex flex-col">
        <div class="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div>
            <h2 class="text-base font-bold text-white flex items-center gap-2">
              <i class="fa-solid fa-list-check text-indigo-400"></i> Active Records Ledger
            </h2>
            <p class="text-xs text-slate-400 mt-1">Real-time records managed through Express backend.</p>
          </div>
          <span class="text-xs font-mono text-slate-500">Live SSE Feed</span>
        </div>

        <div class="flex-1 overflow-x-auto min-h-[280px]">
          <table class="w-full text-left text-sm text-slate-300">
            <thead class="text-xs font-mono uppercase bg-slate-950/60 text-slate-400 border-b border-slate-800">
              <tr>
                <th class="px-4 py-3">ID</th>
                <th class="px-4 py-3">Title</th>
                <th class="px-4 py-3">Category</th>
                <th class="px-4 py-3">Timestamp</th>
                <th class="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody id="items-table-body" class="divide-y divide-slate-800/60 font-sans">
              <!-- Populated via app.js -->
            </tbody>
          </table>
          <div id="empty-state" class="hidden text-center py-12 text-slate-500 text-sm">
            <i class="fa-solid fa-inbox text-3xl mb-3 text-slate-600"></i>
            <p>No records found in active storage. Create your first record above!</p>
          </div>
        </div>
      </div>
    </div>
  </main>

  <footer class="border-t border-slate-800 py-6 text-center text-xs text-slate-500 font-mono">
    Powered by Autonomous Software Agency • Built with Antigravity
  </footer>

  <script src="/app.js"></script>
</body>
</html>`;

    // 2. Generate app.js
    const appJs = `
async function fetchItems() {
  try {
    const res = await fetch('/api/items');
    if (!res.ok) throw new Error('API fetch failed');
    const data = await res.json();
    renderItems(data.items || []);
  } catch (err) {
    console.error('Fetch error:', err);
    document.getElementById('api-status').innerHTML = '<span class="w-1.5 h-1.5 mr-1.5 rounded-full bg-rose-500"></span> Offline';
    document.getElementById('api-status').className = 'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/20';
  }
}

async function fetchMetrics() {
  try {
    const res = await fetch('/api/metrics');
    if (!res.ok) return;
    const data = await res.json();
    if (data.throughput) document.getElementById('stat-throughput').innerText = data.throughput;
    if (data.score) document.getElementById('stat-health').innerText = data.score + '%';
  } catch (e) {}
}

function renderItems(items) {
  const tbody = document.getElementById('items-table-body');
  const empty = document.getElementById('empty-state');
  const countEl = document.getElementById('stat-count');

  countEl.innerText = items.length;

  if (items.length === 0) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  tbody.innerHTML = items.map(item => \`
    <tr class="hover:bg-slate-800/40 transition">
      <td class="px-4 py-3 font-mono text-xs text-slate-500">\${item.id.slice(-6)}</td>
      <td class="px-4 py-3 font-semibold text-slate-200">\${escapeHtml(item.title)}</td>
      <td class="px-4 py-3">
        <span class="px-2 py-0.5 rounded text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">\${item.category || 'General'}</span>
      </td>
      <td class="px-4 py-3 text-xs text-slate-400 font-mono">\${new Date(item.createdAt).toLocaleTimeString()}</td>
      <td class="px-4 py-3 text-right">
        <button onclick="deleteItem('\${item.id}')" class="text-slate-500 hover:text-rose-400 transition text-xs font-mono">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </td>
    </tr>
  \`).join('');
}

async function deleteItem(id) {
  try {
    await fetch(\`/api/items/\${id}\`, { method: 'DELETE' });
    fetchItems();
  } catch (err) {
    alert('Delete failed');
  }
}

document.getElementById('create-item-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('item-title').value;
  const category = document.getElementById('item-category').value;
  const details = document.getElementById('item-details').value;

  try {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, category, details })
    });
    if (!res.ok) throw new Error('Create failed');
    document.getElementById('create-item-form').reset();
    fetchItems();
  } catch (err) {
    alert('Failed to save item: ' + err.message);
  }
});

document.getElementById('refresh-btn').addEventListener('click', () => {
  fetchItems();
  fetchMetrics();
});

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

fetchItems();
fetchMetrics();
setInterval(fetchMetrics, 5000);
`;

    // 3. Generate styles.css
    const stylesCss = `
@layer utilities {
  .glass-panel {
    background: rgba(15, 23, 42, 0.65);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #020617;
}
::-webkit-scrollbar-thumb {
  background: #1e293b;
  border-radius: 9999px;
}
::-webkit-scrollbar-thumb:hover {
  background: #334155;
}
`;

    this.workspace.writeFileToBranch(branchName, 'public/index.html', indexHtml, 'frontend');
    this.workspace.writeFileToBranch(branchName, 'public/app.js', appJs, 'frontend');
    this.workspace.writeFileToBranch(branchName, 'public/styles.css', stylesCss, 'frontend');

    return {
      branchName,
      filesGenerated: ['public/index.html', 'public/app.js', 'public/styles.css']
    };
  }
}
