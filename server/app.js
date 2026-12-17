// HTTP layer: POST /api/contact (save + notify), GET /api/messages and /admin (token-protected), GET /api/health.
import express from 'express';
import crypto from 'node:crypto';
import { adminPage } from './admin.js';

export const TOPICS = ['Internship / job', 'Research collaboration', 'Freelance / project', 'Hackathon team', 'Question about a project', 'Something else'];
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;

export function validate(body) {
  const clean = (v, max) => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim().slice(0, max) : '');
  const m = {
    name: clean(body?.name, 80),
    email: clean(body?.email, 160),
    topic: clean(body?.topic, 60),
    subject: clean(body?.subject, 140),
    message: clean(body?.message, 5000),
  };
  const errors = {};
  if (m.name.length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(m.email)) errors.email = 'Please enter a valid email address.';
  if (!TOPICS.includes(m.topic)) errors.topic = 'Please choose a topic.';
  if (m.subject.length < 3) errors.subject = 'Please add a short subject.';
  if (m.message.length < 20) errors.message = 'Please write at least 20 characters.';
  return { m, errors };
}

function rateLimiter({ max, windowMs }) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip;
    const list = (hits.get(key) || []).filter((t) => now - t < windowMs);
    if (list.length >= max) return res.status(429).json({ ok: false, error: 'Too many messages from your network. Please try again later.' });
    list.push(now);
    hits.set(key, list);
    if (hits.size > 5000) hits.clear();
    next();
  };
}

const safeEqual = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

export function createApp({ store, mailer, env = process.env, log = console }) {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '24kb' }));

  const origins = (env.ALLOWED_ORIGINS || 'https://turjo-portfolio.onrender.com,http://localhost:3000,http://localhost:4173')
    .split(',').map((s) => s.trim()).filter(Boolean);
  app.use('/api', (req, res, next) => {
    const o = req.headers.origin;
    if (o && origins.includes(o)) {
      res.setHeader('Access-Control-Allow-Origin', o);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    }
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });

  // With no email and only the throw-away file store, a message would never reach the owner
  // (the free host wipes the file on every restart). Refuse it so the site offers its email link.
  const canDeliver = () => mailer.configured || store.kind !== 'file' || env.ALLOW_FILE_ONLY === 'true';
  app.get('/api/health', (_req, res) => res.json({ ok: true, storage: store.kind, email: mailer.configured, accepting: canDeliver() }));

  app.post('/api/contact', rateLimiter({ max: Number(env.RATE_MAX || 5), windowMs: 10 * 60 * 1000 }), async (req, res) => {
    const o = req.headers.origin;
    if (o && !origins.includes(o)) return res.status(403).json({ ok: false, error: 'Origin not allowed.' });
    // Honeypot field: real visitors never see or fill it.
    if (typeof req.body?.website === 'string' && req.body.website.trim()) return res.json({ ok: true, id: 'ignored' });
    // Forms filled in under 3 seconds are almost always bots.
    const started = Number(req.body?.startedAt);
    if (Number.isFinite(started) && Date.now() - started < 3000) return res.status(400).json({ ok: false, error: 'That was quick — please try again.' });

    const { m, errors } = validate(req.body);
    if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors });
    if (!canDeliver()) return res.status(503).json({ ok: false, error: 'The message service is not set up yet.' });

    let saved;
    try {
      saved = await store.add({ ...m, ip: req.ip, userAgent: String(req.headers['user-agent'] || '').slice(0, 300) });
    } catch (e) {
      log.error('store failed', e.message);
      return res.status(500).json({ ok: false, error: 'Could not save your message. Please email me instead.' });
    }
    let emailed = false;
    try {
      emailed = await mailer.notify({ ...m, ...saved });
      if (emailed) await store.markEmailed(saved.id);
    } catch (e) {
      log.error('email failed', e.message);
    }
    res.status(201).json({ ok: true, id: saved.id, emailed });
  });

  const auth = (req, res, next) => {
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    if (!env.ADMIN_TOKEN || !token || !safeEqual(token, env.ADMIN_TOKEN)) return res.status(401).json({ ok: false, error: 'Unauthorized' });
    next();
  };
  app.get('/api/messages', auth, async (req, res) => {
    res.json({ ok: true, messages: await store.list(Math.min(Number(req.query.limit) || 200, 1000)) });
  });
  app.patch('/api/messages/:id', auth, async (req, res) => {
    await store.markRead(req.params.id, Boolean(req.body?.read));
    res.json({ ok: true });
  });

  app.get('/admin', (_req, res) => res.type('html').send(adminPage()));
  app.get('/', (_req, res) => res.json({ ok: true, service: 'turjo-portfolio contact API', endpoints: ['POST /api/contact', 'GET /api/health', 'GET /admin'] }));
  return app;
}
