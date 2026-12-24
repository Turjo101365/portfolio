<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/brand/banner-dark.svg?v=2">
    <img alt="Turjo — Portfolio: Systems where precision and concurrency actually matter." src="docs/brand/banner-light.svg?v=2" width="100%">
  </picture>
</p>

<h1 align="center">Tanmoy Chowdhury Turjo — Portfolio</h1>

<p align="center">I build systems where precision and concurrency actually matter: a single-page portfolio where every project links to its live app and source</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5.7">
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" alt="Vite 6">
  <img src="https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind 3">
  <img src="https://img.shields.io/badge/Framer%20Motion-12-0055FF?logo=framer&logoColor=white" alt="Framer Motion 12">
  <img src="https://img.shields.io/badge/Express-contact%20API-000000?logo=express&logoColor=white" alt="Express contact API">
  <img src="https://img.shields.io/badge/tests-5%20passing-2ea44f" alt="5 tests passing">
  <img src="https://img.shields.io/badge/site-live%20on%20Render-46E3B7?logo=render&logoColor=black" alt="Site live on Render">
</p>

<p align="center">Full-stack &amp; AI systems engineer · CSE at <b>AUST</b>, Dhaka.</p>

| | |
|---|---|
| **Live site** | <https://turjo-portfolio.onrender.com> |
| **Repository** | <https://github.com/Turjo101365/portfolio> |

<p align="center">
  <img src="docs/screens/overview.webp" width="1200" alt="Portfolio hero: &quot;I build systems where precision and concurrency actually matter.&quot; with the portrait card">
</p>

## Contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Architecture](#architecture)
- [Request lifecycle](#request-lifecycle)
- [Sections and effects](#sections-and-effects)
- [Results](#results)
- [Quick start](#quick-start)
- [Deploy](#deploy)
- [Configuration](#configuration)
- [Reliability](#reliability)
- [Limitations](#limitations)
- [Security and privacy](#security-and-privacy)
- [Credits](#credits)
- [Team](#team)

## Overview

A CV lists project names; it does not show whether anything actually runs. This portfolio shows the work behind the claims: education and leadership, the toolbox, ten projects with live links, screenshots and case studies, a live-deployments board, research stated at its real status, achievements and GitHub numbers — and a contact form that saves and emails every message.

Two rules hold everywhere: **every project links to something you can open** (live app and source), and **status is stated as it stands** — a submitted paper is listed as submitted, a proposal as a proposal.

### Key features

- **The path so far:** education (AUST, HSC, SSC) and leadership on a two-sided timeline.
- **Toolbox as a 3D tech warp:** tool names fly toward the viewer, with filters by domain and prev / pause / next.
- **Selected work:** ten projects with filters, browser-framed screenshots with 3D tilt, and full case studies.
- **Live board:** deployed systems with platform and a live signal.
- **Research, achievements and numbers:** honest status, awards, GitHub stats and charts.
- **Background:** a connected-network canvas with sparkles; scroll-linked big words and count-ups.
- **Command palette:** ⌘K search over sections and projects.
- **Contact:** a form backed by an API that saves and emails messages, with an admin inbox.

### Endpoints (contact API)

| Method and path | Purpose |
|---|---|
| `POST /api/contact` | Validate, save, then email a message (honeypot, origin allow-list, 5 per 10 min per IP) |
| `GET /api/health` | `{ ok, storage, email }` — shows whether the database and email are configured |
| `GET /admin` | Inbox page; type the admin token to read messages |
| `GET /api/messages`, `PATCH /api/messages/{id}` | Messages as JSON and mark as read (`Authorization: Bearer <ADMIN_TOKEN>`) |

## Screenshots

Every section, one picture each. Captured from the live site.

<table>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/hero.webp" alt="Hero"><br><sub><b>Hero</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/journey.webp" alt="The path so far"><br><sub><b>The path so far</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/stack.webp" alt="Toolbox (tech warp)"><br><sub><b>Toolbox (tech warp)</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/expertise.webp" alt="What I work across"><br><sub><b>What I work across</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/work.webp" alt="Selected work"><br><sub><b>Selected work</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/live.webp" alt="Live deployments"><br><sub><b>Live deployments</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/research.webp" alt="Research"><br><sub><b>Research</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/awards.webp" alt="Achievements"><br><sub><b>Achievements</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/numbers.webp" alt="Numbers"><br><sub><b>Numbers</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/about.webp" alt="About"><br><sub><b>About</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/contact.webp" alt="Contact"><br><sub><b>Contact</b></sub></td><td width="50%" valign="top"><img src="docs/screens/pages/case-study.webp" alt="Case study"><br><sub><b>Case study</b></sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/screens/pages/search.webp" alt="Command palette"><br><sub><b>Command palette</b></sub></td></tr>
</table>

## Architecture

```mermaid
flowchart LR
    V["Visitor"] --> S["React single page<br/>(Render static site)"]
    D["Typed data<br/>projects · deployments · research · awards · skills"] --> S
    S -- "contact form" --> A["Express contact API<br/>(Render web service)"]
    A --> DB[("PostgreSQL<br/>file fallback")]
    A --> M["Email<br/>Nodemailer SMTP"]
    O["Owner"] -- "admin token" --> A
```

| File | Responsibility |
|---|---|
| `src/App.tsx` | Page order: hero → path → toolbox → expertise → work → live → research → achievements → numbers → about → contact |
| `src/components/dark/` | Sections (Hero, Journey, Toolbox, Work, Live, Research, Achievements, Stats, About, Contact) |
| `src/components/dark/BackgroundField.tsx`, `TechWarp.tsx`, `Effects.tsx` | Network background, 3D tech warp, big words, count-ups, tilt, code stream |
| `src/components/CaseStudyModal.tsx`, `CommandPalette.tsx` | Case studies and ⌘K search |
| `src/data/` | Projects, deployments, research, awards and skills |
| `public/` | Portrait and project screenshots |
| `server/app.js`, `store.js`, `mailer.js`, `admin.js` | Contact API, storage (PostgreSQL or file), email, inbox page |
| `render.yaml` | Render blueprint for the contact API |

## Request lifecycle

Sending a message:

```mermaid
sequenceDiagram
    participant V as Visitor
    participant S as Site
    participant A as Contact API
    participant D as Storage
    participant M as Email
    V->>S: name, email, message
    S->>A: POST /api/contact
    A->>A: origin allow-list, honeypot, bot timer, rate limit, validation
    A->>D: save the message
    A->>M: email the owner, Reply-To = visitor
    A-->>S: ok (message is kept even if email fails)
    S-->>V: "Message sent"
```

## Sections and effects

| Section | What it shows | Effect |
|---|---|---|
| Hero | Introduction and portrait card | Glow card, magnetic buttons with ink-flood fill and letter roll, jelly letters on the name |
| The path so far | Education and leadership | Two-sided timeline |
| Toolbox | 32 tools across 6 domains | 3D tech warp with filters |
| What I work across | Areas of expertise | Grid patch texture |
| Selected work | 10 projects, case studies | Filters, 3D tilt, scroll-linked big word, count-up, screenshots that drift inside their frame on scroll, category tags that pop in and lean away from the pointer, draggable project pictures in the call to action that spring back |
| Live | Deployed systems | Live signal per row |
| Research | Papers and proposals at their real status | Italic accent line |
| Achievements | Awards and recognitions | Medals, count-up |
| Numbers | GitHub stats and charts | Charts |
| About, Contact | Bio and the contact form | Scramble text, big outlined word, jelly letters on the heading and the footer wordmark, live equalizer mark, channel names that wave and arrows that hop on hover |
| Section intros | Before the path, toolbox, work, live, research, about and contact sections | The Work intro, now shared: a capsule rises, the section word fills it from the bottom, then copies itself out into a wall and fades as you scroll |
| Everywhere | Navigation and ribbons | Nav slides away while scrolling down and returns on scroll up; ribbons follow scroll speed and direction; cursor ring with press squish; click sparks on empty space; mobile menu opens with a curtain wipe and links rising from a mask |

All motion respects reduced-motion settings; the canvas background pauses when the tab is hidden.

### Two languages

The site opens in English; the button in the header switches to Bangla (`?lang=bn` opens it directly).
Texts stay in English in the code, inside `tr('…')`, and [`src/i18n/bn`](./src/i18n/bn) holds the Bangla
for each one. Only Bangla readers download that file. `npm run check:bangla` lists texts without a
translation and translations nobody uses; CI runs it too.

## Results

| Check | Command | Result |
|---|---|---|
| Contact API tests (12 Dec 2026) | `cd server && npm test` | 5 passed, 1 skipped (PostgreSQL test runs only with `TEST_DATABASE_URL`) |
| Site build | `npm run build` | Type check and Vite build pass |
| Live site | Open the Render URL | Every section in the screenshots loads |

## Quick start

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check and build into dist/
```

The contact form sends through [Web3Forms](https://web3forms.com), which emails each message to the inbox; it needs no server or password, only the form's access key (safe to ship in the page).

Optional self-hosted contact API (`server/`, not used by the site by default):

```bash
cd server
cp .env.example .env       # SMTP_USER, SMTP_PASS, ADMIN_TOKEN
npm install
npm start                  # http://localhost:8787
npm test
```

The site's form does not call it; wiring it back in means changing `ContactForm.tsx`.

## Deploy

| Part | Service | Notes |
|---|---|---|
| Site | Render static site | `npm run build`, publish `dist/` |
| Contact form | Web3Forms (free, 250/month) | Posts to `api.web3forms.com/submit` with the form's access key |
| Contact API (optional) | Render web service `turjo-portfolio-api` (free) | `render.yaml`: root `server`, `npm start`, health check `/api/health`; `ADMIN_TOKEN` generated |
| Database | PostgreSQL (e.g. Neon or Supabase) | Without it, messages go to a file that is wiped on restart |

## Configuration

| Var | Where | Meaning |
|---|---|---|
| `PORT` | API | Listen port (`8787` locally) |
| `CONTACT_TO` | API | Where notifications go |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | API | SMTP account that sends them (a Gmail app password) |
| `DATABASE_URL` | API | PostgreSQL; empty stores messages in `data/messages.jsonl` |
| `ADMIN_TOKEN` | API | Opens `/admin` and `GET /api/messages` |
| `ALLOWED_ORIGINS` | API | Sites allowed to post the form |
| `VITE_WEB3FORMS_KEY` | Site | Web3Forms access key (overrides the one in `ContactForm.tsx`) |

## Reliability

| Layer | What it does |
|---|---|
| Messages | Saved before emailing; a failed email still keeps the message, marked "not emailed" |
| Fallback | Until the API is reachable, the form offers a pre-filled email link, so no message is lost |
| Abuse | Honeypot field, 3-second bot check, 5 messages per 10 minutes per IP, origin allow-list |
| Motion | Reduced-motion support everywhere; heavy effects run only while visible |

## Limitations

- Project facts are maintained by hand in `src/data/`; they are only as current as the last edit.
- The free Render API sleeps when idle, so the first message after a quiet period can take a few seconds.

## Security and privacy

- The admin inbox needs a long random token; SMTP and database secrets live only in Render's environment.
- Visitor messages are stored only in the owner's database and inbox.
- The site has no analytics or tracking scripts.

## Credits

- Project screenshots are captured from each project's live site.
- Open-source packages: React, Vite, Tailwind CSS, Framer Motion, Lenis, lucide-react; Express, Nodemailer, pg.
- License: none yet; all rights reserved by the author until one is added.

## Team

| Name | Role | GitHub |
|---|---|---|
| Tanmoy Chowdhury Turjo | Author | [@Turjo101365](https://github.com/Turjo101365) |

---

<p align="center"><sub>Part of <a href="https://github.com/Turjo101365">Tanmoy Chowdhury Turjo</a>’s portfolio · <a href="https://turjo-portfolio.onrender.com">turjo-portfolio.onrender.com</a></sub></p>

## Docker

Two images are built by GitHub Actions (`.github/workflows/docker-publish.yml`) and pushed to Docker Hub from `main` and from `v*` tags:

| Image | What it runs | Port |
|---|---|---|
| `<dockerhub-user>/portfolio-web` | the site, served by nginx | 8080 |
| `<dockerhub-user>/portfolio-api` | the contact-form API in `server/` | 8787 |

```bash
docker run -p 8080:8080 <dockerhub-user>/portfolio-web
docker run -p 8787:8787 -e SMTP_USER=... -e SMTP_PASS=... -v portfolio-data:/app/data <dockerhub-user>/portfolio-api
```

Build locally with `docker build -t portfolio-web .` and `docker build -t portfolio-api server`. The API reads the same environment variables as on Render (`SMTP_USER`, `SMTP_PASS`, `DATABASE_URL`, `ADMIN_TOKEN`, `ALLOWED_ORIGINS`, `CONTACT_TO`); pass them with `-e`, never bake them into the image.
