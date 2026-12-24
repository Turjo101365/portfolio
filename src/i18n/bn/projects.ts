/** English text → Bangla text */
export const projects: Record<string, string> = {
  'Full-Stack · GIS & Routing': 'ফুল-স্ট্যাক · জিআইএস ও রাউটিং',
  'Full-Stack · AI Decision Systems': 'ফুল-স্ট্যাক · এআই সিদ্ধান্ত সহায়তা',
  'Web3 · AI Agents': 'ওয়েব৩ · এআই এজেন্ট',
  'Earth Observation · AI': 'পৃথিবী পর্যবেক্ষণ · এআই',
  'AgriTech · Frontend': 'কৃষিপ্রযুক্তি · ফ্রন্টএন্ড',
  'Applied AI · Constrained Optimization': 'প্রয়োগমুখী এআই · শর্তযুক্ত অপটিমাইজেশন',
  'Full-Stack · Multi-LLM Systems': 'ফুল-স্ট্যাক · একাধিক LLM',
  'Enterprise Backend · Concurrency Control': 'এন্টারপ্রাইজ ব্যাকএন্ড · কনকারেন্সি নিয়ন্ত্রণ',
  'Computer Vision · Full-Stack': 'কম্পিউটার ভিশন · ফুল-স্ট্যাক',
  'Full-Stack · E-commerce': 'ফুল-স্ট্যাক · ই-কমার্স',
  'Full-Stack · Routing Engine': 'ফুল-স্ট্যাক · রাউটিং ইঞ্জিন',
  'Hackathon · Fuel Ops AI': 'হ্যাকাথন · জ্বালানি ব্যবস্থাপনার এআই',
  'FinTechathon · Agent Wallet': 'FinTechathon · এজেন্ট ওয়ালেট',
  'NASA Space Apps · Finalist': 'NASA Space Apps · ফাইনালিস্ট',
  'Aethermind 2026 · Team Lead': 'Aethermind 2026 · দলনেতা',
  'Hackathon · AI & LP Optimizer': 'হ্যাকাথন · এআই ও LP অপটিমাইজার',
  'Hackathon · Multi-LLM Jury': 'হ্যাকাথন · একাধিক LLM-এর জুরি',
  'Enterprise · Concurrency Safe': 'এন্টারপ্রাইজ · কনকারেন্সিতে নিরাপদ',
  'Team project · Vision AI': 'দলীয় প্রজেক্ট · ভিশন এআই',
  'Team project · E-commerce': 'দলীয় প্রজেক্ট · ই-কমার্স',
  '🏆 Finalist · Top 20 / 600 · BUP CSE Fest 2026':
    '🏆 ফাইনালিস্ট · ৬০০ দলের মধ্যে শীর্ষ ২০ · BUP CSE Fest 2026',
  '🌏 2026 Shenzhen International FinTechathon · Topic F: Agent Wallet':
    '🌏 ২০২৬ শেনজেন আন্তর্জাতিক FinTechathon · বিষয় F: Agent Wallet',
  '🏆 Finalist · NASA Space Apps Challenge 2026': '🏆 ফাইনালিস্ট · NASA Space Apps Challenge 2026',
  '🌱 Aethermind 2026 · BRAC University': '🌱 Aethermind 2026 · ব্র্যাক বিশ্ববিদ্যালয়',
  'Multi-modal transit routing engine & live command center for high-density cities':
    'ঘনবসতির শহরের জন্য নানা বাহনের রাউটিং ইঞ্জিন ও লাইভ নিয়ন্ত্রণকেন্দ্র',
  'Dhaka is one of the densest cities on earth, characterized by informal narrow streets (golis) where four-wheel vehicles cannot enter, unpredictable road blockages, and an emerging metro corridor (MRT-6). Traditional mapping services fail to reflect multimodal local reality.':
    'ঢাকা পৃথিবীর সবচেয়ে ঘনবসতির শহরগুলোর একটি। এখানে আছে সরু গলি যেখানে চার চাকার গাড়ি ঢোকে না, হঠাৎ বন্ধ হয়ে যাওয়া রাস্তা, আর নতুন মেট্রোরেল (MRT-6)। প্রচলিত ম্যাপ সেবা এই বাস্তবতা ধরতে পারে না।',
  'Commuters frequently experience multi-hour delays because conventional navigation assumes homogeneous vehicle access and static road graphs, failing to calculate mode-switch penalties or narrow alley shortcuts.':
    'প্রচলিত ন্যাভিগেশন ধরে নেয় সব রাস্তায় সব গাড়ি চলে আর রাস্তার গ্রাফ কখনো বদলায় না। তাই বাহন বদলের সময় বা গলির শর্টকাট হিসাবে আসে না, আর যাত্রীরা প্রায়ই কয়েক ঘণ্টা দেরিতে পড়েন।',
  'Engineered a multi-modal graph routing core utilizing Dijkstra and A* pathfinding with custom mode-transition penalties over a realistic spatial node network of Dhaka. Integrated real-time anomaly detection to dynamically penalize disrupted edges and calculate automated detours, supported by a database-driven fare engine, Three.js 3D corridor visualizer, and an operations command center.':
    'ঢাকার বাস্তবসম্মত স্থানিক নেটওয়ার্কের ওপর Dijkstra ও A* দিয়ে নানা বাহনের রাউটিং বানিয়েছি, সঙ্গে বাহন বদলের আলাদা পেনাল্টি। রিয়েল-টাইমে সমস্যা ধরা পড়লে সেই পথের খরচ বেড়ে যায় আর বিকল্প পথ নিজে থেকেই বের হয়। সঙ্গে আছে ডেটাবেসভিত্তিক ভাড়ার হিসাব, Three.js-এর থ্রিডি করিডোর আর পরিচালনার নিয়ন্ত্রণকেন্দ্র।',
  'Multi-modal graph traversal: Walking, Rickshaws, CNGs, City Buses, and MRT-6 Metro':
    'এক গ্রাফে নানা বাহন: হাঁটা, রিকশা, সিএনজি, সিটি বাস আর MRT-6 মেট্রো',
  'Dynamic disruption rerouting with crowdsourced incident verification workflow':
    'রাস্তা বন্ধ হলে নতুন পথ, সঙ্গে মানুষের পাঠানো খবর যাচাইয়ের ব্যবস্থা',
  'Three.js 3D traffic simulation rendering volumetric corridor congestion':
    'করিডোরের যানজট দেখায় এমন Three.js থ্রিডি সিমুলেশন',
  'Role-separated admin command center with audit logs, node editor, and fare matrices':
    'ভূমিকা অনুযায়ী আলাদা অ্যাডমিন প্যানেল: অডিট লগ, নোড এডিটর আর ভাড়ার তালিকা',
  'Bilingual interface with complete English and native Bengali (বাংলা) localization':
    'পুরো ইন্টারফেস ইংরেজি ও বাংলায়',
  'Commits Contributed': 'আমার কমিট',
  '85 (Lead Author)': '৮৫ (প্রধান লেখক)',
  'Modes Supported': 'বাহনের ধরন',
  '5 Transit Types': '৫ ধরনের যাতায়াত',
  'Live Server Status': 'লাইভ সার্ভার',
  '100% Operational': '১০০% চালু',
  'Resilient decision-support system for fuel supply operations':
    'জ্বালানি সরবরাহের জন্য চাপে টিকে থাকা সিদ্ধান্ত সহায়ক ব্যবস্থা',
  'Our team\'s project for the BUP CSE Fest 2026 Software & AI Hackathon finals, where it placed in the top 20 of 600. FuelGuard runs against the organizer-provided BUP Fuel Supply Simulator (a simulated environment — it never touches real fuel infrastructure). Its operator UI — Overview, Intelligence, Simulation Lab and System Health — tells one story: what is happening, what is at risk, what the system recommends, why, and what happens if the operator acts.':
    'BUP CSE Fest 2026 Software & AI Hackathon-এর ফাইনালে আমাদের দলের প্রজেক্ট, ৬০০ দলের মধ্যে শীর্ষ ২০-এ ছিল। FuelGuard চলে আয়োজকদের দেওয়া BUP Fuel Supply Simulator-এর সঙ্গে (এটি কৃত্রিম পরিবেশ, আসল জ্বালানি অবকাঠামো কখনো ছোঁয় না)। এর পর্দাগুলো, Overview, Intelligence, Simulation Lab আর System Health, একটাই গল্প বলে: কী ঘটছে, ঝুঁকি কোথায়, সিস্টেম কী করতে বলছে, কেন, আর তা করলে কী হবে।',
  'Fuel operators must move diesel, petrol and octane from depots to stations under shifting demand, route disruptions and strict reserve rules — and the decision tooling itself has to keep working when its data source times out, returns bad data or goes down.':
    'চাহিদার ওঠানামা, রাস্তার সমস্যা আর মজুতের কড়া নিয়মের মধ্যে ডিপো থেকে স্টেশনে ডিজেল, পেট্রল আর অকটেন পাঠাতে হয়। তথ্যের উৎস সাড়া না দিলে, ভুল তথ্য দিলে বা বন্ধ হয়ে গেলেও সিদ্ধান্তের টুলকে চলতে হয়।',
  'A FastAPI backend wraps the simulator with timeouts, jittered retries, a circuit breaker, validation and a last-known-good state store. Each tick a decision engine runs detect → forecast (LightGBM) → risk → LP / greedy optimisation → digital-twin projection, with an RL agent acting only as a candidate generator behind deterministic guardrails. Recommendations go through a confidence gate and human approve / modify / reject, are written with idempotency keys and pre-checks that block fuel-destroying shipments, and are verified against the twin afterwards. A LangGraph copilot and a RAG knowledge base explain decisions; Prometheus, Grafana and k6 cover observability and load testing.':
    'FastAPI ব্যাকএন্ড সিমুলেটরকে ঘিরে রাখে সময়সীমা, এলোমেলো বিরতির পুনঃচেষ্টা, সার্কিট ব্রেকার, যাচাই আর শেষ ভালো অবস্থার কপি দিয়ে। প্রতি ধাপে ইঞ্জিন চলে এভাবে: শনাক্ত → পূর্বাভাস (LightGBM) → ঝুঁকি → LP / greedy অপটিমাইজেশন → ডিজিটাল টুইনে পরিণতি দেখা। RL এজেন্ট শুধু প্রস্তাব দেয়, তার সামনে থাকে সুনির্দিষ্ট সুরক্ষা। প্রস্তাবগুলো আস্থার পরীক্ষা পেরিয়ে মানুষের কাছে যায়, যিনি অনুমোদন, বদল বা বাতিল করেন। পরে idempotency key আর আগাম পরীক্ষাসহ লেখা হয়, যাতে জ্বালানি নষ্ট হওয়ার মতো চালান আটকে যায়, এবং শেষে টুইনের সঙ্গে মিলিয়ে দেখা হয়। LangGraph সহকারী আর RAG তথ্যভান্ডার সিদ্ধান্ত ব্যাখ্যা করে; পর্যবেক্ষণ ও চাপ পরীক্ষায় আছে Prometheus, Grafana আর k6।',
  'Resilient simulator client: retries, circuit breaker, stale-data marking and validation with a last-good snapshot':
    'টেকসই সিমুলেটর ক্লায়েন্ট: পুনঃচেষ্টা, সার্কিট ব্রেকার, পুরোনো তথ্য চিহ্নিত করা আর শেষ ভালো অবস্থা দিয়ে যাচাই',
  'Decision engine: detect → forecast → risk → LP / greedy → digital-twin projection, plus a Policy Gauntlet comparing policies on every crisis scenario':
    'সিদ্ধান্ত ইঞ্জিন: শনাক্ত → পূর্বাভাস → ঝুঁকি → LP / greedy → ডিজিটাল টুইন, সঙ্গে প্রতিটি সংকটে নীতিগুলোর তুলনা (Policy Gauntlet)',
  'Safety-first RL: 58-dim Gymnasium environment, 25 discrete actions, reward that enforces the 10% depot reserve — never dispatches autonomously':
    'নিরাপত্তা আগে রেখে RL: ৫৮ মাত্রার Gymnasium পরিবেশ, ২৫টি কাজ, ডিপোতে ১০% মজুত রাখার পুরস্কার; নিজে থেকে কখনো জ্বালানি পাঠায় না',
  'Human-in-the-loop approvals with confidence gate, autonomy modes, idempotent writes and pre-checks that block shipments that would destroy fuel':
    'মানুষের অনুমোদন: আস্থার পরীক্ষা, স্বয়ংক্রিয়তার মাত্রা, idempotent লেখা আর জ্বালানি নষ্ট করবে এমন চালান আটকানোর পরীক্ষা',
  'LangGraph copilot with faithfulness checks and a RAG knowledge base of policies, specs and historical reports':
    'উত্তরের সত্যতা যাচাই করা LangGraph সহকারী, সঙ্গে নীতি, নিয়ম আর পুরোনো প্রতিবেদনের RAG তথ্যভান্ডার',
  'Chaos Lab, Prometheus alerts, Grafana dashboards, k6 load tests and a CI pipeline with smoke tests including a database outage':
    'Chaos Lab, Prometheus সতর্কতা, Grafana ড্যাশবোর্ড, k6 চাপ পরীক্ষা, আর ডেটাবেস বন্ধ থাকার পরীক্ষাসহ সিআই',
  'Snapshot cache shields the simulator: at 600 simulated operators the simulator stayed at 12–15% CPU':
    'স্ন্যাপশট ক্যাশ সিমুলেটরকে বাঁচায়: ৬০০ কৃত্রিম অপারেটরেও সিমুলেটরের সিপিইউ ছিল ১২–১৫%',
  'Fixed the submit path under load: approve → PENDING allocation went from p95 1.55 s to p95 483 ms':
    'চাপের মধ্যে জমা দেওয়ার পথ ঠিক করেছি: অনুমোদন → PENDING বরাদ্দের p95 সময় ১.৫৫ সেকেন্ড থেকে ৪৮৩ মিলিসেকেন্ডে নেমেছে',
  'Policy Gauntlet reports results honestly — including the crisis scenarios where the LP policy lost to a naive rule':
    'Policy Gauntlet সৎভাবে ফলাফল দেখায়, এমনকি যেসব সংকটে LP নীতি সাধারণ নিয়মের কাছে হেরেছে সেগুলোও',
  'Fail-closed operator-key auth on every write; mock-first UI that keeps the last snapshot and pauses approvals if the backend drops':
    'প্রতিটি লেখায় অপারেটর কী লাগে, না থাকলে বন্ধ; ব্যাকএন্ড পড়ে গেলে পর্দায় শেষ তথ্য থাকে আর অনুমোদন থেমে যায়',
  'Hackathon result': 'হ্যাকাথনের ফল',
  'Top 20 / 600': '৬০০-তে শীর্ষ ২০',
  'Read throughput @ 600 VUs': 'পড়ার গতি, ৬০০ ব্যবহারকারীতে',
  '594 req/s · 0% errors': 'সেকেন্ডে ৫৯৪ · ভুল ০%',
  'Operator errors @ 25% sim faults': 'অপারেটরের ভুল, সিমুলেটরে ২৫% ত্রুটিতে',
  '0 / 7,913 req': '৭,৯১৩ অনুরোধে ০',
  'Approve → submitted (p95)': 'অনুমোদন → জমা (p95)',
  '1.55 s → 483 ms': '১.৫৫ সেকেন্ড → ৪৮৩ মিলিসেকেন্ড',
  'Crisis scenarios in Gauntlet': 'Gauntlet-এ সংকটের দৃশ্য',
  'RL environment': 'RL পরিবেশ',
  '58-dim · 25 actions': '৫৮ মাত্রা · ২৫ কাজ',
  'AI treasury agent that can plan and pay — only inside limits the owner signed and a smart contract enforces':
    'পরিকল্পনা ও পেমেন্ট করতে পারা এআই কোষাধ্যক্ষ, তবে শুধু মালিকের সই করা আর স্মার্ট কন্ট্রাক্টে বাঁধা সীমার ভেতরে',
  'RELAY — “Finance on Autopilot” — is our team’s entry (with Samprity Haque) for the 2026 Shenzhen International FinTechathon, Topic F: Agent Wallet. It runs a crypto treasury the way a careful finance assistant would: you ask → the AI plans and drafts → code checks every number → you sign → the contract enforces → the receipt is verified. Everything ran on the Ethereum Sepolia testnet; the live site is now read-only evidence, and RELAY has never handled real money.':
    'RELAY, “Finance on Autopilot”, ২০২৬ শেনজেন আন্তর্জাতিক FinTechathon-এর বিষয় F: Agent Wallet-এ আমাদের দলের প্রজেক্ট (সঙ্গে ছিলেন Samprity Haque)। একজন সতর্ক হিসাবরক্ষকের মতোই এটি ক্রিপ্টো তহবিল চালায়: আপনি বলেন → এআই পরিকল্পনা ও খসড়া করে → কোড প্রতিটি সংখ্যা মেলায় → আপনি সই করেন → কন্ট্রাক্ট সীমা মানায় → রসিদ যাচাই হয়। সবকিছু চলেছে Ethereum Sepolia টেস্টনেটে; লাইভ সাইট এখন শুধু দেখার জন্য প্রমাণ, আর RELAY কখনো আসল টাকা সামলায়নি।',
  'Letting an AI agent move money is only useful if it can act on its own — and only safe if it cannot overspend, pay an unknown address, or be hijacked. Most “AI wallet” demos either just suggest transactions or hand the model a private key.':
    'এআই এজেন্টকে টাকা পাঠাতে দেওয়া তখনই কাজের, যখন সে নিজে কাজ করতে পারে; আর তখনই নিরাপদ, যখন সে বেশি খরচ করতে, অচেনা ঠিকানায় পাঠাতে বা ছিনতাই হতে পারে না। বেশির ভাগ “এআই ওয়ালেট” ডেমো হয় শুধু লেনদেনের পরামর্শ দেয়, নয়তো মডেলের হাতে প্রাইভেট কী তুলে দেয়।',
  'The model gets capabilities, not financial authority. An Express backend exposes 17 strict, typed tools (treasury overview, plan, propose transfer, schedule payment, explain, pause…) to an OpenAI-compatible or Anthropic model. A deterministic risk and policy engine runs 14 named checks on block-pinned chain reads; a proposal state machine, scheduler, executor and reorg-aware indexer handle the rest, with a SHA-256 hash-chained audit log in PostgreSQL. The owner signs single transfers with EIP-712 or bounded grants (fixed amount, run count, expiry), and AgentWallet.sol v2 re-verifies signatures, deadlines, grant counters, the recipient allowlist, per-transaction and daily caps, single-use IDs and the pause switch on-chain.':
    'মডেল পায় সক্ষমতা, আর্থিক ক্ষমতা নয়। Express ব্যাকএন্ড OpenAI-ধাঁচের বা Anthropic মডেলকে ১৭টি নির্দিষ্ট টুল দেয় (তহবিলের সারাংশ, পরিকল্পনা, লেনদেনের প্রস্তাব, পেমেন্টের সময়সূচি, ব্যাখ্যা, থামানো…)। সুনির্দিষ্ট ঝুঁকি ও নীতি ইঞ্জিন নির্দিষ্ট ব্লকের তথ্যে ১৪টি পরীক্ষা চালায়; বাকিটা সামলায় প্রস্তাবের স্টেট মেশিন, শিডিউলার, এক্সিকিউটর আর রিঅর্গ-সচেতন ইনডেক্সার, সঙ্গে PostgreSQL-এ SHA-256 হ্যাশে গাঁথা অডিট লগ। মালিক EIP-712 দিয়ে একেকটি লেনদেনে, অথবা সীমিত অনুমতিতে (নির্দিষ্ট পরিমাণ, সংখ্যা ও মেয়াদ) সই করেন। AgentWallet.sol v2 চেইনেই আবার যাচাই করে সই, সময়সীমা, অনুমতির হিসাব, অনুমোদিত প্রাপক, প্রতি লেনদেন ও দিনের সীমা, একবার ব্যবহারের আইডি আর থামানোর সুইচ।',
  'AI drafts, code decides: amounts, priorities and allow/deny come from deterministic logic, never from model output':
    'এআই খসড়া করে, সিদ্ধান্ত নেয় কোড: পরিমাণ, অগ্রাধিকার আর অনুমতি আসে সুনির্দিষ্ট নিয়ম থেকে, মডেলের উত্তর থেকে নয়',
  '14 named risk checks (e.g. PER_TX_LIMIT, BALANCE_AND_RESERVE) explained back to the user when a payment is blocked':
    '১৪টি ঝুঁকি পরীক্ষা (যেমন PER_TX_LIMIT, BALANCE_AND_RESERVE), পেমেন্ট আটকালে কারণও জানায়',
  'Owner approval via EIP-712 signatures or bounded grants; autonomous runs only inside a signed grant':
    'EIP-712 সই বা সীমিত অনুমতিতে মালিকের অনুমোদন; নিজে থেকে চলে শুধু সই করা অনুমতির ভেতরে',
  'Smart contract refuses replay, forged or non-owner signatures, exhausted grants, outsiders and unsigned transfers':
    'স্মার্ট কন্ট্রাক্ট ফিরিয়ে দেয় একই লেনদেন দুবার, জাল বা অন্যের সই, শেষ হওয়া অনুমতি, অচেনা প্রাপক আর সই ছাড়া লেনদেন',
  'Real Sepolia evidence: a 12-transaction run verified by 26/26 public checks, including 6 refused attack attempts':
    'Sepolia-তে আসল প্রমাণ: ১২টি লেনদেন, ২৬টির মধ্যে ২৬টি উন্মুক্ত পরীক্ষায় পাস, যার মধ্যে ৬টি আক্রমণের চেষ্টা ফিরিয়ে দেওয়া',
  'Honest limits documented: reserve and quotas are backend-only, no external audit, testnet only':
    'সীমাবদ্ধতা সৎভাবে লেখা: মজুত আর কোটা শুধু ব্যাকএন্ডে, বাইরের অডিট হয়নি, শুধু টেস্টনেট',
  'Agent tools': 'এজেন্টের টুল',
  '17 typed tools': '১৭টি নির্দিষ্ট টুল',
  'Security checks (public)': 'নিরাপত্তা পরীক্ষা (উন্মুক্ত)',
  '26 / 26 passed': '২৬-এর মধ্যে ২৬ পাস',
  'Test suites': 'টেস্ট',
  '390 tests passed': '৩৯০টি টেস্ট পাস',
  'Harmonizing NASA MODIS & VIIRS fire hotspots into one wildfire intelligence platform':
    'NASA MODIS ও VIIRS-এর আগুনের তথ্য মিলিয়ে একটি দাবানল পর্যবেক্ষণ প্ল্যাটফর্ম',
  'EarthPulse was our project for the NASA Space Apps Challenge 2026, challenge “Harmonization of MODIS and VIIRS Hot Spots”, and reached the finals. The core deliverable is a harmonized burning-activity calendar; on top of it sit ML, reinforcement-learning and agentic-AI layers, all shown on a camera-driven 3D globe with an Overview, a Fire Intel dashboard and Earth Impact, Architecture and RL pages in English and Bangla.':
    'EarthPulse ছিল NASA Space Apps Challenge 2026-এ আমাদের প্রজেক্ট, বিষয় “Harmonization of MODIS and VIIRS Hot Spots”, আর ফাইনালে উঠেছিল। মূল কাজ হলো দুই সেন্সরের তথ্য মিলিয়ে আগুনের ক্যালেন্ডার। তার ওপর আছে এমএল, রিইনফোর্সমেন্ট লার্নিং আর এজেন্টিক এআই, সব দেখানো হয় ক্যামেরা দিয়ে চালানো থ্রিডি পৃথিবীতে; সঙ্গে Overview, Fire Intel ড্যাশবোর্ড, Earth Impact, Architecture আর RL পাতা, ইংরেজি ও বাংলায়।',
  'MODIS and VIIRS see the same fires at different resolutions, times and footprints, so their hotspot feeds disagree and double-count. Hundreds of thousands of raw points also overwhelm a browser globe.':
    'MODIS আর VIIRS একই আগুন দেখে আলাদা রেজল্যুশন, সময় আর এলাকায়। তাই তাদের তথ্য মেলে না, একই আগুন দুবার গোনা হয়। আবার লাখ লাখ কাঁচা বিন্দু ব্রাউজারের পৃথিবীকে অচল করে দেয়।',
  'A footprint-aware matcher links every VIIRS pixel to the MODIS pixel whose footprint contains it (distance and ±120-minute time window), never dropping an observation, and fits an FRP calibration on matched pairs. The FastAPI backend re-downloads the FIRMS 24-hour and 7-day feeds on a schedule, builds daily, monthly and hour-of-day calendars, and serves viewport-bounded queries with altitude-driven level-of-detail clustering to CesiumJS. A Random Forest classifies hotspots, a GRU forecasts next-24-hour activity per H3 region, an Isolation Forest flags unusual cell-days, DQN/PPO agents plan fire-team response in a Gymnasium environment, and a LangGraph supervisor with satellite, prediction, RL and research agents writes evidence-based reports.':
    'এলাকা বুঝে মেলানোর পদ্ধতি প্রতিটি VIIRS পিক্সেলকে সেই MODIS পিক্সেলের সঙ্গে জোড়ে যার এলাকার ভেতরে সেটি পড়ে (দূরত্ব আর ±১২০ মিনিটের মধ্যে), কোনো তথ্য বাদ দেয় না, আর মেলা জোড়া থেকে FRP মিলিয়ে নেয়। FastAPI ব্যাকএন্ড নিয়মিত FIRMS-এর ২৪ ঘণ্টা ও ৭ দিনের তথ্য নামায়, দিন, মাস আর ঘণ্টাভিত্তিক ক্যালেন্ডার বানায়, আর উচ্চতা অনুযায়ী গুচ্ছ করে শুধু দেখা যাওয়া এলাকার তথ্য CesiumJS-কে দেয়। Random Forest আগুনের ধরন চেনে, GRU প্রতি H3 অঞ্চলের পরের ২৪ ঘণ্টার পূর্বাভাস দেয়, Isolation Forest অস্বাভাবিক দিন ধরে, DQN/PPO এজেন্ট Gymnasium পরিবেশে অগ্নিনির্বাপক দলের পরিকল্পনা করে, আর LangGraph তত্ত্বাবধায়ক স্যাটেলাইট, পূর্বাভাস, RL ও গবেষণা এজেন্ট নিয়ে প্রমাণসহ প্রতিবেদন লেখে।',
  'Footprint-aware MODIS ↔ VIIRS matcher: precision 0.996, recall 0.998 on a controlled benchmark':
    'এলাকা বুঝে MODIS ↔ VIIRS মেলানো: নিয়ন্ত্রিত পরীক্ষায় precision 0.996, recall 0.998',
  'Live 24 h harmonization: 122,522 detections → 64,762 fire events (measured 25 Nov – 2 Dec 2026)':
    '২৪ ঘণ্টার লাইভ তথ্য মেলানো: ১২২,৫২২ শনাক্তকরণ → ৬৪,৭৬২ আগুনের ঘটনা (মাপা হয়েছে ২৫ নভেম্বর – ২ ডিসেম্বর ২০২৬)',
  'Random Forest hotspot classifier (vegetation-fire F1 0.95) and GRU 24 h forecaster that beats persistence':
    'আগুনের ধরন চেনার Random Forest (উদ্ভিদের আগুনে F1 0.95) আর ২৪ ঘণ্টার GRU পূর্বাভাস, যা সাধারণ অনুমানের চেয়ে ভালো',
  'RL fire-response planning: PPO / DQN match the strongest heuristic and beat FIFO and random by ~35%':
    'RL দিয়ে অগ্নিনির্বাপণ পরিকল্পনা: PPO / DQN সেরা নিয়মের সমান, FIFO আর এলোমেলো পদ্ধতির চেয়ে প্রায় ৩৫% ভালো',
  'LangGraph multi-agent copilot that also works without an LLM key (evidence-only reports)':
    'একাধিক এজেন্টের LangGraph সহকারী, যা LLM কী ছাড়াও চলে (শুধু প্রমাণভিত্তিক প্রতিবেদন)',
  'Camera-driven 3D globe with LOD clustering, 2D GIS view and MediaPipe hand-gesture navigation':
    'ক্যামেরা দিয়ে চালানো থ্রিডি পৃথিবী, দূরত্ব অনুযায়ী গুচ্ছ, দ্বিমাত্রিক মানচিত্র আর MediaPipe দিয়ে হাতের ইশারায় চলা',
  'Finalist': 'ফাইনালিস্ট',
  'Matcher F1 (benchmark)': 'মেলানোর F1 (পরীক্ষায়)',
  'Detections harmonized (24 h)': 'মেলানো শনাক্তকরণ (২৪ ঘণ্টা)',
  'Test next season before you plant it — crop-rotation planner for Bangladeshi farmers':
    'রোপণের আগেই পরের মৌসুম যাচাই করুন: বাংলাদেশের কৃষকের জন্য ফসল-চক্র পরিকল্পক',
  'AgroOrbit is Team Last Call’s entry for Aethermind 2026, hosted by BRAC University. I led the team (with Prottoy Saha Dip, S.M. Sao Mio Rashid Sakin and Md. Thouhidul Islam). It is a frontend prototype: rotation scores, stress drops and plots are sample values, while climate figures are real NASA POWER data for Sunamganj (25.07 N, 91.40 E, 1995–2024).':
    'AgroOrbit হলো ব্র্যাক বিশ্ববিদ্যালয়ের আয়োজনে Aethermind 2026-এ টিম লাস্ট কলের প্রজেক্ট। দলটির নেতৃত্ব দিয়েছি আমি (সঙ্গে ছিলেন Prottoy Saha Dip, S.M. Sao Mio Rashid Sakin ও Md. Thouhidul Islam)। এটি একটি ফ্রন্টএন্ড প্রোটোটাইপ: চক্রের নম্বর, চাপের ক্ষতি আর জমির তথ্য নমুনা; তবে জলবায়ুর তথ্য সুনামগঞ্জের আসল NASA POWER তথ্য (২৫.০৭ উ, ৯১.৪০ পূ, ১৯৯৫–২০২৪)।',
  'Farmers in flood- and drought-prone districts choose next season’s crops on habit, without a simple way to compare rotations or see which plan still holds up if the rain changes.':
    'বন্যা ও খরাপ্রবণ জেলার কৃষকেরা অভ্যাসবশে পরের মৌসুমের ফসল ঠিক করেন। ফসল-চক্র তুলনা করার বা বৃষ্টি বদলালে কোন পরিকল্পনা টিকবে তা দেখার সহজ উপায় নেই।',
  'A React 19 + TypeScript single-page app with eight screens — Overview, Field, Climate, Planner, Compare, Stress test, Crop health and Ask AgroOrbit. Rotations are scored on five factors (climate, water, soil, crop fit, income) that the farmer can re-weight; a season planner places crops on a half-month calendar; the stress test shows the yield loss of each rotation under 10–40% rainfall drops and an “Adaptation Margin”; an illustrated field swipe compares the current crop with the alternative. Everything is bilingual with light and dark themes.':
    'React 19 + TypeScript-এর এক পাতার অ্যাপ, আটটি পর্দা: Overview, Field, Climate, Planner, Compare, Stress test, Crop health আর Ask AgroOrbit। ফসল-চক্র নম্বর পায় পাঁচটি বিষয়ে (জলবায়ু, পানি, মাটি, ফসলের উপযোগিতা, আয়), কৃষক নিজে গুরুত্ব বদলাতে পারেন। পরিকল্পক পনেরো দিনের ক্যালেন্ডারে ফসল বসায়; চাপ পরীক্ষা দেখায় বৃষ্টি ১০–৪০% কমলে প্রতিটি চক্রের ফলন কত কমে, আর তার “Adaptation Margin”; ছবির মাঠে টেনে এখনকার আর বিকল্প ফসল মিলিয়ে দেখা যায়। সবকিছু দুই ভাষায়, লাইট ও ডার্ক থিমে।',
  'Compare rotations on 5 weighted factors and see which one wins for your priorities':
    '৫টি বিষয়ে গুরুত্ব দিয়ে ফসল-চক্র তুলনা, আপনার অগ্রাধিকারে কোনটি জেতে দেখুন',
  'Rainfall stress test (−10% to −40%) with an Adaptation Margin for each plan':
    'বৃষ্টি কমার পরীক্ষা (−১০% থেকে −৪০%), প্রতিটি পরিকল্পনার Adaptation Margin-সহ',
  'Real NASA POWER climate history (1995–2024) for the sample district':
    'নমুনা জেলার আসল NASA POWER জলবায়ুর ইতিহাস (১৯৯৫–২০২৪)',
  'Season planner on a half-month crop calendar (Aman, Boro, Aus, mustard, mungbean, wheat)':
    'পনেরো দিনের ফসল-ক্যালেন্ডারে মৌসুম পরিকল্পনা (আমন, বোরো, আউশ, সরিষা, মুগডাল, গম)',
  'Illustrated before/after field swipe, crop-health mock-up and scripted “Ask AgroOrbit” answers':
    'আগে-পরের ছবির মাঠ, ফসলের স্বাস্থ্যের নমুনা পর্দা আর আগে থেকে লেখা “Ask AgroOrbit” উত্তর',
  'Full Bangla / English switch with light and dark themes':
    'পুরো অ্যাপ বাংলা / ইংরেজিতে, লাইট ও ডার্ক থিমসহ',
  'Event': 'আয়োজন',
  'Aethermind 2026 · BRAC University': 'Aethermind 2026 · ব্র্যাক বিশ্ববিদ্যালয়',
  'My role': 'আমার ভূমিকা',
  'Team lead': 'দলনেতা',
  'Screens': 'পর্দা',
  '8 · Bangla / English': '৮টি · বাংলা / ইংরেজি',
  'Plain-English operator directives translated into provably optimal microgrid schedules':
    'সাধারণ ইংরেজি নির্দেশ থেকে প্রমাণিতভাবে সেরা মাইক্রোগ্রিড সময়সূচি',
  'Campus energy operators communicate in colloquial instructions ("hold 40% battery for evening exams", "feeder derated 5-8 PM"). Direct prompting of LLMs to generate dispatch schedules produces numerical hallucinations and battery damage.':
    'ক্যাম্পাসের বিদ্যুৎ অপারেটররা মুখের ভাষায় নির্দেশ দেন ("hold 40% battery for evening exams", "feeder derated 5-8 PM")। LLM-কে সরাসরি সময়সূচি বানাতে দিলে সে মনগড়া সংখ্যা দেয়, ব্যাটারিরও ক্ষতি হয়।',
  'Bridging human linguistic nuance and strict physical electrical constraints without allowing probabilistic models to touch the actual kilowatt dispatch numbers.':
    'মানুষের ভাষার সূক্ষ্মতা আর বিদ্যুতের কড়া ভৌত শর্তকে মেলানো, অথচ সম্ভাবনাভিত্তিক মডেলকে কিলোওয়াটের আসল সংখ্যা ছুঁতে না দেওয়া।',
  'Decoupled semantic extraction from numerical optimization: LLMs (OpenAI/Groq) parse directives into structured JSON overrides. A deterministic guardrail pipeline validates physical sanity and passes the boundaries to a SciPy HiGHS linear programming solver that mathematically guarantees minimum cost under campus constraints.':
    'অর্থ বোঝা আর সংখ্যার অপটিমাইজেশন আলাদা করেছি: LLM (OpenAI/Groq) নির্দেশকে গোছানো JSON-এ আনে। সুনির্দিষ্ট সুরক্ষা ধাপ ভৌতভাবে সম্ভব কি না যাচাই করে সীমাগুলো SciPy HiGHS লিনিয়ার প্রোগ্রামিং সলভারে পাঠায়, যা ক্যাম্পাসের শর্ত মেনে সর্বনিম্ন খরচের গাণিতিক নিশ্চয়তা দেয়।',
  'Zero-hallucination architecture: LLM parses linguistics, HiGHS solver computes megawatts':
    'মনগড়া সংখ্যার সুযোগ নেই: ভাষা বোঝে LLM, মেগাওয়াট হিসাব করে HiGHS সলভার',
  'Deterministic validation guardrails preventing battery overcharge or feeder overload':
    'ব্যাটারির অতিরিক্ত চার্জ বা ফিডারের অতিরিক্ত চাপ ঠেকানোর সুনির্দিষ্ট যাচাই',
  'Interactive React 19 operator console with Recharts 24-hour load telemetry':
    'React 19-এর অপারেটর কনসোল, Recharts-এ ২৪ ঘণ্টার লোড',
  'FastAPI asynchronous REST backend with automated cron keep-alive pinging (0.13s response)':
    'FastAPI-এর অ্যাসিঙ্ক্রোনাস REST ব্যাকএন্ড, সার্ভার জাগিয়ে রাখার স্বয়ংক্রিয় পিং-সহ (০.১৩ সেকেন্ডে সাড়া)',
  'Extensive pytest verification fixture based on official BUP CSE Fest test cases':
    'BUP CSE Fest-এর অফিসিয়াল টেস্ট কেস থেকে বানানো বিস্তৃত pytest যাচাই',
  'Evaluation Speed': 'মূল্যায়নের গতি',
  'Optimization Engine': 'অপটিমাইজেশন ইঞ্জিন',
  'Operational Safety': 'পরিচালনার নিরাপত্তা',
  '100% Guaranteed': '১০০% নিশ্চিত',
  'Academic intelligence & multi-LLM jury exam moderation platform for university faculty':
    'বিশ্ববিদ্যালয়ের শিক্ষকদের জন্য প্রশ্নপত্র যাচাইয়ের প্ল্যাটফর্ম, একাধিক LLM-এর জুরিসহ',
  'University faculty invest significant manual hours auditing exam papers to ensure questions align proportionally with the syllabus, avoid excessive recall questions, and do not repeat previous years\' papers.':
    'প্রশ্ন সিলেবাসের সঙ্গে মেলে কি না, মুখস্থনির্ভর প্রশ্ন বেশি কি না, আগের বছরের প্রশ্ন ফিরে এসেছে কি না, এসব হাতে মেলাতে শিক্ষকদের অনেক ঘণ্টা চলে যায়।',
  'Manual syllabus auditing is slow, inconsistent across departments, and prone to oversight. Single-LLM grading scripts are biased and lack transparent disagreement signaling.':
    'হাতে সিলেবাস মেলানো ধীর, বিভাগভেদে আলাদা, আর ভুলের ঝুঁকি থাকে। একটিমাত্র LLM দিয়ে নম্বর দিলে পক্ষপাত থাকে, মতভেদও বোঝা যায় না।',
  'Built a full-stack platform with clean architecture. Features a local on-device Ollama subsystem for privacy-preserving PDF RAG, paired with a 4-model Multi-LLM Jury (Qwen2.5, Phi3.5, Mistral, LLoRA) that cross-grades student answers against reference rubrics and flags discrepancies for human review.':
    'পরিচ্ছন্ন আর্কিটেকচারে ফুল-স্ট্যাক প্ল্যাটফর্ম বানিয়েছি। নিজের মেশিনের Ollama দিয়ে গোপনীয়তা রেখে পিডিএফ RAG, সঙ্গে ৪ মডেলের জুরি (Qwen2.5, Phi3.5, Mistral, LLoRA), যা রুব্রিক ধরে শিক্ষার্থীর উত্তরে নম্বর দেয় আর গরমিল হলে মানুষের কাছে পাঠায়।',
  'Local Ollama AI system providing zero-cloud PDF RAG, vision QA, and question generation':
    'নিজের মেশিনের Ollama: ক্লাউড ছাড়া পিডিএফ RAG, ছবি থেকে প্রশ্নোত্তর আর প্রশ্ন তৈরি',
  'Multi-LLM Jury evaluator scoring student answers with automated discrepancy detection':
    'একাধিক LLM-এর জুরি উত্তরে নম্বর দেয়, গরমিল নিজে থেকেই ধরে',
  'Bloom\'s taxonomy distribution & syllabus coverage analyzer with Chart.js analytics':
    'Bloom\'s taxonomy-র বণ্টন আর সিলেবাস কতটা এসেছে তার বিশ্লেষণ, Chart.js-এর চার্টে',
  'Student answer script batch evaluation with custom BeSTRaP and OS dataset seeding':
    'একসঙ্গে অনেক উত্তরপত্রের মূল্যায়ন, BeSTRaP ও OS ডেটাসেট দিয়ে',
  'Docker containerized deployment with Prisma ORM and MySQL 8.0':
    'Docker-এ ডিপ্লয়, Prisma ORM ও MySQL 8.0-সহ',
  '33 (Lead AI Author)': '৩৩ (এআই অংশের প্রধান লেখক)',
  'Models in Jury': 'জুরির মডেল',
  '4 Distinct LLMs': '৪টি আলাদা LLM',
  'Privacy Mode': 'গোপনীয়তা',
  '100% Local RAG': '১০০% লোকাল RAG',
  'High-concurrency digital fair & event management platform with row-level database locking':
    'একসঙ্গে বহু মানুষের চাপ সামলানো ডিজিটাল মেলা ও ইভেন্ট ব্যবস্থাপনা, ডেটাবেসের সারি-লকসহ',
  'Traditional festival booth booking relies on manual paperwork or uncoordinated spreadsheets. When prime stalls open for booking simultaneously, race conditions trigger catastrophic double-bookings and revenue disputes.':
    'মেলার স্টল বুকিং চলে কাগজে বা এলোমেলো স্প্রেডশিটে। ভালো স্টলের বুকিং একসঙ্গে খুললে একই স্টল দুজনের নামে চলে যায়, টাকা নিয়ে বিরোধ বাধে।',
  'Ensuring atomic stall reservation and ticket inventory decrement under heavy millisecond concurrent traffic without database deadlocks or data corruption.':
    'মিলিসেকেন্ডের ব্যবধানে আসা ভারী চাপেও স্টল সংরক্ষণ আর টিকিটের হিসাব এক ধাপে নির্ভুল রাখা, ডেডলক বা তথ্য নষ্ট না করে।',
  'Implemented a dual-ORM architecture pairing Dapper for high-speed stored procedures and analytical views with Entity Framework Core for entity mapping. Enforced atomic commercial booth reservations via SQL Server row-level update locks (UPDLOCK, ROWLOCK) and capacity triggers.':
    'দুটি ORM একসঙ্গে ব্যবহার করেছি: দ্রুত স্টোরড প্রসিডিউর ও বিশ্লেষণে Dapper, আর এনটিটি ম্যাপিংয়ে Entity Framework Core। SQL Server-এর সারি-লক (UPDLOCK, ROWLOCK) আর ধারণক্ষমতার ট্রিগার দিয়ে প্রতিটি স্টল একবারই বুক হয়।',
  'Pessimistic database locking (UPDLOCK, ROWLOCK) guaranteeing zero double-bookings':
    'ডেটাবেসের আগাম লক (UPDLOCK, ROWLOCK), একই স্টল দুবার বুক হয় না',
  'Dual-ORM hybrid: Dapper micro-ORM for stored procedures, EF Core for domain models':
    'দুই ORM মিলিয়ে: স্টোরড প্রসিডিউরে Dapper, ডোমেইন মডেলে EF Core',
  'Four discrete role personas (Admin, Vendor, Staff, Visitor) with cryptographic anti-forgery':
    'চারটি আলাদা ভূমিকা (অ্যাডমিন, বিক্রেতা, কর্মী, দর্শনার্থী), জাল অনুরোধ ঠেকানোর টোকেনসহ',
  'Containerized multi-stage Docker build with automated xUnit regression CI/CD':
    'কয়েক ধাপের Docker বিল্ড, স্বয়ংক্রিয় xUnit টেস্টসহ সিআই/সিডি',
  'Production hosting on MonsterASP.NET with SQL Server 2022 database cluster':
    'MonsterASP.NET-এ চালু, SQL Server 2022 ডেটাবেসসহ',
  'Locking Strategy': 'লকের কৌশল',
  'Double Bookings': 'দুবার বুকিং',
  '0 (Mathematically Safe)': '০ (গাণিতিকভাবে নিরাপদ)',
  'Automated Tests': 'স্বয়ংক্রিয় টেস্ট',
  'xUnit CI Verified': 'xUnit সিআইতে যাচাই করা',
  'Smart fridge companion — detect, track and cook before it spoils':
    'ফ্রিজের বুদ্ধিমান সঙ্গী: নষ্ট হওয়ার আগেই চিনুন, হিসাব রাখুন, রান্না করুন',
  'A team project (Easteak Ahmed, Saleh Mahmud Sami, Fairuz Anadi and me) that closes the whole loop: detect → track → warn → cook → measure waste saved. My part was the vision sidecar: integrating our fine-tuned YOLOv8n checkpoint (best.pt), mapping its predictions to the app’s ingredient catalogue, and adding Adminer to the dev stack. The public site is an online preview — fully clickable, with the detector replaced by a recording.':
    'দলীয় প্রজেক্ট (Easteak Ahmed, Saleh Mahmud Sami, Fairuz Anadi ও আমি), যা পুরো চক্রটা সামলায়: চেনা → হিসাব → সতর্কতা → রান্না → কত অপচয় বাঁচল। আমার অংশ ছিল ভিশন সার্ভিস: আমাদের ফাইন-টিউন করা YOLOv8n (best.pt) বসানো, তার উত্তরকে অ্যাপের উপকরণের তালিকার সঙ্গে মেলানো, আর ডেভ স্ট্যাকে Adminer যোগ করা। অনলাইনের সাইটটি প্রিভিউ: সব ক্লিক করা যায়, তবে শনাক্তকরণের জায়গায় রেকর্ড করা ফল দেখায়।',
  'People stand in front of the fridge unsure what to cook, while food quietly expires at the back. Expiry-tracker apps make you type every item and date, so they are abandoned within a week — the camera should do the logging.':
    'ফ্রিজের সামনে দাঁড়িয়ে মানুষ ভাবে কী রাঁধবে, আর পেছনে খাবার চুপচাপ নষ্ট হয়। মেয়াদের হিসাব রাখার অ্যাপে প্রতিটি জিনিস আর তারিখ হাতে লিখতে হয়, তাই এক সপ্তাহেই সবাই ছেড়ে দেয়। হিসাবটা রাখা উচিত ক্যামেরার।',
  'A React 19 + Tailwind 4 front end talks to a Laravel 10 API, which proxies images to a stateless FastAPI vision sidecar ("image in, boxes out"). The sidecar loads a fine-tuned 30-class YOLOv8n model first and falls back to open-vocabulary YOLO-World and then COCO weights, normalising raw labels to canonical ingredients through a vocabulary map. Laravel assigns shelf life from a food-science table, computes tiered freshness, and ranks recipes with transparent arithmetic (0.6 × match + 0.4 × urgency + a local-cuisine bonus).':
    'React 19 + Tailwind 4-এর ফ্রন্টএন্ড কথা বলে Laravel 10 API-এর সঙ্গে, যা ছবি পাঠায় একটি FastAPI ভিশন সার্ভিসে ("ছবি ঢোকে, বাক্স বের হয়")। সার্ভিসটি আগে ফাইন-টিউন করা ৩০ শ্রেণির YOLOv8n চালায়, না পারলে YOLO-World, তারপর COCO; আর শব্দের তালিকা দিয়ে কাঁচা নামকে সঠিক উপকরণে বদলায়। Laravel খাদ্যবিজ্ঞানের তালিকা থেকে মেয়াদ বসায়, ধাপে ধাপে তাজা থাকার হিসাব করে, আর খোলা অঙ্কে রেসিপি সাজায় (০.৬ × মিল + ০.৪ × তাড়া + দেশি রান্নার বোনাস)।',
  'Fine-tuned YOLOv8n (30 food classes, ~6 MB) with automatic fallback: fine-tuned → YOLO-World → COCO':
    'ফাইন-টিউন করা YOLOv8n (৩০ ধরনের খাবার, ~৬ এমবি), না পারলে নিজে থেকেই: ফাইন-টিউন → YOLO-World → COCO',
  'Vocabulary map that turns raw detector labels into the exact ingredient rows in the database':
    'শব্দের তালিকা, যা শনাক্তকরণের কাঁচা নামকে ডেটাবেসের ঠিক উপকরণে বদলায়',
  'Auto shelf-life and tiered freshness (Fresh · Use soon · Use today) with countdown bars':
    'মেয়াদ আর তাজা থাকার ধাপ নিজে থেকেই (তাজা · শিগগির খান · আজই খান), সময় গোনা বারসহ',
  'Recipe ranking by match and urgency, with Bangladeshi dishes weighted up and Bengali names beside English':
    'মিল আর তাড়া ধরে রেসিপি সাজানো, দেশি রান্না আগে, ইংরেজির পাশে বাংলা নাম',
  'Runs fully offline on a laptop CPU; installable as a PWA on phones over local Wi-Fi':
    'ইন্টারনেট ছাড়াই ল্যাপটপের সিপিইউতে চলে; একই ওয়াই-ফাইয়ে ফোনে PWA হিসেবে বসানো যায়',
  'Fast-forward-a-day simulation, voice assistant and a food-waste-saved counter':
    'এক দিন এগিয়ে দেখার সিমুলেশন, কণ্ঠ সহকারী আর কত খাবার বাঁচল তার হিসাব',
  'Detector': 'শনাক্তকারী',
  'YOLOv8n · 30 classes': 'YOLOv8n · ৩০ শ্রেণি',
  'Inference (CPU)': 'সময় (সিপিইউ)',
  '~313 ms / photo': 'ছবিপ্রতি ~৩১৩ মিলিসেকেন্ড',
  'Cloud needed': 'ক্লাউড লাগে?',
  'None — fully local': 'না, পুরোটাই লোকাল',
  'Bilingual online electronics store for Bangladesh with a real order pipeline':
    'বাংলাদেশের জন্য দ্বিভাষিক অনলাইন ইলেকট্রনিকস দোকান, সত্যিকারের অর্ডার ব্যবস্থাসহ',
  'ElectroMart started as a team project with Feroz Alam and Nazmus Jahan Roxy and was rebuilt into a complete store: catalogue, cart and wishlist, checkout, accounts, order history and public order tracking, with every page available in Bangla and English.':
    'Feroz Alam ও Nazmus Jahan Roxy-র সঙ্গে দলীয় প্রজেক্ট হিসেবে ElectroMart-এর শুরু, পরে পূর্ণাঙ্গ দোকান হিসেবে নতুন করে বানানো: পণ্যতালিকা, কার্ট ও পছন্দের তালিকা, চেকআউট, অ্যাকাউন্ট, অর্ডারের ইতিহাস আর সবার জন্য অর্ডার ট্র্যাকিং। প্রতিটি পাতা বাংলা ও ইংরেজিতে।',
  'A student storefront usually trusts the browser — prices, stock and order state live on the client, so they can be tampered with and nothing survives a refresh or a second device.':
    'শিক্ষার্থীদের বানানো দোকান সাধারণত ব্রাউজারকে বিশ্বাস করে: দাম, মজুত আর অর্ডার থাকে ব্যবহারকারীর দিকে। তাই সেগুলো বদলে ফেলা যায়, আর পাতা রিফ্রেশ করলে বা অন্য ডিভাইসে গেলে কিছুই থাকে না।',
  'A React 19 single-page app (19 routes) talks to an Express REST API backed by PostgreSQL. The API owns the truth: it re-checks prices and stock when an order is placed, restores stock when an order is cancelled, hashes passwords with bcrypt and issues JWTs for sessions. Customers can track an order by code without exposing personal details, and an admin key moves orders through Processing → Confirmed → Shipped → Out for delivery → Delivered. The product catalogue lives in a JSON file that is synced into the database on every start, and a Render blueprint provisions the database, API and static site together.':
    'React 19-এর এক পাতার অ্যাপ (১৯টি রুট) কথা বলে PostgreSQL-নির্ভর Express REST API-এর সঙ্গে। আসল সত্য থাকে API-তে: অর্ডারের সময় দাম ও মজুত আবার মেলায়, অর্ডার বাতিল হলে মজুত ফেরায়, পাসওয়ার্ড bcrypt দিয়ে হ্যাশ করে আর সেশনে JWT দেয়। ক্রেতা ব্যক্তিগত তথ্য না দেখিয়েই কোড দিয়ে অর্ডার ট্র্যাক করতে পারেন; অ্যাডমিন কী দিয়ে অর্ডার এগোয় Processing → Confirmed → Shipped → Out for delivery → Delivered। পণ্যতালিকা থাকে একটি JSON ফাইলে, যা প্রতিবার চালুর সময় ডেটাবেসে মেলানো হয়, আর Render blueprint ডেটাবেস, API ও সাইট একসঙ্গে তৈরি করে।',
  'Bangla / English language switch across the whole storefront':
    'পুরো দোকানে বাংলা / ইংরেজি বদলানোর ব্যবস্থা',
  'Redesigned storefront with light and dark themes, a glass header and a rotating product showcase':
    'নতুন নকশার দোকান: লাইট ও ডার্ক থিম, কাচের মতো হেডার আর ঘুরতে থাকা পণ্যের প্রদর্শনী',
  'Server-side price and stock validation on checkout; stock restored on cancellation':
    'চেকআউটে দাম ও মজুত সার্ভারে যাচাই; বাতিল হলে মজুত ফেরত',
  'JWT + bcrypt accounts with profile, password change and order history':
    'JWT + bcrypt অ্যাকাউন্ট: প্রোফাইল, পাসওয়ার্ড বদল আর অর্ডারের ইতিহাস',
  'Public order tracking by code without personal details; admin-key status updates':
    'ব্যক্তিগত তথ্য ছাড়াই কোড দিয়ে অর্ডার ট্র্যাকিং; অ্যাডমিন কী দিয়ে অবস্থা বদল',
  'Delivery charges by zone (inside / outside Dhaka) with free delivery over ৳5,000':
    'এলাকা অনুযায়ী ডেলিভারি চার্জ (ঢাকার ভেতরে / বাইরে), ৳৫,০০০-এর বেশি হলে ফ্রি',
  'One-click Render blueprint: PostgreSQL + API + static frontend':
    'এক ক্লিকে Render blueprint: PostgreSQL + API + ফ্রন্টএন্ড',
  'Catalogue': 'পণ্যতালিকা',
  '8 categories · 24 products': '৮টি বিভাগ · ২৪টি পণ্য',
  'Bangla · English': 'বাংলা · ইংরেজি',
  'Deployment': 'ডিপ্লয়',
};
