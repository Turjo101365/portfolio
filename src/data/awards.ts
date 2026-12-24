import { Award } from '../types';
import { tr } from '../i18n';

export const awards: Award[] = [
  {
    id: 'shenzhen-fintechathon-2026',
    title: 'International FinTech Hackathon',
    event: tr('2026 Shenzhen International FinTechathon · Topic F: Agent Wallet'),
    date: '2026',
    position: 'International Entry',
    project: 'RELAY (AgentWallet)',
    type: 'hackathon',
    accent: 'crimson'
  },
  {
    id: 'nasa-space-apps-2026',
    title: 'NASA Space Apps Challenge',
    event: 'NASA Space Apps Challenge 2026 · Harmonization of MODIS and VIIRS Hot Spots',
    date: '2026',
    position: 'Finalist',
    project: 'EarthPulse 3D',
    type: 'hackathon',
    accent: 'crimson'
  },
  {
    id: 'aethermind-2026',
    title: 'Aethermind 2026',
    event: tr('Aethermind 2026 · BRAC University'),
    date: '2026',
    position: 'Team Lead',
    project: 'AgroOrbit',
    type: 'hackathon',
    accent: 'teal'
  },
  {
    id: 'bup-cse-fest-2026',
    title: 'Hackathon Finalist & Showcase',
    event: 'BUP CSE Fest 2026 Software & AI Hackathon',
    date: '2026',
    position: 'Top Finalist',
    project: 'GridWise',
    type: 'hackathon',
    accent: 'amber'
  },
  {
    id: 'bup-cse-fest-2026-fuelguard',
    title: 'Hackathon Finalist',
    event: 'BUP CSE Fest 2026 Software & AI Hackathon',
    date: '2026',
    position: 'Top 20 / 600',
    project: 'FuelGuard',
    type: 'hackathon',
    accent: 'amber'
  },
  {
    id: 'aust-ai-build-hackathon',
    title: 'AI Build Hackathon Showcase',
    event: 'AUST CSE Carnival AI Build Hackathon',
    date: '2026',
    position: 'Top AI Project',
    project: 'AcadIQ',
    type: 'hackathon',
    accent: 'indigo'
  },
  {
    id: 'quantization-research',
    title: 'Empirical AI Research Pipeline',
    event: tr('Multilingual LLM Quantization & Precision Benchmark Study'),
    date: '2026',
    position: 'Research Showcase',
    project: 'BELEBELE Benchmark',
    type: 'academic',
    accent: 'crimson'
  },
  {
    id: 'mela-architecture',
    title: 'High-Throughput Concurrency Architecture',
    event: tr('Enterprise Relational Database & Concurrency Control Showcase'),
    date: '2026',
    position: 'Architecture Showcase',
    project: 'MELA',
    type: 'academic',
    accent: 'teal'
  }
];
