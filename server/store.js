// Message storage: PostgreSQL when DATABASE_URL is set, otherwise an append-only JSON-lines file.
import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

const SCHEMA = `CREATE TABLE IF NOT EXISTS contact_messages (
  id          BIGSERIAL PRIMARY KEY,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  topic       TEXT NOT NULL,
  subject     TEXT NOT NULL,
  message     TEXT NOT NULL,
  ip          TEXT,
  user_agent  TEXT,
  emailed     BOOLEAN NOT NULL DEFAULT false,
  read        BOOLEAN NOT NULL DEFAULT false
)`;

export function createStore(env = process.env) {
  if (env.DATABASE_URL) return pgStore(env.DATABASE_URL, env);
  return fileStore(path.resolve(env.DATA_DIR || './data', 'messages.jsonl'));
}

function pgStore(url, env) {
  const ssl = env.PGSSL === 'disable' || /localhost|127\.0\.0\.1/.test(url) ? false : { rejectUnauthorized: false };
  const pool = new pg.Pool({ connectionString: url, ssl, max: 5 });
  const ready = pool.query(SCHEMA);
  return {
    kind: 'postgres',
    async init() { await ready; },
    async add(m) {
      await ready;
      const { rows } = await pool.query(
        `INSERT INTO contact_messages (name, email, topic, subject, message, ip, user_agent)
         VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id, created_at`,
        [m.name, m.email, m.topic, m.subject, m.message, m.ip, m.userAgent],
      );
      return { id: String(rows[0].id), createdAt: rows[0].created_at.toISOString() };
    },
    async markEmailed(id) { await pool.query('UPDATE contact_messages SET emailed = true WHERE id = $1', [id]); },
    async markRead(id, read) { await pool.query('UPDATE contact_messages SET read = $2 WHERE id = $1', [id, read]); },
    async list(limit = 200) {
      await ready;
      const { rows } = await pool.query('SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT $1', [limit]);
      return rows.map((r) => ({
        id: String(r.id), createdAt: r.created_at.toISOString(), name: r.name, email: r.email, topic: r.topic,
        subject: r.subject, message: r.message, emailed: r.emailed, read: r.read,
      }));
    },
    async close() { await pool.end(); },
  };
}

function fileStore(file) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const readAll = () => {
    if (!fs.existsSync(file)) return [];
    const byId = new Map();
    for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
      if (!line.trim()) continue;
      try {
        const rec = JSON.parse(line);
        byId.set(rec.id, { ...(byId.get(rec.id) || {}), ...rec });
      } catch { /* skip a torn line */ }
    }
    return [...byId.values()];
  };
  const append = (rec) => fs.appendFileSync(file, JSON.stringify(rec) + '\n');
  return {
    kind: 'file',
    file,
    async init() {},
    async add(m) {
      const rec = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, createdAt: new Date().toISOString(),
        name: m.name, email: m.email, topic: m.topic, subject: m.subject, message: m.message, ip: m.ip, userAgent: m.userAgent,
        emailed: false, read: false };
      append(rec);
      return { id: rec.id, createdAt: rec.createdAt };
    },
    async markEmailed(id) { append({ id, emailed: true }); },
    async markRead(id, read) { append({ id, read }); },
    async list(limit = 200) {
      return readAll()
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, limit)
        .map(({ ip, userAgent, ...r }) => r);
    },
    async close() {},
  };
}
