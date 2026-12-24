import { Deployment } from '../types';
import { tr } from '../i18n';

export const deployments: Deployment[] = [
  {
    id: 'goli-transit',
    title: 'Goli Transit Engine',
    description: 'Multi-modal transit pathfinder with dynamic congestion recalculation and 3D corridor visualizer for Dhaka.',
    url: 'https://frontend-nine-ashen-17.vercel.app',
    githubUrl: 'https://github.com/Turjo101365/Goli-Transit',
    platform: 'Vercel (Edge)',
    status: tr('Operational'),
    latency: '42ms',
    accent: 'crimson'
  },
  {
    id: 'fuelguard',
    title: 'FuelGuard Mission Control',
    description: 'Fuel-operations decision support on the official BUP simulator — live network view, recommendations and Scenario Lab.',
    url: 'https://fuelguard-mission-control.onrender.com',
    githubUrl: 'https://github.com/fairuz-anadi/bup_hampton',
    platform: 'Render',
    status: tr('Operational'),
    accent: 'amber'
  },
  {
    id: 'agentwallet',
    title: 'RELAY · AgentWallet',
    description: 'Read-only on-chain evidence for an AI treasury agent on Ethereum Sepolia.',
    url: 'https://agentwallet-judge.vercel.app/evidence',
    githubUrl: 'https://github.com/Turjo101365/AgentWallet',
    platform: 'Vercel + Sepolia',
    status: tr('Operational'),
    accent: 'teal'
  },
  {
    id: 'gridwise',
    title: 'GridWise Dispatch API',
    description: 'LLM semantic directive parser and SciPy HiGHS linear programming campus microgrid optimization service.',
    url: 'https://gridwise-hampton.onrender.com',
    githubUrl: 'https://github.com/fairuz-anadi/gridWise',
    platform: 'Render + Docker',
    status: tr('Operational'),
    latency: '130ms',
    accent: 'amber'
  },
  {
    id: 'mela',
    title: 'MELA Event Portal',
    description: 'Enterprise festival stall leasing and ticket sales with SQL Server pessimistic concurrency locking.',
    url: 'https://mela.runasp.net',
    githubUrl: 'https://github.com/Turjo101365/MELA',
    platform: 'MonsterASP.NET / IIS',
    status: tr('Operational'),
    latency: '85ms',
    accent: 'teal'
  },
  {
    id: 'fridgemama',
    title: 'FridgeMama Smart Fridge',
    description: 'AI-assisted kitchen inventory companion with YOLO vision sidecar and shelf-life tracking.',
    url: 'https://fridgemama.vercel.app',
    githubUrl: 'https://github.com/Turjo101365/leftover-chef',
    platform: 'Vercel + Docker',
    status: tr('Operational'),
    latency: '55ms',
    accent: 'purple'
  },
  {
    id: 'electromart',
    title: 'ElectroMart Store',
    description: 'Bilingual electronics storefront with an Express + PostgreSQL order API.',
    url: 'https://electromart700.onrender.com',
    githubUrl: 'https://github.com/Turjo101365/Electromart',
    platform: 'Render (DB + API + Web)',
    status: tr('Operational'),
    accent: 'teal'
  },
  {
    id: 'earthpulse',
    title: 'EarthPulse 3D',
    description: 'Harmonized NASA MODIS + VIIRS wildfire hotspots on a 3D globe with ML forecasts and an AI copilot.',
    url: 'https://earthpulse-ae81.onrender.com',
    githubUrl: 'https://github.com/Turjo101365/EarthPulse',
    platform: 'Render',
    status: tr('Operational'),
    accent: 'crimson'
  },
  {
    id: 'agroorbit',
    title: 'AgroOrbit Planner',
    description: 'Bilingual crop-rotation planner and rainfall stress test for Bangladeshi farmers.',
    url: 'https://agroorbit-ljio.onrender.com',
    githubUrl: 'https://github.com/Turjo101365/AgroOrbit',
    platform: 'Render (static)',
    status: tr('Operational'),
    accent: 'teal'
  }
];
