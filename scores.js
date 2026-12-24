// HONTISLINK: gedeelde ranglijst, als Vercel-serverfunctie.
// Bewaart de cijfers in Upstash Redis (gratis via Vercel > Storage). Geen extra pakketten nodig.
const BASE = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const KEY = 'hontislink:ranking';

async function redis(cmd) {
  const r = await fetch(BASE, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
}

const num = (v, max) => {
  v = Number(v);
  return Number.isFinite(v) && v >= 0 && v <= max ? Math.round(v * 100) / 100 : null;
};

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!BASE || !TOKEN) { res.status(503).json({ error: 'Geen opslag gekoppeld' }); return; }
  try {
    if (req.method === 'GET') {
      const flat = (await redis(['HGETALL', KEY])) || [];
      const players = [];
      for (let i = 1; i < flat.length; i += 2) { try { players.push(JSON.parse(flat[i])); } catch (e) {} }
      players.sort((a, b) => (b.won - b.bet) - (a.won - a.bet));
      res.status(200).json({ players: players.slice(0, 100) });
      return;
    }
    if (req.method === 'POST') {
      let b = req.body;
      if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
      b = b || {};
      const id = typeof b.id === 'string' && /^[A-Za-z0-9]{8,40}$/.test(b.id) ? b.id : null;
      const name = typeof b.name === 'string' ? b.name.trim().replace(/\s+/g, ' ').slice(0, 20) : '';
      const bet = num(b.bet, 1e9), won = num(b.won, 1e10), spins = num(b.spins, 1e8);
      if (!id || !name || bet == null || won == null || spins == null) { res.status(400).json({ error: 'Ongeldige gegevens' }); return; }
      await redis(['HSET', KEY, id, JSON.stringify({ id, name, bet, won, spins: Math.round(spins), at: Date.now() })]);
      res.status(200).json({ ok: true });
      return;
    }
    res.setHeader('Allow', 'GET, POST');
    res.status(405).json({ error: 'Niet toegestaan' });
  } catch (e) {
    res.status(500).json({ error: 'Serverfout' });
  }
};
