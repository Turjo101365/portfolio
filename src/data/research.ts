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
    privateRepo: {
      url: 'https://github.com/Turjo101365/multilingual-quantization-burden',
      label: tr('[ Revised paper — private repository ↗ ]')
    },
    abstract:
      tr('Quantizing a language model to 4 bits lets it run on cheap hardware, but some languages lose more accuracy than others. We test three open-weight models in five languages on the same 900 questions, and ask whether the number of tokens a language needs explains the difference.'),
    findings: [
      tr('4-bit NF4 costs Qwen2.5-3B 5.0 points more in Sinhala than in English (95% CI 1.8 to 8.2).'),
      tr('Between languages, the loss grows by about 1.2 points each time the token count doubles. Within a language we see no such effect.'),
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
    id: 'silenced-by-the-machine',
    type: 'Empirical study',
    status: tr('In progress'),
    title: 'Silenced by the Machine',
    subtitle: 'The retreat to English among non-English speakers in real chatbot conversations',
    venue: tr('Working draft'),
    year: '2026',
    privateRepo: {
      url: 'https://github.com/Turjo101365/silenced-by-the-machine',
      label: tr('[ Code & results — private repository ↗ ]')
    },
    abstract:
      tr('Many people who could write to a chatbot in their own language write in English instead. We go through 3.2 million real ChatGPT conversations (WildChat-4.8M) to measure how often that happens in 11 countries, and whether it is associated with the chatbot replying in the wrong language.'),
    findings: [
      tr('The first prompt is in English for 10% (Vietnam) to 71% (India) of conversations. In Bangladesh it is 70%.'),
      tr('Before users switched to English, the previous reply was in another language 32.6% of the time, against 4.1% before they stayed (+28.5 points, 95% CI 27.3 to 29.6).'),
      tr('This is an association, not proof of cause. Japan goes the other way, mostly because of language detection errors.')
    ],
    method: [
      'One pass over all 3,199,860 WildChat-4.8M conversations; country comes from the IP address',
      'The 10 largest countries where English is not the main language, plus Bangladesh as a focus case',
      'GlotLID labels the language and script of every user turn and reply; no human raters',
      '288,329 own-language turns compared: 6,557 followed by a switch to English, the rest by a stay',
      'Rechecked with strict language ID, without translation requests, and country by country'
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
