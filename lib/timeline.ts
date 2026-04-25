export type TimelineKind =
  | 'role'
  | 'side-project'
  | 'learning'
  | 'open-source'
  | 'speaking'
  | 'milestone'
  | 'education'
  | 'now-work';

export type TimelineEntry = {
  id: string;
  year: number;
  quarter?: 1 | 2 | 3 | 4;
  kind: TimelineKind;
  title: string;
  body?: string;
  big?: boolean;
  future?: boolean;
  nowFocus?: boolean;
};

export const KIND_LABEL: Record<TimelineKind, string> = {
  role: 'ROLE',
  'side-project': 'SIDE PROJECT',
  learning: 'LEARNING',
  'open-source': 'OPEN SOURCE',
  speaking: 'SPEAKING',
  milestone: 'MILESTONE',
  education: 'EDUCATION',
  'now-work': 'NOW · WORK',
};

export const TIMELINE: TimelineEntry[] = [
  {
    id: '2027-q1-oss',
    year: 2027,
    quarter: 1,
    kind: 'open-source',
    title: 'Open-source LLM evaluation toolkit',
    body: 'Ship and publish a writeup. Aim for a paper-quality readme that other teams can lift wholesale.',
    future: true,
  },
  {
    id: '2026-q4-talk',
    year: 2026,
    quarter: 4,
    kind: 'speaking',
    title: 'Talk at an applied-AI meetup',
    body: 'Topic: end-to-end traceability for agentic LLM pipelines.',
    future: true,
  },
  {
    id: '2026-q3-eval',
    year: 2026,
    quarter: 3,
    kind: 'milestone',
    title: 'Internal LLM eval framework v1',
    body: 'RAGAS + custom metrics, productionized end-to-end.',
    future: true,
  },
  {
    id: '2026-q2-now',
    year: 2026,
    quarter: 2,
    kind: 'now-work',
    title: 'LLMOps — MLflow tracing rollout',
    body: 'Logging every LLM call and agent-node execution with full inputs and outputs across a four-agent DAG. ~40% faster failure analysis.',
    big: true,
    nowFocus: true,
  },
  {
    id: '2026-q1-trading',
    year: 2026,
    quarter: 1,
    kind: 'side-project',
    title: 'Multi-agent trading system → v2',
    body: 'DAG-orchestrated, LLM-driven reasoning, TTL cache, auto-executes trades when confidence ≥ 80%. Pydantic schemas, 75% pytest coverage.',
  },
  {
    id: '2025-q3-tredence',
    year: 2025,
    quarter: 3,
    kind: 'role',
    title: 'Data Engineer · Tredence Analytics',
    body: 'SQL Server → Databricks migration with automated validation. RAG document-quality checks for an enterprise agentic chatbot. RAGAS / DeepEval > 80% on faithfulness, relevance, context precision. PyTest at 90% coverage.',
    big: true,
  },
  {
    id: '2025-q2-amazon',
    year: 2025,
    quarter: 2,
    kind: 'role',
    title: 'SDET Intern · Amazon (Ring)',
    body: 'Platform-agnostic stability automation across Ring devices — eliminated 90% of manual QA. Jenkins + PyTest pipelines cut execution effort by 70%. Shrunk QA cycle from 8 days to near real-time.',
    big: true,
  },
  {
    id: '2024-q4-certs',
    year: 2024,
    quarter: 4,
    kind: 'learning',
    title: 'Databricks DE · SnowPro Core · GenAI w/ LLMs',
    body: "Three certifications in one quarter. Don't recommend, but the stack now feels fluent.",
  },
  {
    id: '2024-q3-kpmg',
    year: 2024,
    quarter: 3,
    kind: 'role',
    title: 'Data Science Intern · KPMG India',
    body: 'Credit-card default predictive model at 85.9% accuracy. Reject inference reduced default rate 14.75% → 10.2%; bad rate 15% → 12%.',
  },
  {
    id: '2024-q1-silentlink',
    year: 2024,
    quarter: 1,
    kind: 'side-project',
    title: 'Silent Link — ISL gesture system',
    body: 'Led a team of 5. Recognized Indian Sign Language gestures up to 24 frames using a self-collected dataset and MediaPipe Holistic. Added text-to-sign clip generation via MoviePy.',
  },
  {
    id: '2021-edu',
    year: 2021,
    kind: 'education',
    title: 'B.Tech CSE/AI&ML · Manipal University Jaipur',
    body: "Aug 2021 — Jul 2025. CGPA 8.92, Dean's List.",
  },
];

export type FeaturedProject = {
  id: string;
  number: string;
  image: string;
  imageAlt: string;
  headline: string;
  body: string;
};

export const FEATURED: FeaturedProject[] = [
  {
    id: 'trading-agent',
    number: '01',
    image: '/projects/trading-agent.png',
    imageAlt: 'Multi-agent trading system architecture diagram',
    headline:
      'An autonomous, four-agent trading system that thinks before it trades.',
    body: 'Aggregates 3+ data sources, analyzes 10–100+ articles per stock, and produces confidence-scored buy/sell decisions aligned across technical and sentiment signals. Trades execute via Kite only when confidence exceeds 80%.',
  },
];
