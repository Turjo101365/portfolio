import { Project } from '../types';
import { tr } from '../i18n';

export const projects: Project[] = [
  {
    id: 'goli-transit',
    title: 'EZZ GO (Goli-Transit)',
    tagline: tr('Multi-modal transit routing engine & live command center for high-density cities'),
    summary: 'A hyper-local transit routing platform engineered to solve Dhaka\'s mobility bottlenecks across alleyways (golis), multi-modal networks (MRT-6 Metro, city buses, CNGs, rickshaws), and arterial corridors. Combines graph-based shortest path routing with real-time disruption recalculation.',
    category: 'Full-Stack · GIS & Routing',
    year: '2026',
    accent: 'crimson',
    technologies: ['Node.js', 'Express.js', 'React 18', 'Three.js', 'Leaflet GIS', 'MySQL 8', 'Redis', 'Zod', 'JWT'],
    liveUrl: 'https://frontend-nine-ashen-17.vercel.app',
    screenshot: '/shots/goli-transit.webp',
    githubUrl: 'https://github.com/Turjo101365/Goli-Transit',
    isLive: true,
    
    badgeLabel: tr('Full-Stack · Routing Engine'),
    caseStudy: {
      overview: tr('Dhaka is one of the densest cities on earth, characterized by informal narrow streets (golis) where four-wheel vehicles cannot enter, unpredictable road blockages, and an emerging metro corridor (MRT-6). Traditional mapping services fail to reflect multimodal local reality.'),
      problem: tr('Commuters frequently experience multi-hour delays because conventional navigation assumes homogeneous vehicle access and static road graphs, failing to calculate mode-switch penalties or narrow alley shortcuts.'),
      technicalSolution: tr('Engineered a multi-modal graph routing core utilizing Dijkstra and A* pathfinding with custom mode-transition penalties over a realistic spatial node network of Dhaka. Integrated real-time anomaly detection to dynamically penalize disrupted edges and calculate automated detours, supported by a database-driven fare engine, Three.js 3D corridor visualizer, and an operations command center.'),
      keyHighlights: [
        tr('Multi-modal graph traversal: Walking, Rickshaws, CNGs, City Buses, and MRT-6 Metro'),
        tr('Dynamic disruption rerouting with crowdsourced incident verification workflow'),
        tr('Three.js 3D traffic simulation rendering volumetric corridor congestion'),
        tr('Role-separated admin command center with audit logs, node editor, and fare matrices'),
        tr('Bilingual interface with complete English and native Bengali (বাংলা) localization')
      ],
      metrics: [
        { label: tr('Commits Contributed'), value: tr('85 (Lead Author)') },
        { label: tr('Modes Supported'), value: tr('5 Transit Types') },
        { label: tr('Live Server Status'), value: tr('100% Operational') }
      ]
    }
  },
  {
    id: 'fuelguard',
    title: 'FuelGuard',
    tagline: tr('Resilient decision-support system for fuel supply operations'),
    summary: 'A decision-support platform built for the BUP CSE Fest 2026 hackathon finals that watches a simulated national fuel network, forecasts demand, recommends allocations through LP / greedy / reinforcement-learning policies, and keeps a human in the loop — while staying up through simulator faults, database outages and load spikes.',
    category: 'Full-Stack · AI Decision Systems',
    year: '2026',
    accent: 'amber',
    technologies: ['Python', 'FastAPI', 'React 19', 'TypeScript', 'PostgreSQL', 'LangGraph', 'LightGBM', 'Gymnasium RL', 'Prometheus', 'Grafana', 'k6', 'Docker'],
    liveUrl: 'https://fuelguard-mission-control.onrender.com',
    screenshot: '/shots/fuelguard.webp',
    githubUrl: 'https://github.com/fairuz-anadi/bup_hampton',
    isLive: true,
    achievement: '🏆 Finalist · Top 20 / 600 — BUP CSE Fest 2026',
    award: tr('🏆 Finalist · Top 20 / 600 · BUP CSE Fest 2026'),
    badgeLabel: tr('Hackathon · Fuel Ops AI'),
    caseStudy: {
      overview: tr('Our team\'s project for the BUP CSE Fest 2026 Software & AI Hackathon finals, where it placed in the top 20 of 600. FuelGuard runs against the organizer-provided BUP Fuel Supply Simulator (a simulated environment — it never touches real fuel infrastructure). Its operator UI — Overview, Intelligence, Simulation Lab and System Health — tells one story: what is happening, what is at risk, what the system recommends, why, and what happens if the operator acts.'),
      architectureDiagram: `official simulator ──REST + SSE──► simulator client ──► state store ──► /api/state ──► UI / intelligence
   (never modified)       timeouts, retries,       last-good snapshot,
                          circuit breaker,         in-transit ledger,
                          validation               freshness per resource
        ▲
        │ POST /v1/allocations (idempotent)
 allocation writer ◄── decision service ◄── human approve / modify / reject ◄── recommendation
  pre-checks that          ├──► Postgres (decisions, policy runs; buffered when down)
  prevent fuel loss        └──► outcome check: actual vs Twin projection

Prometheus ◄── /metrics      Grafana ◄── Prometheus      JSON logs ─► stdout`,
      problem: tr('Fuel operators must move diesel, petrol and octane from depots to stations under shifting demand, route disruptions and strict reserve rules — and the decision tooling itself has to keep working when its data source times out, returns bad data or goes down.'),
      technicalSolution: tr('A FastAPI backend wraps the simulator with timeouts, jittered retries, a circuit breaker, validation and a last-known-good state store. Each tick a decision engine runs detect → forecast (LightGBM) → risk → LP / greedy optimisation → digital-twin projection, with an RL agent acting only as a candidate generator behind deterministic guardrails. Recommendations go through a confidence gate and human approve / modify / reject, are written with idempotency keys and pre-checks that block fuel-destroying shipments, and are verified against the twin afterwards. A LangGraph copilot and a RAG knowledge base explain decisions; Prometheus, Grafana and k6 cover observability and load testing.'),
      keyHighlights: [
        tr('Resilient simulator client: retries, circuit breaker, stale-data marking and validation with a last-good snapshot'),
        tr('Decision engine: detect → forecast → risk → LP / greedy → digital-twin projection, plus a Policy Gauntlet comparing policies on every crisis scenario'),
        tr('Safety-first RL: 58-dim Gymnasium environment, 25 discrete actions, reward that enforces the 10% depot reserve — never dispatches autonomously'),
        tr('Human-in-the-loop approvals with confidence gate, autonomy modes, idempotent writes and pre-checks that block shipments that would destroy fuel'),
        tr('LangGraph copilot with faithfulness checks and a RAG knowledge base of policies, specs and historical reports'),
        tr('Chaos Lab, Prometheus alerts, Grafana dashboards, k6 load tests and a CI pipeline with smoke tests including a database outage'),
        tr('Snapshot cache shields the simulator: at 600 simulated operators the simulator stayed at 12–15% CPU'),
        tr('Fixed the submit path under load: approve → PENDING allocation went from p95 1.55 s to p95 483 ms'),
        tr('Policy Gauntlet reports results honestly — including the crisis scenarios where the LP policy lost to a naive rule'),
        tr('Fail-closed operator-key auth on every write; mock-first UI that keeps the last snapshot and pauses approvals if the backend drops')
      ],
      metrics: [
        { label: tr('Hackathon result'), value: tr('Top 20 / 600') },
        { label: tr('Read throughput @ 600 VUs'), value: tr('594 req/s · 0% errors') },
        { label: tr('Operator errors @ 25% sim faults'), value: tr('0 / 7,913 req') },
        { label: tr('Approve → submitted (p95)'), value: tr('1.55 s → 483 ms') },
        { label: tr('Crisis scenarios in Gauntlet'), value: '10' },
        { label: tr('RL environment'), value: tr('58-dim · 25 actions') }
      ]
    }
  },
  {
    id: 'agentwallet',
    title: 'RELAY (AgentWallet)',
    tagline: tr('AI treasury agent that can plan and pay — only inside limits the owner signed and a smart contract enforces'),
    summary: 'An AI finance assistant for a crypto treasury: you ask in plain language, the agent plans and drafts payments with 17 typed tools, deterministic code checks every number, the owner approves with one EIP-712 signature (or a bounded grant), and a Solidity contract on Ethereum Sepolia enforces it all again before any money moves.',
    category: 'Web3 · AI Agents',
    year: '2026',
    accent: 'teal',
    technologies: ['Solidity', 'Hardhat', 'Ethereum Sepolia', 'EIP-712', 'SIWE', 'Node.js', 'Express', 'React 18', 'Vite', 'PostgreSQL', 'LLM tool calling', 'zod', 'Python RL'],
    liveUrl: 'https://agentwallet-judge.vercel.app/evidence',
    screenshot: '/shots/agentwallet.webp',
    githubUrl: 'https://github.com/Turjo101365/AgentWallet',
    isLive: true,
    award: tr('🌏 2026 Shenzhen International FinTechathon · Topic F: Agent Wallet'),
    badgeLabel: tr('FinTechathon · Agent Wallet'),
    caseStudy: {
      overview: tr('RELAY — “Finance on Autopilot” — is our team’s entry (with Samprity Haque) for the 2026 Shenzhen International FinTechathon, Topic F: Agent Wallet. It runs a crypto treasury the way a careful finance assistant would: you ask → the AI plans and drafts → code checks every number → you sign → the contract enforces → the receipt is verified. Everything ran on the Ethereum Sepolia testnet; the live site is now read-only evidence, and RELAY has never handled real money.'),
      problem: tr('Letting an AI agent move money is only useful if it can act on its own — and only safe if it cannot overspend, pay an unknown address, or be hijacked. Most “AI wallet” demos either just suggest transactions or hand the model a private key.'),
      technicalSolution: tr('The model gets capabilities, not financial authority. An Express backend exposes 17 strict, typed tools (treasury overview, plan, propose transfer, schedule payment, explain, pause…) to an OpenAI-compatible or Anthropic model. A deterministic risk and policy engine runs 14 named checks on block-pinned chain reads; a proposal state machine, scheduler, executor and reorg-aware indexer handle the rest, with a SHA-256 hash-chained audit log in PostgreSQL. The owner signs single transfers with EIP-712 or bounded grants (fixed amount, run count, expiry), and AgentWallet.sol v2 re-verifies signatures, deadlines, grant counters, the recipient allowlist, per-transaction and daily caps, single-use IDs and the pause switch on-chain.'),
      keyHighlights: [
        tr('AI drafts, code decides: amounts, priorities and allow/deny come from deterministic logic, never from model output'),
        tr('14 named risk checks (e.g. PER_TX_LIMIT, BALANCE_AND_RESERVE) explained back to the user when a payment is blocked'),
        tr('Owner approval via EIP-712 signatures or bounded grants; autonomous runs only inside a signed grant'),
        tr('Smart contract refuses replay, forged or non-owner signatures, exhausted grants, outsiders and unsigned transfers'),
        tr('Real Sepolia evidence: a 12-transaction run verified by 26/26 public checks, including 6 refused attack attempts'),
        tr('Honest limits documented: reserve and quotas are backend-only, no external audit, testnet only')
      ],
      metrics: [
        { label: tr('Agent tools'), value: tr('17 typed tools') },
        { label: tr('Security checks (public)'), value: tr('26 / 26 passed') },
        { label: tr('Test suites'), value: tr('390 tests passed') }
      ]
    }
  },
  {
    id: 'earthpulse',
    title: 'EarthPulse 3D',
    tagline: tr('Harmonizing NASA MODIS & VIIRS fire hotspots into one wildfire intelligence platform'),
    summary: 'Built for the NASA Space Apps Challenge 2026 (Harmonization of MODIS and VIIRS Hot Spots), where it was a finalist. EarthPulse ingests NASA FIRMS near-real-time fire detections from Terra, Aqua, Suomi-NPP and NOAA-20/21, links the two sensor families into single fire events, and layers ML forecasting, anomaly detection, RL response planning and a multi-agent AI copilot on a 3D CesiumJS globe.',
    category: 'Earth Observation · AI',
    year: '2026',
    accent: 'crimson',
    technologies: ['Python', 'FastAPI', 'CesiumJS', 'NASA FIRMS', 'scikit-learn', 'PyTorch (GRU)', 'Gymnasium RL', 'LangGraph', 'H3', 'MediaPipe (WASM)', 'Prometheus', 'Docker'],
    liveUrl: 'https://earthpulse-ae81.onrender.com',
    screenshot: '/shots/earthpulse.webp',
    githubUrl: 'https://github.com/Turjo101365/EarthPulse',
    isLive: true,
    award: tr('🏆 Finalist · NASA Space Apps Challenge 2026'),
    badgeLabel: tr('NASA Space Apps · Finalist'),
    caseStudy: {
      overview: tr('EarthPulse was our project for the NASA Space Apps Challenge 2026, challenge “Harmonization of MODIS and VIIRS Hot Spots”, and reached the finals. The core deliverable is a harmonized burning-activity calendar; on top of it sit ML, reinforcement-learning and agentic-AI layers, all shown on a camera-driven 3D globe with an Overview, a Fire Intel dashboard and Earth Impact, Architecture and RL pages in English and Bangla.'),
      problem: tr('MODIS and VIIRS see the same fires at different resolutions, times and footprints, so their hotspot feeds disagree and double-count. Hundreds of thousands of raw points also overwhelm a browser globe.'),
      technicalSolution: tr('A footprint-aware matcher links every VIIRS pixel to the MODIS pixel whose footprint contains it (distance and ±120-minute time window), never dropping an observation, and fits an FRP calibration on matched pairs. The FastAPI backend re-downloads the FIRMS 24-hour and 7-day feeds on a schedule, builds daily, monthly and hour-of-day calendars, and serves viewport-bounded queries with altitude-driven level-of-detail clustering to CesiumJS. A Random Forest classifies hotspots, a GRU forecasts next-24-hour activity per H3 region, an Isolation Forest flags unusual cell-days, DQN/PPO agents plan fire-team response in a Gymnasium environment, and a LangGraph supervisor with satellite, prediction, RL and research agents writes evidence-based reports.'),
      keyHighlights: [
        tr('Footprint-aware MODIS ↔ VIIRS matcher: precision 0.996, recall 0.998 on a controlled benchmark'),
        tr('Live 24 h harmonization: 122,522 detections → 64,762 fire events (measured 25 Nov – 2 Dec 2026)'),
        tr('Random Forest hotspot classifier (vegetation-fire F1 0.95) and GRU 24 h forecaster that beats persistence'),
        tr('RL fire-response planning: PPO / DQN match the strongest heuristic and beat FIFO and random by ~35%'),
        tr('LangGraph multi-agent copilot that also works without an LLM key (evidence-only reports)'),
        tr('Camera-driven 3D globe with LOD clustering, 2D GIS view and MediaPipe hand-gesture navigation')
      ],
      metrics: [
        { label: 'NASA Space Apps 2026', value: tr('Finalist') },
        { label: tr('Matcher F1 (benchmark)'), value: '0.997' },
        { label: tr('Detections harmonized (24 h)'), value: '122,522' }
      ]
    }
  },
  {
    id: 'agroorbit',
    title: 'AgroOrbit',
    tagline: tr('Test next season before you plant it — crop-rotation planner for Bangladeshi farmers'),
    summary: 'Built by Team Last Call (which I led) for Aethermind 2026 at BRAC University. AgroOrbit lets a farmer compare crop rotations for their own field, weight what matters to them, and stress-test each plan against rainfall drops using 30 years of NASA POWER climate data — in Bangla and English.',
    category: 'AgriTech · Frontend',
    year: '2026',
    accent: 'teal',
    technologies: ['React 19', 'TypeScript', 'Vite', 'React Router 7', 'NASA POWER data', 'i18n (Bangla / English)', 'CSS animation'],
    liveUrl: 'https://agroorbit-ljio.onrender.com',
    screenshot: '/shots/agroorbit.webp',
    githubUrl: 'https://github.com/Turjo101365/AgroOrbit',
    isLive: true,
    award: tr('🌱 Aethermind 2026 · BRAC University'),
    badgeLabel: tr('Aethermind 2026 · Team Lead'),
    caseStudy: {
      overview: tr('AgroOrbit is Team Last Call’s entry for Aethermind 2026, hosted by BRAC University. I led the team (with Prottoy Saha Dip, S.M. Sao Mio Rashid Sakin and Md. Thouhidul Islam). It is a frontend prototype: rotation scores, stress drops and plots are sample values, while climate figures are real NASA POWER data for Sunamganj (25.07 N, 91.40 E, 1995–2024).'),
      problem: tr('Farmers in flood- and drought-prone districts choose next season’s crops on habit, without a simple way to compare rotations or see which plan still holds up if the rain changes.'),
      technicalSolution: tr('A React 19 + TypeScript single-page app with eight screens — Overview, Field, Climate, Planner, Compare, Stress test, Crop health and Ask AgroOrbit. Rotations are scored on five factors (climate, water, soil, crop fit, income) that the farmer can re-weight; a season planner places crops on a half-month calendar; the stress test shows the yield loss of each rotation under 10–40% rainfall drops and an “Adaptation Margin”; an illustrated field swipe compares the current crop with the alternative. Everything is bilingual with light and dark themes.'),
      keyHighlights: [
        tr('Compare rotations on 5 weighted factors and see which one wins for your priorities'),
        tr('Rainfall stress test (−10% to −40%) with an Adaptation Margin for each plan'),
        tr('Real NASA POWER climate history (1995–2024) for the sample district'),
        tr('Season planner on a half-month crop calendar (Aman, Boro, Aus, mustard, mungbean, wheat)'),
        tr('Illustrated before/after field swipe, crop-health mock-up and scripted “Ask AgroOrbit” answers'),
        tr('Full Bangla / English switch with light and dark themes')
      ],
      metrics: [
        { label: tr('Event'), value: tr('Aethermind 2026 · BRAC University') },
        { label: tr('My role'), value: tr('Team lead') },
        { label: tr('Screens'), value: tr('8 · Bangla / English') }
      ]
    }
  },
  {
    id: 'gridwise',
    title: 'GridWise',
    tagline: tr('Plain-English operator directives translated into provably optimal microgrid schedules'),
    summary: 'An intelligent energy scheduling engine uniting natural language processing, deterministic safety guardrails, and exact mathematical optimization to orchestrate 24-hour campus energy dispatch across batteries, solar PV, and grid tariffs.',
    category: 'Applied AI · Constrained Optimization',
    year: '2026',
    accent: 'amber',
    technologies: ['Python 3.12', 'FastAPI', 'SciPy (HiGHS LP)', 'NumPy', 'Pydantic v2', 'OpenAI', 'Groq', 'React 19', 'TypeScript', 'Docker'],
    liveUrl: 'https://gridwise-hampton.onrender.com',
    screenshot: '/shots/gridwise.webp',
    githubUrl: 'https://github.com/fairuz-anadi/gridWise',
    isLive: true,
    achievement: '🚀 BUP CSE Fest 2026 Software & AI Hackathon',
    badgeLabel: tr('Hackathon · AI & LP Optimizer'),
    caseStudy: {
      overview: tr('Campus energy operators communicate in colloquial instructions ("hold 40% battery for evening exams", "feeder derated 5-8 PM"). Direct prompting of LLMs to generate dispatch schedules produces numerical hallucinations and battery damage.'),
      problem: tr('Bridging human linguistic nuance and strict physical electrical constraints without allowing probabilistic models to touch the actual kilowatt dispatch numbers.'),
      technicalSolution: tr('Decoupled semantic extraction from numerical optimization: LLMs (OpenAI/Groq) parse directives into structured JSON overrides. A deterministic guardrail pipeline validates physical sanity and passes the boundaries to a SciPy HiGHS linear programming solver that mathematically guarantees minimum cost under campus constraints.'),
      keyHighlights: [
        tr('Zero-hallucination architecture: LLM parses linguistics, HiGHS solver computes megawatts'),
        tr('Deterministic validation guardrails preventing battery overcharge or feeder overload'),
        tr('Interactive React 19 operator console with Recharts 24-hour load telemetry'),
        tr('FastAPI asynchronous REST backend with automated cron keep-alive pinging (0.13s response)'),
        tr('Extensive pytest verification fixture based on official BUP CSE Fest test cases')
      ],
      metrics: [
        { label: tr('Evaluation Speed'), value: '0.13s Health P99' },
        { label: tr('Optimization Engine'), value: 'SciPy HiGHS LP' },
        { label: tr('Operational Safety'), value: tr('100% Guaranteed') }
      ]
    }
  },
  {
    id: 'acadiq',
    title: 'AcadIQ',
    tagline: tr('Academic intelligence & multi-LLM jury exam moderation platform for university faculty'),
    summary: 'An AI-powered academic decision-support platform designed to assist university faculty in syllabus coverage auditing, Bloom\'s taxonomy balancing, and historical question redundancy detection, featuring an automated Multi-LLM Jury evaluation pipeline.',
    category: 'Full-Stack · Multi-LLM Systems',
    year: '2026',
    accent: 'indigo',
    technologies: ['TypeScript 5.5', 'Node.js', 'Express', 'React 18', 'Prisma ORM', 'MySQL 8', 'Ollama', 'Docker Compose', 'Chart.js'],
    liveUrl: 'https://acadiq-platform.onrender.com',
    screenshot: '/shots/acadiq.webp',
    githubUrl: 'https://github.com/Turjo101365/AcadIQ',
    isLive: true,
    achievement: '🚀 AUST CSE Carnival AI Build Hackathon',
    badgeLabel: tr('Hackathon · Multi-LLM Jury'),
    caseStudy: {
      overview: tr('University faculty invest significant manual hours auditing exam papers to ensure questions align proportionally with the syllabus, avoid excessive recall questions, and do not repeat previous years\' papers.'),
      problem: tr('Manual syllabus auditing is slow, inconsistent across departments, and prone to oversight. Single-LLM grading scripts are biased and lack transparent disagreement signaling.'),
      technicalSolution: tr('Built a full-stack platform with clean architecture. Features a local on-device Ollama subsystem for privacy-preserving PDF RAG, paired with a 4-model Multi-LLM Jury (Qwen2.5, Phi3.5, Mistral, LLoRA) that cross-grades student answers against reference rubrics and flags discrepancies for human review.'),
      keyHighlights: [
        tr('Local Ollama AI system providing zero-cloud PDF RAG, vision QA, and question generation'),
        tr('Multi-LLM Jury evaluator scoring student answers with automated discrepancy detection'),
        tr('Bloom\'s taxonomy distribution & syllabus coverage analyzer with Chart.js analytics'),
        tr('Student answer script batch evaluation with custom BeSTRaP and OS dataset seeding'),
        tr('Docker containerized deployment with Prisma ORM and MySQL 8.0')
      ],
      metrics: [
        { label: tr('Commits Contributed'), value: tr('33 (Lead AI Author)') },
        { label: tr('Models in Jury'), value: tr('4 Distinct LLMs') },
        { label: tr('Privacy Mode'), value: tr('100% Local RAG') }
      ]
    }
  },
  {
    id: 'mela',
    title: 'MELA (MelaFair)',
    tagline: tr('High-concurrency digital fair & event management platform with row-level database locking'),
    summary: 'An enterprise cultural exhibition management platform built with ASP.NET Core 8 MVC and SQL Server 2022. Coordinates multi-day festivals, high-concurrency commercial stall leasing, and gate admission quotas without double-booking race conditions.',
    category: 'Enterprise Backend · Concurrency Control',
    year: '2026',
    accent: 'teal',
    technologies: ['C# 12', '.NET 8', 'ASP.NET Core MVC', 'SQL Server 2022', 'Dapper', 'Entity Framework Core', 'Docker', 'Tailwind CSS', 'GitHub Actions'],
    liveUrl: 'https://mela.runasp.net',
    screenshot: '/shots/mela.webp',
    githubUrl: 'https://github.com/Turjo101365/MELA',
    isLive: true,
    achievement: '🏛️ High-Throughput Relational Architecture Showcase',
    badgeLabel: tr('Enterprise · Concurrency Safe'),
    caseStudy: {
      overview: tr('Traditional festival booth booking relies on manual paperwork or uncoordinated spreadsheets. When prime stalls open for booking simultaneously, race conditions trigger catastrophic double-bookings and revenue disputes.'),
      problem: tr('Ensuring atomic stall reservation and ticket inventory decrement under heavy millisecond concurrent traffic without database deadlocks or data corruption.'),
      technicalSolution: tr('Implemented a dual-ORM architecture pairing Dapper for high-speed stored procedures and analytical views with Entity Framework Core for entity mapping. Enforced atomic commercial booth reservations via SQL Server row-level update locks (UPDLOCK, ROWLOCK) and capacity triggers.'),
      keyHighlights: [
        tr('Pessimistic database locking (UPDLOCK, ROWLOCK) guaranteeing zero double-bookings'),
        tr('Dual-ORM hybrid: Dapper micro-ORM for stored procedures, EF Core for domain models'),
        tr('Four discrete role personas (Admin, Vendor, Staff, Visitor) with cryptographic anti-forgery'),
        tr('Containerized multi-stage Docker build with automated xUnit regression CI/CD'),
        tr('Production hosting on MonsterASP.NET with SQL Server 2022 database cluster')
      ],
      metrics: [
        { label: tr('Locking Strategy'), value: 'UPDLOCK, ROWLOCK' },
        { label: tr('Double Bookings'), value: tr('0 (Mathematically Safe)') },
        { label: tr('Automated Tests'), value: tr('xUnit CI Verified') }
      ]
    }
  },
  {
    id: 'fridgemama',
    title: 'FridgeMama (Leftover Chef)',
    tagline: tr('Smart fridge companion — detect, track and cook before it spoils'),
    summary: 'Photograph the inside of your fridge and a YOLO vision model names what is in it; the app estimates shelf life, warns before food spoils, and ranks recipes by what you already own — in Bangla and English, running entirely on the laptop with no cloud.',
    category: 'Computer Vision · Full-Stack',
    year: '2026',
    accent: 'purple',
    technologies: ['YOLOv8n (fine-tuned)', 'YOLO-World', 'FastAPI', 'Python', 'Laravel 10', 'React 19', 'Tailwind 4', 'PWA', 'Docker'],
    liveUrl: 'https://fridgemama.vercel.app',
    screenshot: '/shots/fridgemama.webp',
    githubUrl: 'https://github.com/Turjo101365/leftover-chef',
    isLive: true,
    badgeLabel: tr('Team project · Vision AI'),
    caseStudy: {
      overview: tr('A team project (Easteak Ahmed, Saleh Mahmud Sami, Fairuz Anadi and me) that closes the whole loop: detect → track → warn → cook → measure waste saved. My part was the vision sidecar: integrating our fine-tuned YOLOv8n checkpoint (best.pt), mapping its predictions to the app’s ingredient catalogue, and adding Adminer to the dev stack. The public site is an online preview — fully clickable, with the detector replaced by a recording.'),
      problem: tr('People stand in front of the fridge unsure what to cook, while food quietly expires at the back. Expiry-tracker apps make you type every item and date, so they are abandoned within a week — the camera should do the logging.'),
      technicalSolution: tr('A React 19 + Tailwind 4 front end talks to a Laravel 10 API, which proxies images to a stateless FastAPI vision sidecar ("image in, boxes out"). The sidecar loads a fine-tuned 30-class YOLOv8n model first and falls back to open-vocabulary YOLO-World and then COCO weights, normalising raw labels to canonical ingredients through a vocabulary map. Laravel assigns shelf life from a food-science table, computes tiered freshness, and ranks recipes with transparent arithmetic (0.6 × match + 0.4 × urgency + a local-cuisine bonus).'),
      keyHighlights: [
        tr('Fine-tuned YOLOv8n (30 food classes, ~6 MB) with automatic fallback: fine-tuned → YOLO-World → COCO'),
        tr('Vocabulary map that turns raw detector labels into the exact ingredient rows in the database'),
        tr('Auto shelf-life and tiered freshness (Fresh · Use soon · Use today) with countdown bars'),
        tr('Recipe ranking by match and urgency, with Bangladeshi dishes weighted up and Bengali names beside English'),
        tr('Runs fully offline on a laptop CPU; installable as a PWA on phones over local Wi-Fi'),
        tr('Fast-forward-a-day simulation, voice assistant and a food-waste-saved counter')
      ],
      metrics: [
        { label: tr('Detector'), value: tr('YOLOv8n · 30 classes') },
        { label: tr('Inference (CPU)'), value: tr('~313 ms / photo') },
        { label: tr('Cloud needed'), value: tr('None — fully local') }
      ]
    }
  },
  {
    id: 'electromart',
    title: 'ElectroMart',
    tagline: tr('Bilingual online electronics store for Bangladesh with a real order pipeline'),
    summary: 'A full e-commerce site for electronics in Bangladesh — React storefront in Bangla and English, an Express + PostgreSQL API with accounts, server-checked orders, public order tracking and an admin status flow, deployed on Render as database + API + static site.',
    category: 'Full-Stack · E-commerce',
    year: '2026',
    accent: 'teal',
    technologies: ['React 19', 'React Router 7', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'bcrypt', 'i18n (Bangla / English)', 'Light / dark themes', 'Render'],
    liveUrl: 'https://electromart700.onrender.com',
    screenshot: '/shots/electromart.webp',
    githubUrl: 'https://github.com/Turjo101365/Electromart',
    isLive: true,
    badgeLabel: tr('Team project · E-commerce'),
    caseStudy: {
      overview: tr('ElectroMart started as a team project with Feroz Alam and Nazmus Jahan Roxy and was rebuilt into a complete store: catalogue, cart and wishlist, checkout, accounts, order history and public order tracking, with every page available in Bangla and English.'),
      problem: tr('A student storefront usually trusts the browser — prices, stock and order state live on the client, so they can be tampered with and nothing survives a refresh or a second device.'),
      technicalSolution: tr('A React 19 single-page app (19 routes) talks to an Express REST API backed by PostgreSQL. The API owns the truth: it re-checks prices and stock when an order is placed, restores stock when an order is cancelled, hashes passwords with bcrypt and issues JWTs for sessions. Customers can track an order by code without exposing personal details, and an admin key moves orders through Processing → Confirmed → Shipped → Out for delivery → Delivered. The product catalogue lives in a JSON file that is synced into the database on every start, and a Render blueprint provisions the database, API and static site together.'),
      keyHighlights: [
        tr('Bangla / English language switch across the whole storefront'),
        tr('Redesigned storefront with light and dark themes, a glass header and a rotating product showcase'),
        tr('Server-side price and stock validation on checkout; stock restored on cancellation'),
        tr('JWT + bcrypt accounts with profile, password change and order history'),
        tr('Public order tracking by code without personal details; admin-key status updates'),
        tr('Delivery charges by zone (inside / outside Dhaka) with free delivery over ৳5,000'),
        tr('One-click Render blueprint: PostgreSQL + API + static frontend')
      ],
      metrics: [
        { label: tr('Catalogue'), value: tr('8 categories · 24 products') },
        { label: tr('Languages'), value: tr('Bangla · English') },
        { label: tr('Deployment'), value: 'Render · DB + API + Web' }
      ]
    }
  },
];
