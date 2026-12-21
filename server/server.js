// Pelayan multiplayer Hutan Pelita Online.
// Setiap pemain menghantar "presence" (kedudukan, HP, serangan, dsb). Pelayan
// menyimpan presence terakhir setiap pemain dan menyampaikannya kepada pemain lain.
const http = require('http');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 10000;
const MAX_PLAYERS = +process.env.MAX_PLAYERS || 60;
const MAX_MSG = 8 * 1024;          // presence permainan < 4 KB
const MAX_RATE = 40;               // mesej sesaat bagi setiap pemain

const peers = new Map();           // id -> { ws, p (JSON presence terakhir), n, t }
const rid = () => Math.random().toString(36).slice(2, 10);

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'access-control-allow-origin': '*' });
  res.end(`Pelayan Hutan Pelita hidup. ${peers.size} pemain dalam talian.\n`);
});
const wss = new WebSocketServer({ server, maxPayload: MAX_MSG, perMessageDeflate: { threshold: 256 } });

function send(ws, s) { if (ws.readyState === 1) ws.send(s); }
function broadcast(from, s) { for (const [id, q] of peers) if (id !== from) send(q.ws, s); }

wss.on('connection', ws => {
  if (peers.size >= MAX_PLAYERS) { ws.close(1013, 'Pelayan penuh'); return; }
  let id = rid(); while (peers.has(id)) id = rid();
  const me = { ws, p: null, n: 0, t: Date.now() };
  peers.set(id, me);
  // Beritahu id sendiri dan semua presence sedia ada
  const list = [];
  for (const [pid, q] of peers) if (pid !== id && q.p) list.push(`[${JSON.stringify(pid)},${q.p}]`);
  send(ws, `{"t":"hi","you":${JSON.stringify(id)},"peers":[${list.join(',')}]}`);

  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  ws.on('message', (data, bin) => {
    if (bin) return;
    const now = Date.now();
    if (now - me.t > 1000) { me.t = now; me.n = 0; }
    if (++me.n > MAX_RATE) return;   // terlalu laju: abaikan
    let m; try { m = JSON.parse(data.toString()); } catch (e) { return; }
    if (!m || m.t !== 'p' || typeof m.p !== 'object' || m.p === null) return;
    me.p = JSON.stringify(m.p);
    broadcast(id, `{"t":"p","id":${JSON.stringify(id)},"p":${me.p}}`);
  });
  ws.on('close', () => {
    peers.delete(id);
    broadcast(id, `{"t":"bye","id":${JSON.stringify(id)}}`);
  });
  ws.on('error', () => {});
});

// Buang sambungan yang mati
setInterval(() => {
  for (const ws of wss.clients) { if (!ws.isAlive) { ws.terminate(); continue; } ws.isAlive = false; ws.ping(); }
}, 20000);

server.listen(PORT, () => console.log(`Hutan Pelita server on :${PORT}`));
