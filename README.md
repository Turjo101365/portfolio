<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/brand/banner-dark.svg">
  <img alt="Turjo — Portfolio: Systems where precision and concurrency actually matter." src="docs/brand/banner-light.svg" width="100%">
</picture>

<p align="center"><b>I build systems where precision and concurrency actually matter.</b><br><sub>Full-stack &amp; AI systems engineer · CSE at AUST, Dhaka</sub></p>

**The personal portfolio of Tanmoy Chowdhury Turjo.** One dark, motion-rich page that shows the projects, live deployments, research and achievements behind the work — with a working contact form that saves and emails every message.

![React: 19](https://img.shields.io/badge/React-19-1F1214?logo=react) ![TypeScript: 5.7](https://img.shields.io/badge/TypeScript-5.7-1F1214?logo=typescript) ![Vite: 6](https://img.shields.io/badge/Vite-6-1F1214?logo=vite) ![Tailwind: 3](https://img.shields.io/badge/Tailwind-3-1F1214?logo=tailwindcss) ![Express: contact API](https://img.shields.io/badge/Express-contact%20API-1F1214?logo=express)

|  |  |
| --- | --- |
| **Live site** | <https://turjo-portfolio.onrender.com> |
| **Repository** | https://github.com/Turjo101365/portfolio |

<p align="center">
  <img src="docs/screens/overview.webp" width="1200" alt="Portfolio hero: &quot;I build systems where precision and concurrency actually matter.&quot; with the portrait card">
</p>

**Contents:** [In 30 seconds](#in-30-seconds) · [How it works](#how-it-works) · [What's inside](#whats-inside) · [Screenshots](#screenshots) · [Tech stack](#tech-stack) · [Quick start](#quick-start) · [Project structure](#project-structure) · [Limitations](#limitations) · [Team](#team)

## In 30 seconds

- **The problem.** A CV lists project names; it does not show whether anything actually runs.
- **What we built.** A single-page portfolio where each project links to its live app and source, with screenshots, case studies and a live-deployments board.
- **How it feels.** Scroll-linked type, a 3D “tech warp” of the toolbox, a connected-network background, and a command palette for quick search — all of it respects reduced motion.
- **Where it stands.** Live on Render. Project data lives in typed files, so adding a project is one entry plus a screenshot.

## How it works

```mermaid
flowchart LR
  D["Typed data<br/>projects · deployments · research · awards"] --> S["React sections<br/>hero → contact"]
  S --> P["Static build<br/>Vite"]
  P --> R["Render static site"]
  F["Contact form"] --> A["Express API<br/>validate · rate-limit"]
  A --> DB["PostgreSQL<br/>(file fallback)"]
  A --> M["Email<br/>Nodemailer"]
```

## What's inside

| For | What they get |
| --- | --- |
| Recruiters | Education and leadership timeline, ten projects with filters, live links, case studies and achievements |
| Engineers | The toolbox as a 3D tech warp, GitHub numbers and charts, research status stated honestly |
| Everyone | A contact form that saves and emails messages, a ⌘K command palette, and full keyboard / reduced-motion support |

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

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 6, Tailwind CSS 3, Framer Motion, Lenis smooth scroll, lucide-react |
| Contact API | Node.js, Express, Nodemailer, PostgreSQL (`pg`) with a local-file fallback |
| Hosting | Render: static site for the page, web service for the API (`render.yaml`) |

## Quick start

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check and build into dist/
```

Contact API (optional): `cd server && cp .env.example .env && npm install && npm start` (port 8787), then run the site with `VITE_CONTACT_API=http://localhost:8787 npm run dev`. API tests: `cd server && npm test`.

## Project structure

```text
src/
├── App.tsx                 page order: hero → path → toolbox → expertise → work → live → … → contact
├── components/dark/        sections (Hero, Journey, Toolbox, Work, Live, …) and effects
│                           (BackgroundField, TechWarp, Effects, Cursor, SmoothScroll)
├── components/             case-study modal, command palette, icons
└── data/                   projects, deployments, research, awards, skills
public/                     portrait and project screenshots
server/                     contact API: app.js, store.js, mailer.js, admin inbox
render.yaml                 Render blueprint for the contact API
```

## Limitations

- Project facts are maintained by hand in `src/data/`; they are only as current as the last edit.
- The free Render API sleeps when idle, so the first contact message after a quiet period can take a few seconds.

## Team

| Name | Role | GitHub |
| --- | --- | --- |
| Tanmoy Chowdhury Turjo | Author | [@Turjo101365](https://github.com/Turjo101365) |

## Licence

No licence file has been added yet; all rights reserved by the author until one is.

## Acknowledgements

Project screenshots are captured from each project’s live site. Icons from lucide.

---

<p align="center"><sub>Part of <a href="https://github.com/Turjo101365">Tanmoy Chowdhury Turjo</a>’s portfolio · <a href="https://turjo-portfolio.onrender.com">turjo-portfolio.onrender.com</a></sub></p>
