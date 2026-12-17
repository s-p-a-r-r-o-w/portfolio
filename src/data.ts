export type ProjectCategory = 'All' | 'Agentic AI & MCP' | 'Full-Stack Products';
export type IssuerKey = 'anthropic' | 'langchain' | 'ibm' | 'docker' | 'elastic';

export interface Profile {
  name: string;
  headline: string;
  badgeText: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  summary: string;
  roles: string[];
}

export interface ProofStat {
  value: string;
  label: string;
  detail: string;
}

export interface CapabilityPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  targetFilter: ProjectCategory;
}

export interface SkillItem {
  title: string;
  iconKey: string;
  href?: string;
}

export interface SkillCategory {
  label: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured?: boolean;
  tagline: string;
  description: string;
  problem: string;
  architectureFlow: string[];
  engineeringHighlights: string[];
  tags: string[];
  githubUrl?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  issuerKey: IssuerKey;
}

export const profile: Profile = {
  name: 'Saravanan Vallimanalan',
  headline: 'Backend & Agentic AI Engineer | DevOps & Automation',
  badgeText: 'Claude Certified Architect – Professional · Anthropic',
  location: 'Bengaluru, Karnataka, India',
  email: 'saravanan.vallimanalan@outlook.com',
  linkedin: 'https://www.linkedin.com/in/saravanan-vallimanalan/',
  github: 'https://github.com/s-p-a-r-r-o-w',
  resumeUrl: '/Saravanan_Vallimanalan_Resume.pdf',
  summary:
    'Backend engineer with 5 years of experience, specializing in agentic AI systems for the last 3. I build production services in Python (FastAPI) and the multi-agent, RAG, and MCP layers on top of them—then own them through CI/CD, containers, and cloud deployment.',
  roles: [
    'Backend & Agentic AI Engineer',
    'Multi-Agent & MCP Architect',
    'Production RAG & Eval Builder',
    'Full-Stack AI Product Engineer',
    'DevOps & Cloud Automation Engineer',
  ],
};

export const proofStats: ProofStat[] = [
  {
    value: '10K+',
    label: 'Daily AI Queries',
    detail: 'Distributed copilot & workflow traffic',
  },
  {
    value: '500+',
    label: 'Engineers Served',
    detail: 'Conversational MCP & telemetry tools',
  },
  {
    value: '90%',
    label: 'Operational Toil Cut',
    detail: 'Automated triage & pipeline workflows',
  },
  {
    value: '95%+',
    label: 'RAG Precision',
    detail: 'Grounded semantic search with ELSER',
  },
];

export const capabilities: CapabilityPillar[] = [
  {
    id: 'multi-agent-mcp',
    title: 'Multi-Agent Orchestration & MCP',
    subtitle: 'Orchestration & Tool Protocols',
    description:
      'Super-orchestrators and FastMCP tool servers behind unified APIs with deterministic routing, human-in-the-loop checkpoints, and cross-agent delegation.',
    highlights: [
      'LangGraph, DeepAgents & Google A2A multi-agent graphs',
      'FastMCP servers exposing telemetry, dashboards, and domain tools',
      'Self-correcting retry evaluators and structured tool-calling',
    ],
    targetFilter: 'Agentic AI & MCP',
  },
  {
    id: 'rag-evals',
    title: 'Production RAG & Evaluation Gates',
    subtitle: 'Retrieval & Quality Guardrails',
    description:
      'Semantic search pipelines built for enterprise precision, pairing chunking and grounding with hallucination detection and regression gates.',
    highlights: [
      'Elasticsearch ELSER, OpenSearch & pgVector hybrid retrieval',
      'Hallucination reduction via prompt optimization & LLM evals',
      'End-to-end trace observability with LangFuse and LangSmith',
    ],
    targetFilter: 'Agentic AI & MCP',
  },
  {
    id: 'fullstack-products',
    title: 'Full-Stack AI & ERP Products',
    subtitle: 'End-to-End Product Engineering',
    description:
      'Production web, mobile, and real-time systems built from database schema and async APIs to responsive TypeScript interfaces.',
    highlights: [
      'FastAPI async services over PostgreSQL (JSONB & append-only ledgers)',
      'React 19, TypeScript, Tailwind CSS, Zustand, TanStack Query & Capacitor',
      'WebSocket state engines and multilingual (EN/TA) workflows',
    ],
    targetFilter: 'Full-Stack Products',
  },
  {
    id: 'cloud-devops-edge',
    title: 'Cloud, CI/CD & Edge AI',
    subtitle: 'Infrastructure & Self-Hosting',
    description:
      'Hardened cloud environments, zero-vulnerability declarative pipelines, enterprise auth, and quantized local inference on edge hardware.',
    highlights: [
      'AWS (EC2, S3, IAM, VPC, Secrets Manager) & Azure Entra ID SSO',
      'Declarative Jenkins & GitHub Actions with SonarQube quality gates',
      'Self-hosted Raspberry Pi 5 + Cloudflare Tunnel & llama.cpp / MLX-LM',
    ],
    targetFilter: 'All',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    label: 'Agentic AI & LLM Systems',
    skills: [
      { title: 'LangGraph', iconKey: 'langgraph', href: 'https://www.langchain.com/langgraph' },
      { title: 'LangChain', iconKey: 'langchain', href: 'https://www.langchain.com/langchain' },
      { title: 'DeepAgents', iconKey: 'deepagents', href: 'https://www.langchain.com/deep-agents' },
      { title: 'Anthropic / Claude', iconKey: 'anthropic', href: 'https://www.anthropic.com' },
      { title: 'MCP', iconKey: 'mcp', href: 'https://modelcontextprotocol.io' },
      { title: 'FastMCP', iconKey: 'fastmcp', href: 'https://gofastmcp.com/getting-started/welcome' },
      { title: 'A2A Protocol', iconKey: 'a2a', href: 'https://a2a-protocol.org/latest/' },
      { title: 'RAG & ELSER', iconKey: 'rag' },
      { title: 'Hugging Face', iconKey: 'huggingface', href: 'https://huggingface.co' },
      { title: 'Ollama', iconKey: 'ollama', href: 'https://ollama.com' },
      { title: 'llama.cpp', iconKey: 'llamacpp', href: 'https://github.com/ggerganov/llama.cpp' },
      { title: 'MLX-LM', iconKey: 'mlxlm' },
      { title: 'Prompt Engineering', iconKey: 'prompt' },
    ],
  },
  {
    label: 'AI Observability & Evaluation',
    skills: [
      { title: 'LangFuse', iconKey: 'langfuse', href: 'https://langfuse.com' },
      { title: 'LangSmith', iconKey: 'langsmith', href: 'https://www.langchain.com/langsmith-platform' },
      { title: 'Evaluation Harnesses', iconKey: 'eval' },
    ],
  },
  {
    label: 'Search, Databases & Cache',
    skills: [
      { title: 'Elasticsearch', iconKey: 'elasticsearch', href: 'https://www.elastic.co' },
      { title: 'OpenSearch', iconKey: 'opensearch', href: 'https://opensearch.org' },
      { title: 'pgVector', iconKey: 'pgvector', href: 'https://github.com/pgvector/pgvector' },
      { title: 'PostgreSQL (JSONB)', iconKey: 'postgresql', href: 'https://www.postgresql.org' },
      { title: 'Redis', iconKey: 'redis', href: 'https://redis.io' },
      { title: 'SQLAlchemy', iconKey: 'sqlalchemy', href: 'https://www.sqlalchemy.org' },
      { title: 'Alembic', iconKey: 'alembic', href: 'https://alembic.sqlalchemy.org' },
    ],
  },
  {
    label: 'Backend, Frontend & Mobile',
    skills: [
      { title: 'Python', iconKey: 'python', href: 'https://www.python.org' },
      { title: 'FastAPI', iconKey: 'fastapi', href: 'https://fastapi.tiangolo.com' },
      { title: 'WebSockets', iconKey: 'websockets' },
      { title: 'TypeScript', iconKey: 'typescript', href: 'https://www.typescriptlang.org' },
      { title: 'React', iconKey: 'react', href: 'https://react.dev' },
      { title: 'Tailwind CSS', iconKey: 'tailwind', href: 'https://tailwindcss.com' },
      { title: 'Capacitor', iconKey: 'capacitor', href: 'https://capacitorjs.com' },
      { title: 'Bash', iconKey: 'bash' },
    ],
  },
  {
    label: 'Cloud, DevOps & Observability',
    skills: [
      { title: 'AWS', iconKey: 'aws', href: 'https://aws.amazon.com' },
      { title: 'Azure', iconKey: 'azure', href: 'https://azure.microsoft.com' },
      { title: 'GCP', iconKey: 'gcp', href: 'https://cloud.google.com' },
      { title: 'Linux', iconKey: 'linux' },
      { title: 'Docker', iconKey: 'docker', href: 'https://www.docker.com' },
      { title: 'Kubernetes', iconKey: 'kubernetes', href: 'https://kubernetes.io' },
      { title: 'Jenkins', iconKey: 'jenkins', href: 'https://www.jenkins.io' },
      { title: 'GitHub Actions', iconKey: 'githubactions', href: 'https://github.com/features/actions' },
      { title: 'SonarQube', iconKey: 'sonarqube', href: 'https://www.sonarsource.com/products/sonarqube' },
      { title: 'Kibana', iconKey: 'kibana', href: 'https://www.elastic.co/kibana' },
      { title: 'Logstash', iconKey: 'logstash', href: 'https://www.elastic.co/logstash' },
      { title: 'Beats', iconKey: 'beats', href: 'https://www.elastic.co/beats' },
    ],
  },
  {
    label: 'Security & Auth',
    skills: [
      { title: 'Azure Entra ID', iconKey: 'entra' },
      { title: 'OAuth', iconKey: 'oauth' },
      { title: 'JWT', iconKey: 'jwt' },
      { title: 'RBAC', iconKey: 'rbac' },
      { title: 'IAM', iconKey: 'iam' },
      { title: 'TLS/HTTPS', iconKey: 'tls' },
      { title: 'Secrets Manager', iconKey: 'secrets' },
    ],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Senior Associate – Agentic Automation Developer',
    company: 'PwC India',
    location: 'Bengaluru, Karnataka, India',
    period: 'Dec 2025 – Present',
    points: [
      'Designed and built a multi-agent super-orchestrator (LangGraph, Google A2A, MCP, tool calling) behind one unified API that routes and delegates tasks across specialized backend sub-agents.',
      'Built RAG retrieval services on vector databases and semantic search, using chunking and grounding to improve response accuracy.',
      'Implemented enterprise authentication with Azure Entra ID across the full stack (API and client), alongside rate limiting and caching layers.',
      'Reduced hallucination rates in production through prompt and LLM optimization, validated with evaluation and regression tests.',
      'Refactored legacy backend code to a scalable MSR (Model-Service-Repository) architecture and delivered an Agentic HR Assistant from design to production deployment.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Pivotree Solutions India Pvt. Ltd.',
    location: 'Bengaluru, Karnataka, India',
    period: 'Mar 2022 – Dec 2025',
    points: [
      'Built distributed AI copilot services (Python, LangGraph, LangChain) for analytics, incident triage, and workflow automation—processing 10K+ daily queries, cutting operational toil by 90%, and reducing incident MTTR by 70%.',
      'Built MCP server/client architectures for conversational telemetry exploration and natural-language OMS querying via Kibana, serving 500+ engineers across industries.',
      'Developed production RAG pipelines with semantic search (ELSER, Elasticsearch), achieving 95%+ precision for enterprise data querying.',
      'Designed evaluation harnesses and quality gates (hallucination detection, regression testing) to gate production rollouts safely.',
      'Migrated 25+ CI/CD pipelines to a declarative architecture achieving zero-vulnerability compliance via SonarQube, automated ELK stacks on AWS EC2 with Secrets Manager, and delivered a User Insights Control Tower.',
    ],
  },
  {
    role: 'IT Support Engineer',
    company: 'Bridge Solutions Group',
    location: 'Bengaluru, Karnataka, India',
    period: 'Sep 2021 – Mar 2022',
    points: [
      'Administered AWS environments (EC2, VPC, IAM, Security Groups) for security hardening, cost optimization, and 99.9% uptime across distributed Linux services.',
      'Built Python and Google Apps Script ETL pipelines and CI/CD automation for IBM Sterling deployments, asset tracking, and JumpCloud policy reporting.',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'omnierrand',
    title: 'OmniErrand — Voice-First Agentic CRM',
    category: 'Agentic AI & MCP',
    featured: true,
    tagline: 'Voice-driven order orchestration & hyperlocal delivery CRM',
    description:
      'Agent-driven order orchestration CRM for hyperlocal delivery partners supporting voice workflows, fleet assignment, vendor purchasing, and real-time ledger accounting.',
    problem:
      'Local delivery partners and dispatchers needed to create, track, and reconcile multi-vendor orders in real time without navigating complex desktop forms on the road.',
    architectureFlow: [
      'Voice / Telegram / SIP (Sarvam AI + Piper)',
      'LangGraph Agent Orchestrator',
      'FastAPI Async Services (Python 3.13)',
      'PostgreSQL (JSONB) + Redis Cache',
      'React 19 + Zustand + TanStack Query UI',
    ],
    engineeringHighlights: [
      'Designed a flexible PostgreSQL JSONB schema paired with SQLAlchemy and Alembic migrations for complex delivery states.',
      'Built asynchronous FastAPI service layers with Redis caching and automated order-item status workflows.',
      'Delivered a React 19 + Tailwind CSS operations console with virtualized TanStack tables and Zustand state management.',
    ],
    tags: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL (JSONB)', 'Redis', 'Sarvam AI', 'React 19', 'TanStack Query'],
  },
  {
    id: 'siteledger',
    title: 'SiteLedger — Construction CRM/ERP (Web + Mobile)',
    category: 'Full-Stack Products',
    featured: true,
    tagline: 'Append-only construction financial ledger & mobile operations suite',
    description:
      'End-to-end construction builder CRM/ERP covering project budgets, vendor statements, payments, purchases, attendance, and wage sheets across web and mobile.',
    problem:
      'Construction contractors lacked auditable cost control across site advances, daily worker wage sheets, and vendor statements—where silent record edits caused ledger discrepancies.',
    architectureFlow: [
      'React 19 + Capacitor Web/Mobile (EN/TA)',
      'FastAPI REST API (JWT + RBAC)',
      'Append-Only Ledger Service (Decimal)',
      'PostgreSQL (asyncpg + Alembic)',
    ],
    engineeringHighlights: [
      'Engineered an append-only financial ledger with reversal-entry corrections and strict mypy type-checking on ledger modules.',
      'Implemented bilingual English & Tamil (i18next) workflows with automated i18n checks, advance recovery logic, and vendor statements.',
      'Packaged the React 19 frontend for Android/mobile field usage via Capacitor alongside pytest, hypothesis, and vitest test suites.',
    ],
    tags: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'React 19', 'TypeScript', 'Capacitor', 'i18next'],
  },
  {
    id: 'pileup-street-ace',
    title: 'PileUp Street ACE — Real-Time Multiplayer Engine',
    category: 'Full-Stack Products',
    featured: true,
    tagline: 'Server-authoritative WebSocket card engine with minimax solver',
    description:
      'Real-time multiplayer web application for the classic penalty card game (Bhabhi / Thulla) supporting 2–12 players, 1–2 decks, house rules, and self-hosted edge delivery.',
    problem:
      'Traditional turn-based card clones break under out-of-turn house rules, reconnects, and drawn-out 2-player endgames—requiring deterministic server authority.',
    architectureFlow: [
      'React + TypeScript Client',
      'WebSockets (FastAPI Authority)',
      'Rule State Machine + Minimax Solver',
      'PostgreSQL + Alembic (Pi 5 / Cloudflare Tunnel)',
    ],
    engineeringHighlights: [
      'Built a cryptographic secrets-based Fisher-Yates dealer and server-authoritative WebSocket state machine supporting Hasty Hands, timed Pile-On windows, and Card Handover.',
      'Implemented a deterministic minimax endgame solver that detects forced 2-player outcomes automatically and validated rules with Hypothesis property-based tests.',
      'Self-hosted on a Raspberry Pi 5 exposed via Cloudflare Tunnel as well as Render + Supabase.',
    ],
    tags: ['FastAPI', 'WebSockets', 'PostgreSQL', 'React', 'TypeScript', 'Minimax', 'Raspberry Pi 5', 'Cloudflare Tunnel'],
  },
  {
    id: 'kibana-mcp-server',
    title: 'Kibana MCP Server — Agentic Elasticsearch Analytics',
    category: 'Agentic AI & MCP',
    featured: true,
    tagline: 'Self-correcting LangGraph ES|QL agent & FastMCP Kibana tool server',
    description:
      'Python FastMCP server and multi-agent LangGraph workflow enabling AI agents to discover Elasticsearch mappings, generate and self-correct ES|QL queries, and manage Kibana dashboards.',
    problem:
      'Engineers querying telemetry across hundreds of Elasticsearch indices wasted time writing raw ES|QL and switching between Kibana saved objects and logs.',
    architectureFlow: [
      'Natural Language Query',
      'List & Select Indices',
      'Inspect Field Mappings',
      'Generate ES|QL Query',
      'Execute via FastMCP + Self-Correct (≤ 3 Retries)',
    ],
    engineeringHighlights: [
      'Built FastMCP tools and prompts allowing AI agents to create and manage Kibana dashboards, visualizations, and saved telemetry objects.',
      'Engineered a LangGraph ES|QL evaluator loop that catches syntax or field errors and automatically repairs queries before returning results.',
      'Designed modular MCP client/server adapters supporting Anthropic and AWS Bedrock models.',
    ],
    tags: ['FastMCP', 'MCP', 'LangGraph', 'Elasticsearch', 'Kibana', 'ES|QL', 'Python'],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'Claude Certified Architect – Professional',
    issuer: 'Anthropic',
    date: 'Aug 2026',
    credentialUrl: 'https://www.credly.com/badges/8698da20-08e0-47d2-8491-86496fe6b652',
    issuerKey: 'anthropic',
  },
  {
    title: 'DeepAgents',
    issuer: 'LangChain Academy',
    date: '2026',
    credentialUrl: 'https://academy.langchain.com/certificates/spdbpewtwl',
    issuerKey: 'langchain',
  },
  {
    title: 'LangGraph',
    issuer: 'LangChain Academy',
    date: '2026',
    credentialUrl: 'https://academy.langchain.com/certificates/bmts3jukai',
    issuerKey: 'langchain',
  },
  {
    title: 'Foundation: Introduction to LangChain – Python',
    issuer: 'LangChain Academy',
    date: 'Aug 2026',
    credentialUrl: 'https://academy.langchain.com/certificates/auhf7elkjo',
    issuerKey: 'langchain',
  },
  {
    title: 'Building AI Agents and Agentic Workflows Specialization',
    issuer: 'IBM / Coursera',
    date: 'Mar 2026',
    credentialUrl: 'https://www.credly.com/badges/f7153e8f-211b-4e32-834f-3c30fca5a616/linked_in_profile',
    issuerKey: 'ibm',
  },
  {
    title: 'Docker Foundations Professional Certificate',
    issuer: 'Docker, Inc',
    date: 'Mar 2026',
    credentialUrl: 'https://drive.google.com/file/d/1ifm9gt51hIlDd0maIh-LEs_3p12i64we/view',
    issuerKey: 'docker',
  },
  {
    title: 'Private Elasticsearch Engineer',
    issuer: 'Elastic',
    date: 'Mar 2024',
    credentialUrl: 'https://drive.google.com/file/d/1lqaFGUZPrc3vOev2zCcDzXPWU7-epJ80/view',
    issuerKey: 'elastic',
  },
];
