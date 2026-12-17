import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createApp } from './app.js';
import { createStore } from './store.js';

const silent = { error() {} };
async function start(extraEnv = {}, mailer) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'contact-'));
  const env = { DATA_DIR: dir, ADMIN_TOKEN: 'secret-token', ALLOWED_ORIGINS: 'https://turjo-portfolio.onrender.com', ...extraEnv };
  const store = createStore(env);
  const sent = [];
  mailer ??= { configured: true, async notify(m) { sent.push(m); return true; } };
  const server = createApp({ store, mailer, env, log: silent }).listen(0);
  await new Promise((r) => server.once('listening', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  return { base, sent, dir, close: () => new Promise((r) => server.close(r)) };
}
const good = { name: 'Ada Lovelace', email: 'ada@example.com', topic: 'Research collaboration', subject: 'Graph routing paper', message: 'I would like to talk about your routing engine work.', startedAt: Date.now() - 10_000 };
const post = (base, body, headers = {}) =>
  fetch(`${base}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://turjo-portfolio.onrender.com', ...headers }, body: JSON.stringify(body) });

test('saves a valid message, emails it, and lists it for the admin', async () => {
  const s = await start();
  const r = await post(s.base, good);
  assert.equal(r.status, 201);
  const j = await r.json();
  assert.equal(j.ok, true);
  assert.equal(j.emailed, true);
  assert.equal(s.sent.length, 1);
  assert.equal(s.sent[0].email, 'ada@example.com');
  assert.equal(r.headers.get('access-control-allow-origin'), 'https://turjo-portfolio.onrender.com');

  assert.equal((await fetch(`${s.base}/api/messages`)).status, 401);
  assert.equal((await fetch(`${s.base}/api/messages`, { headers: { Authorization: 'Bearer wrong' } })).status, 401);
  const list = await (await fetch(`${s.base}/api/messages`, { headers: { Authorization: 'Bearer secret-token' } })).json();
  assert.equal(list.messages.length, 1);
  assert.equal(list.messages[0].subject, 'Graph routing paper');
  assert.equal(list.messages[0].emailed, true);
  assert.equal(list.messages[0].ip, undefined, 'IP is not exposed in the list');

  await fetch(`${s.base}/api/messages/${encodeURIComponent(j.id)}`, { method: 'PATCH', headers: { Authorization: 'Bearer secret-token', 'Content-Type': 'application/json' }, body: JSON.stringify({ read: true }) });
  const again = await (await fetch(`${s.base}/api/messages`, { headers: { Authorization: 'Bearer secret-token' } })).json();
  assert.equal(again.messages[0].read, true);
  await s.close();
});

test('rejects invalid input with per-field errors and stores nothing', async () => {
  const s = await start();
  const r = await post(s.base, { ...good, email: 'not-an-email', message: 'short', topic: 'Spam' });
  assert.equal(r.status, 400);
  const j = await r.json();
  assert.deepEqual(Object.keys(j.errors).sort(), ['email', 'message', 'topic']);
  assert.equal(s.sent.length, 0);
  await s.close();
});

test('silently drops honeypot submissions and refuses other origins and instant submits', async () => {
  const s = await start();
  assert.equal((await post(s.base, { ...good, website: 'http://spam' })).status, 200);
  assert.equal((await post(s.base, good, { Origin: 'https://evil.example' })).status, 403);
  assert.equal((await post(s.base, { ...good, startedAt: Date.now() })).status, 400);
  assert.equal(s.sent.length, 0);
  await s.close();
});

test('still saves the message when email sending fails', async () => {
  const s = await start({}, { configured: true, async notify() { throw new Error('smtp down'); } });
  const r = await post(s.base, good);
  assert.equal(r.status, 201);
  assert.equal((await r.json()).emailed, false);
  const list = await (await fetch(`${s.base}/api/messages`, { headers: { Authorization: 'Bearer secret-token' } })).json();
  assert.equal(list.messages.length, 1);
  await s.close();
});

test('refuses messages when neither email nor a database is set up, so none are lost', async () => {
  const s = await start({}, { configured: false, async notify() { return false; } });
  const r = await post(s.base, good);
  assert.equal(r.status, 503);
  const h = await (await fetch(`${s.base}/api/health`)).json();
  assert.equal(h.accepting, false);
  const list = await (await fetch(`${s.base}/api/messages`, { headers: { Authorization: 'Bearer secret-token' } })).json();
  assert.equal(list.messages.length, 0);
  await s.close();
});

test('rate-limits a single address', async () => {
  const s = await start({ RATE_MAX: '2' });
  assert.equal((await post(s.base, good)).status, 201);
  assert.equal((await post(s.base, good)).status, 201);
  assert.equal((await post(s.base, good)).status, 429);
  await s.close();
});

test('postgres store works when DATABASE_URL is set', { skip: !process.env.TEST_DATABASE_URL }, async () => {
  const s = await start({ DATABASE_URL: process.env.TEST_DATABASE_URL });
  assert.equal((await post(s.base, good)).status, 201);
  const list = await (await fetch(`${s.base}/api/messages`, { headers: { Authorization: 'Bearer secret-token' } })).json();
  assert.ok(list.messages.some((m) => m.email === 'ada@example.com' && m.emailed));
  const h = await (await fetch(`${s.base}/api/health`)).json();
  assert.equal(h.storage, 'postgres');
  await s.close();
});
