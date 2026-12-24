import { ResearchItem } from '../types';
import { tr } from '../i18n';

export const researchItems: ResearchItem[] = [
  {
    id: 'quantization-paper',
    type: 'Conference paper',
    status: tr('Under revision'),
    title: 'Is Quantization Language-Neutral?',
    subtitle: 'Tokenization burden and test-passage exposure in 4-bit multilingual LLMs',
    authors: 'Tanmoy Chowdhury Turjo, Fairuz Anadi',
    venue: tr('Manuscript'),
    year: '2026',
    codeUrl: 'https://github.com/fairuz-anadi/quantization',
    privateRepoUrl: 'https://github.com/Turjo101365/multilingual-quantization-burden',
    abstract:
      tr('Quantizing a language model to 4 bits lets it run on cheap hardware, but some languages lose more accuracy than others. We test three open-weight models in five languages on the same 900 questions, and ask whether the number of tokens a language needs explains the difference.'),
    findings: [
      tr('4-bit NF4 costs Qwen2.5-3B 5.0 points more in Sinhala than in English (95% CI 1.8 to 8.2).'),
      tr('Between languages, the loss grows by about 1.3 points each time the token count doubles. Within a language we see no such effect.'),
      tr('All 488 test passages are in the fine-tuning data of BLOOMZ in English, Bangla, Nepali and Assamese, so its results need care.')
    ],
    method: [
      'Qwen2.5-3B-Instruct, Gemma-2-2b-it and BLOOMZ-3b, each pinned to an exact model revision',
      'English, Bangla, Sinhala, Assamese and Nepali — four writing systems',
      '900 parallel BELEBELE items per cell · 47 cells · 42,300 item-level scorings',
      'Original hypotheses pre-registered; the clustered analysis and the overlap check were added later',
      'Bootstrap over the 488 passages, Wilson intervals, Holm correction within stated families'
    ]
  },
  {
    id: 'cctv-safety-proposal',
    type: 'Poster presentation',
    status: tr('Proposal'),
    title: 'Cross-Site Robustness of Women Safety Detection',
    subtitle: 'Evaluating and improving vision-based detection across real-world CCTV deployments',
    venue: 'SEU REACT 2026 — Poster',
    year: '2026',
    abstract:
      tr('Women-safety surveillance models report strong accuracy on the camera network they were trained on, and that accuracy is often an illusion of competence that collapses on a different one. The proposal reframes the objective: the barrier to deployment isn\'t raw accuracy, it\'s transferability.'),
    approach: [
      'Represents scenes through behaviour rather than appearance — trajectory, pose and proxemic cues like following, encirclement and isolation — because geometric descriptors are far less camera-dependent than RGB features.',
      'Learns domain-invariant features via adversarial domain alignment, invariant-risk-style penalties and domain-aware augmentation.',
      'Detects when a deployment environment has diverged from training conditions and attaches a calibrated confidence, turning a silent failure into an explicit one an operator can act on.',
      'Adapts to an unseen camera at test time from unlabeled stream data, updating only lightweight parameters with bounded magnitude and a rollback trigger.',
      'Evaluated leave-one-domain-out, so the headline metric is the in-domain minus cross-domain gap rather than single-site accuracy.'
    ],
    safeguards: [
      'No gender classification, no face recognition, no biometric profiling — the pipeline is behaviour-based only',
      'Human-in-the-loop by default; the system surfaces alerts for review and takes no enforcement action',
      'Ground truth from fully consented, staged recordings across at least two camera setups',
      'Bias auditing across crowd densities, clothing norms, times of day and site types'
    ]
  }
];
