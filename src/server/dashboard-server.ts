import express from 'express';
import * as http from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import * as path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import { AgencyOrchestrator } from '../core/orchestrator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const baseDir = path.resolve(__dirname, '..', '..');

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

const PORT = process.env.AGENCY_PORT || 4004;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(baseDir, 'public')));

export const orchestrator = new AgencyOrchestrator(baseDir);

// Broadcast state to all connected dashboard websockets
function broadcast(data: any) {
  const msg = JSON.stringify(data);
  for (const client of wss.clients) {
    if (client.readyState === WebSocket.OPEN) {
      client.send(msg);
    }
  }
}

orchestrator.subscribe((state) => {
  broadcast({ type: 'STATE_UPDATE', state });
});

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'INIT_STATE', state: orchestrator.getState() }));
});

// REST Endpoints
app.get('/api/state', (req, res) => {
  res.json(orchestrator.getState());
});

app.post('/api/build', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  // Run in background and respond immediately with project init
  orchestrator.runProject(prompt).catch((err) => {
    console.error('Orchestrator execution error:', err);
  });

  res.json({ success: true, message: 'Swarm launched for prompt: ' + prompt });
});

server.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`🚀 AUTONOMOUS SOFTWARE AGENCY DASHBOARD LIVE`);
  console.log(`   URL: http://localhost:${PORT}`);
  console.log(`======================================================\n`);
});
