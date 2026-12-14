import {
  Activity,
  BarChart3,
  Cpu,
  Database,
  FileText,
  KeyRound,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Workflow
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface HeroDomainCard {
  icon: LucideIcon;
  title: string;
  meta: string;
  count: string;
}

export const HERO_DOMAINS: HeroDomainCard[] = [
  {
    icon: Database,
    title: 'Model & Endpoint Catalog',
    meta: 'Providers, versions & owners',
    count: 'Catalog'
  },
  {
    icon: KeyRound,
    title: 'Client & Credential Metadata',
    meta: 'Scopes, labels & expiry',
    count: 'Lifecycle'
  },
  {
    icon: SlidersHorizontal,
    title: 'Gateway Config Registry',
    meta: 'Routing, limits & approvals',
    count: 'Versioned'
  },
  {
    icon: Activity,
    title: 'Usage & Audit Logs',
    meta: 'Recorded volume & latency',
    count: 'Traceable'
  }
];

export type WorkspaceTabId = 'models' | 'clients' | 'gateway' | 'usage';

export interface WorkspaceTab {
  id: WorkspaceTabId;
  label: string;
  shortLabel: string;
  summary: string;
}

export const WORKSPACE_TABS: WorkspaceTab[] = [
  {
    id: 'models',
    label: 'Model & Endpoint Registry',
    shortLabel: 'Models & Endpoints',
    summary: 'Structured catalog of registered model APIs, provider references, environments, and documentation status.'
  },
  {
    id: 'clients',
    label: 'API Clients & Credential Metadata',
    shortLabel: 'Clients & Credentials',
    summary: 'Consuming service profiles with masked credential labels, access scopes, expiration schedules, and audit attribution.'
  },
  {
    id: 'gateway',
    label: 'Gateway Configuration Records',
    shortLabel: 'Gateway Configs',
    summary: 'Versioned routing references, request limit specifications, approval workflows, and administrative change notes.'
  },
  {
    id: 'usage',
    label: 'Recorded Usage & Performance Logs',
    shortLabel: 'Usage & Logs',
    summary: 'Aggregated request volumes, HTTP status breakdowns, observed latency records, and error summaries by period.'
  }
];

export const MODEL_ENDPOINT_ROWS = [
  {
    endpoint: 'support-chat-llm',
    provider: 'OpenAI-Compatible',
    environment: 'Production',
    owner: 'Platform Core',
    version: 'v2.4',
    docStatus: 'Published'
  },
  {
    endpoint: 'doc-embeddings',
    provider: 'Internal Serving',
    environment: 'Production',
    owner: 'Search & Retrieval',
    version: 'v2.1',
    docStatus: 'Published'
  },
  {
    endpoint: 'vision-classifier',
    provider: 'Hosted Inference',
    environment: 'Staging',
    owner: 'Applied Vision',
    version: 'v2.3',
    docStatus: 'In Review'
  }
];

export const CLIENT_CREDENTIAL_ROWS = [
  {
    client: 'web-portal-bff',
    label: 'rk_prod_****89a2',
    scope: 'chat:read, embeddings:read',
    expires: '2026-11-30',
    status: 'Active',
    auditedBy: 'A. Perera'
  },
  {
    client: 'batch-indexer-svc',
    label: 'rk_prod_****41f7',
    scope: 'embeddings:batch',
    expires: '2026-08-15',
    status: 'Rotation Scheduled',
    auditedBy: 'M. Silva'
  },
  {
    client: 'legacy-qa-runner',
    label: 'rk_stg_****03c9',
    scope: 'vision:classify',
    expires: '2026-04-01',
    status: 'Revoked',
    auditedBy: 'K. Fernando'
  }
];

export const GATEWAY_CONFIG_ROWS = [
  {
    record: 'Policy | Prod-web-01',
    routingRef: 'route/prod-chat-primary',
    limitMeta: '1,200 req/min (spec)',
    approval: 'Approved',
    changeNote: 'Aligned fallback timeout metadata for v2.4 endpoint'
  },
  {
    record: 'Fallback Routing | Vision-Staging',
    routingRef: 'route/stg-vision-canary',
    limitMeta: '300 req/min (spec)',
    approval: 'Pending Review',
    changeNote: 'Added staging owner approval requirement before activation'
  }
];

export const USAGE_LOG_METRICS = [
  { label: 'Recorded Requests (30d)', value: '1,482,910' },
  { label: '2xx Response Share', value: '99.14%' },
  { label: 'Observed Median Latency', value: '42 ms' },
  { label: 'Recorded Error Events', value: '1,274' }
];

export const USAGE_LOG_ROWS = [
  {
    endpoint: 'support-chat-llm',
    period: '2026-07 (Current)',
    requests: '940,210',
    statusBreakdown: '99.4% 2xx / 0.6% 4xx-5xx',
    latency: '42 ms',
    errors: '564'
  },
  {
    endpoint: 'doc-embeddings',
    period: '2026-07 (Current)',
    requests: '468,120',
    statusBreakdown: '99.8% 2xx / 0.2% 4xx-5xx',
    latency: '18 ms',
    errors: '93'
  },
  {
    endpoint: 'vision-classifier',
    period: '2026-07 (Current)',
    requests: '74,580',
    statusBreakdown: '99.2% 2xx / 0.8% 4xx-5xx',
    latency: '84 ms',
    errors: '617'
  }
];

export interface CoreModule {
  icon: LucideIcon;
  title: string;
  manages: string;
  operations: string;
  value: string;
}

export const CORE_MODULES: CoreModule[] = [
  {
    icon: Database,
    title: 'Model API Registry',
    manages: 'AI model APIs, provider references, model families, and architectural descriptions.',
    operations: 'Create, categorize, search, and link model entries to downstream endpoints.',
    value: 'Eliminates scattered spreadsheets with a single structured API directory.'
  },
  {
    icon: Server,
    title: 'Endpoint Management',
    manages: 'Endpoint URLs, deployment environments (Production, Staging, Development), owners, and versions.',
    operations: 'Register environment mappings, assign technical owners, and attach documentation links.',
    value: 'Gives engineering teams clear visibility into what is published and where.'
  },
  {
    icon: Users,
    title: 'API Client Administration',
    manages: 'Consuming applications, internal services, client profiles, and credential labels.',
    operations: 'Register client records, associate credential metadata, and define access scopes.',
    value: 'Clarifies which services consume which model endpoints across teams.'
  },
  {
    icon: KeyRound,
    title: 'Credential Administration',
    manages: 'Credential metadata, expiration schedules, active/revoked status, and lifecycle history.',
    operations: 'Record issuance, scheduled rotation, and revocation events without exposing secret values.',
    value: 'Maintains controlled metadata visibility and timely credential hygiene.'
  },
  {
    icon: SlidersHorizontal,
    title: 'Gateway Configuration',
    manages: 'Routing references, request limit specifications, access policy definitions, and versions.',
    operations: 'Draft configuration revisions, attach change notes, and track approval states.',
    value: 'Standardizes how gateway policies are documented, reviewed, and approved.'
  },
  {
    icon: Activity,
    title: 'Usage Monitoring',
    manages: 'Recorded API request volumes, HTTP response statuses, observed latency, and error records.',
    operations: 'Inspect historical request logs and filter recorded observations by endpoint.',
    value: 'Supports operational review of endpoint behavior across reporting windows.'
  },
  {
    icon: BarChart3,
    title: 'Performance Reporting',
    manages: 'Structured usage and performance summaries segmented by model, endpoint, and client.',
    operations: 'Generate and export period-based administrative summaries for stakeholders.',
    value: 'Turns recorded API activity into clear, reviewable operational reports.'
  },
  {
    icon: ShieldCheck,
    title: 'Audit & Governance',
    manages: 'Administrative action logs, credential lifecycle events, and configuration change histories.',
    operations: 'Trace who modified a record, what changed, and when the action occurred.',
    value: 'Strengthens internal accountability across every API and policy update.'
  }
];

export const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Register Model APIs',
    description:
      'Define model API entries, provider references, model families, and architectural descriptions.'
  },
  {
    step: '02',
    title: 'Organize Endpoints',
    description:
      'Map versioned endpoint URLs, environments, technical owners, and documentation links to each model API.'
  },
  {
    step: '03',
    title: 'Manage API Access & Credentials',
    description:
      'Register API clients, assign access scopes, and record credential metadata and rotation schedules.'
  },
  {
    step: '04',
    title: 'Configure Gateway Records',
    description:
      'Associate routing references, request limits, and versioned access policies with target endpoints and clients.'
  },
  {
    step: '05',
    title: 'Review Activity & Reports',
    description:
      'Analyze recorded usage trends, latency observations, error summaries, and exportable governance reports.'
  }
];

export const ARCHITECTURE_LAYERS = [
  {
    layer: 'Layer 1',
    title: 'Presentation Layer',
    stack: 'Responsive Web Interface',
    description:
      'Responsive web interface for model API administration, endpoint inventories, client access management, gateway policy tracking, and usage dashboards.',
    entities: ['Catalog Views', 'Credential Metadata UI', 'Policy Diff & Approvals', 'Usage Dashboards']
  },
  {
    layer: 'Layer 2',
    title: 'Application & Domain Layer',
    stack: 'PHP / Laravel',
    description:
      'Handles authentication, role-based access control, request validation, credential metadata lifecycle workflows, gateway config versioning, and report generation.',
    entities: ['RBAC & Auth', 'Lifecycle Workflows', 'Config Versioning', 'Report Generation']
  },
  {
    layer: 'Layer 3',
    title: 'Relational Data Layer',
    stack: 'SQL Database',
    description:
      'Stores normalized entities and foreign-key relationships across Users, Roles, Teams, Model APIs, Models, Endpoints, Providers, Environments, API Clients, Credential Metadata, Access Scopes, Gateway Configurations, Routing References, Request Logs, Usage Summaries, Reports, and Audit Logs.',
    entities: [
      'Users, Roles & Teams',
      'Model APIs, Endpoints & Providers',
      'API Clients, Credentials & Scopes',
      'Gateway Configs, Logs & Audit Trails'
    ]
  }
];

export interface NvidiaTechnology {
  name: string;
  role: string;
  summary: string;
}

export const NVIDIA_TECHNOLOGIES: NvidiaTechnology[] = [
  {
    name: 'NVIDIA Dynamo',
    role: 'Distributed Inference Orchestration',
    summary:
      'Distributed inference serving and orchestration framework supporting disaggregated prefill/decode serving, KV-aware routing, and multi-node GPU scaling.'
  },
  {
    name: 'NVIDIA NIM',
    role: 'Inference Microservices',
    summary:
      'Containerized inference microservices packaging AI models, optimized runtime engines, and standard APIs for streamlined deployment across cloud and data center environments.'
  },
  {
    name: 'NVIDIA Triton',
    role: 'Multi-Framework Inference Server',
    summary:
      'Open-source inference serving software (NVIDIA Dynamo-Triton) supporting concurrent model execution across multiple frameworks over HTTP/REST and gRPC endpoints.'
  },
  {
    name: 'NVIDIA TensorRT-LLM',
    role: 'LLM Inference Optimization',
    summary:
      'GPU-accelerated library for optimizing large language model inference using custom kernels, quantization, in-flight batching, and paged KV caching.'
  },
  {
    name: 'NVIDIA CUDA',
    role: 'Parallel Computing Platform',
    summary:
      'Parallel computing platform and programming model providing foundational GPU acceleration for model execution and inference workloads.'
  }
];

export const GOVERNANCE_PILLARS = [
  {
    icon: Lock,
    title: 'Role-Based Access Control (RBAC)',
    description:
      'Scoped permissions tailored for Administrators, API Managers, Engineers, and Auditors to separate configuration authority from read-only review.'
  },
  {
    icon: KeyRound,
    title: 'Controlled Credential Metadata Visibility',
    description:
      'Stores key labels, scopes, expiration dates, and lifecycle states while preventing unnecessary exposure of sensitive credential secrets.'
  },
  {
    icon: Layers,
    title: 'Configuration Versioning & Approvals',
    description:
      'Tracks gateway configuration revisions, approval statuses, and change notes before policies are marked active.'
  },
  {
    icon: FileText,
    title: 'End-to-End Audit & Entity Traceability',
    description:
      'Links every model API, endpoint, client, credential event, and usage summary with timestamped administrative audit logs.'
  }
];

export interface RoadmapMilestone {
  number: string;
  title: string;
  description: string;
}

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    number: '01',
    title: 'Core Registry & Relational Schema Consolidation',
    description:
      'Finalize normalized SQL entity relationships across model APIs, multi-environment endpoints, provider references, and team ownership records.'
  },
  {
    number: '02',
    title: 'Credential Lifecycle & Scope Governance Workflows',
    description:
      'Expand structured issuance, scheduled rotation tracking, revocation workflows, and granular scope validation across registered API clients.'
  },
  {
    number: '03',
    title: 'Gateway Policy Versioning & Approval Pipelines',
    description:
      'Introduce structured diff reviews, multi-stage approval states, and rollback-ready configuration snapshots for gateway routing and limit records.'
  },
  {
    number: '04',
    title: 'Automated Usage Ingestion & Reporting Engine',
    description:
      'Standardize batch ingestion schemas for external gateway request logs, latency distributions, error breakdowns, and scheduled CSV/PDF report exports.'
  },
  {
    number: '05',
    title: 'Enterprise RBAC & Audit Trail Hardening',
    description:
      'Refine role-based permission matrices for auditors and API managers with immutable administrative activity filtering and compliance-ready change histories.'
  },
  {
    number: '06',
    title: 'NVIDIA Inference Ecosystem Connector Feasibility',
    description:
      'Evaluate metadata synchronization adapters for NVIDIA Triton, NIM, and Dynamo endpoints to automate endpoint health and model inventory ingestion.'
  }
];

export const TARGET_USE_CASES = [
  {
    icon: Cpu,
    title: 'AI Platform Engineering',
    description:
      'Centralize model API catalogs, provider references, and environment mappings to eliminate fragmented spreadsheets.'
  },
  {
    icon: Workflow,
    title: 'MLOps & Model Serving Teams',
    description:
      'Track endpoint versions, technical owners, and documentation links across staging and production deployments.'
  },
  {
    icon: ShieldCheck,
    title: 'Security & API Governance Teams',
    description:
      'Enforce clear visibility over registered API clients, access scopes, credential expiration dates, and rotation histories.'
  },
  {
    icon: Activity,
    title: 'AI Infrastructure Operations',
    description:
      'Review recorded request volumes, status codes, latency observations, and error logs across endpoints and reporting periods.'
  }
];
