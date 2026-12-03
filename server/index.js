try { process.loadEnvFile?.('.env'); } catch { /* no .env file */ }
import { createApp } from './app.js';
import { createStore } from './store.js';
import { createMailer } from './mailer.js';

const store = createStore();
const mailer = createMailer();
await store.init();
const port = Number(process.env.PORT || 8787);
createApp({ store, mailer }).listen(port, () => {
  console.log(`contact API on :${port} · storage=${store.kind}${store.file ? ` (${store.file})` : ''} · email=${mailer.configured ? 'on' : 'off (set SMTP_USER / SMTP_PASS)'}`);
});
