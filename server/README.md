# Contact API

The backend behind the contact form on <https://turjo-portfolio.onrender.com>.
Every message is **saved** (PostgreSQL, or a local file if no database is set) and then
**emailed** to `CONTACT_TO`, with *Reply-To* set to the sender so you can answer straight from your inbox.

| Endpoint | What it does |
| --- | --- |
| `POST /api/contact` | Validates, saves, then emails a message. Honeypot field, 3-second bot check, 5 messages / 10 min per IP, origin allow-list. |
| `GET /api/health` | `{ ok, storage, email }` — shows whether the database and email are configured. |
| `GET /admin` | Inbox page: type your `ADMIN_TOKEN` to read saved messages and mark them read. |
| `GET /api/messages` | Same data as JSON (`Authorization: Bearer <ADMIN_TOKEN>`). |

If sending the email fails, the message is still saved, and `/admin` shows it as *not emailed*.

## Run locally

```bash
cd server
cp .env.example .env      # fill in SMTP_USER / SMTP_PASS / ADMIN_TOKEN
npm install
npm start                 # http://localhost:8787
npm test                  # 5 tests (+1 PostgreSQL test when TEST_DATABASE_URL is set)
```

Point the site at it with `VITE_CONTACT_API=http://localhost:8787 npm run dev` in the repo root.

## Deploy on Render (one time)

1. **Gmail app password** — Google Account → Security → turn on 2-Step Verification → *App passwords* → create one called "Portfolio". Copy the 16 characters.
2. **Database (recommended)** — create a free PostgreSQL database (for example on Neon or Supabase) and copy its connection string. Without it, messages are kept in a file that is wiped whenever the free Render service restarts.
3. **Create the API** — Render dashboard → **New → Blueprint** → pick this repository. Render reads `render.yaml` and creates `turjo-portfolio-api`. When asked, fill in `SMTP_USER` (your Gmail address), `SMTP_PASS` (the app password) and `DATABASE_URL`. `ADMIN_TOKEN` is generated for you (see it under *Environment*).
4. **Check** — open `https://<your-api>.onrender.com/api/health`; it should say `"email": true` and `"storage": "postgres"`.
5. If Render gave the API a different address than `https://turjo-portfolio-api.onrender.com`, add `VITE_CONTACT_API=<that address>` to the **turjo-portfolio** static site's environment and redeploy it.

Until the API is live, the form tells visitors it cannot reach the service and offers a pre-filled email link instead, so no message is lost.
