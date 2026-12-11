import {
  Activity,
  BarChart3,
  Boxes,
  Briefcase,
  Building2,
  ClipboardList,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Lock,
  Network,
  Route,
  ScrollText,
  Server,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Workflow,
  KeyRound,
  Gauge
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const SITE = {
  name: 'Ravique',
  url: 'https://ravique.net',
  founder: 'Pratheeban Elakya',
  founded: '25 February 2024',
  slEntity: 'Ravique Innovations (Pvt) Ltd',
  usEntity: 'Ravique Innovations Inc.',
  // Set this to an image path (e.g. '/founder.jpg') once the real photograph is supplied.
  founderPhoto: '/Gemini_Generated_Image_d35x51d35x51d35x.jpeg' as string | null
};

export const NAV = [
  { label: 'Platform', href: '#platform' },
  { label: 'Features', href: '#features' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' }
];

export const HERO_STATS = [
  { value: 8, label: 'core administration modules' },
  { value: 5, label: 'NVIDIA technologies profiled' },
  { value: 2, label: 'offices: Colombo and San Francisco' }
];

export interface Item {
  icon: LucideIcon;
  iconSrc?: string;
  title: string;
  description: string;
}

export const ABOUT_HIGHLIGHTS: Item[] = [
  {
    icon: Database,
    iconSrc: '/Centralized%20API%20administration.svg',
    title: 'Centralized API administration',
    description: 'Model APIs, providers and endpoint records live in one structured catalog.'
  },
  {
    icon: KeyRound,
    iconSrc: '/Organized%20access%20management.svg',
    title: 'Organized access management',
    description: 'API clients, credential labels and access scopes are recorded and easy to review.'
  },
  {
    icon: Eye,
    iconSrc: '/Improved%20operational%20visibility.svg',
    title: 'Improved operational visibility',
    description: 'Usage records, endpoint observations and reports give teams a clearer picture.'
  }
];

export const PLATFORM_MODULES: { icon: LucideIcon; label: string }[] = [
  { icon: Database, label: 'Model API Registry' },
  { icon: Server, label: 'Endpoint Administration' },
  { icon: Users, label: 'API Client Management' },
  { icon: KeyRound, label: 'Credential Metadata' },
  { icon: SlidersHorizontal, label: 'Gateway Configuration' },
  { icon: Activity, label: 'Usage Analytics' },
  { icon: BarChart3, label: 'Performance Reporting' },
  { icon: ScrollText, label: 'Audit History' }
];

export const FEATURES: Item[] = [
  {
    icon: Database,
    iconSrc: '/Model%20API%20Registry.svg',
    title: 'Model API Registry',
    description:
      'Organize AI model API information, provider references, descriptions and associated endpoint details in one structured catalog.'
  },
  {
    icon: Server,
    iconSrc: '/Endpoint%20Management.svg',
    title: 'Endpoint Management',
    description:
      'Maintain endpoint URLs, environment details, ownership information, version records and documentation references.'
  },
  {
    icon: Users,
    iconSrc: '/API%20Client%20Administration.svg',
    title: 'API Client Administration',
    description:
      'Manage registered API clients, client information, credential labels and associated access scopes.'
  },
  {
    icon: KeyRound,
    iconSrc: '/Credential%20Administration.svg',
    title: 'Credential Administration',
    description:
      'Maintain credential metadata, expiration information, status and administrative history with controlled visibility.'
  },
  {
    icon: SlidersHorizontal,
    iconSrc: '/Gateway%20Configuration.svg',
    title: 'Gateway Configuration',
    description:
      'Organize routing references, request limits, access policies and configuration versions.'
  },
  {
    icon: Activity,
    iconSrc: '/Usage%20Monitoring.svg',
    title: 'Usage Monitoring',
    description:
      'Review recorded API request volumes, response statuses, latency observations and error information.'
  },
  {
    icon: BarChart3,
    iconSrc: '/Performance%20Reporting.svg',
    title: 'Performance Reporting',
    description:
      'Explore usage summaries by model, endpoint, API client and reporting period.'
  },
  {
    icon: ShieldCheck,
    iconSrc: '/Audit & Governance.svg',
    title: 'Audit & Governance',
    description:
      'Maintain administrative activity records and configuration change histories for improved accountability.'
  }
];

export const STEPS = [
  {
    title: 'Register your models',
    description: 'Add model API details, provider information and model references.'
  },
  {
    title: 'Organize endpoints',
    description: 'Maintain endpoint URLs, versions, environments and documentation.'
  },
  {
    title: 'Manage API access',
    description: 'Register clients and maintain credential metadata and access scopes.'
  },
  {
    title: 'Configure gateway records',
    description: 'Organize routing references, request limits and access policies.'
  },
  {
    title: 'Review API activity',
    description: 'Explore recorded usage information, endpoint observations and reports.'
  }
];

export const USE_CASES: Item[] = [
  {
    icon: Settings2,
    iconSrc: '/AI platform administration.svg',
    title: 'AI platform administration',
    description:
      'Keep every model API, provider reference and environment in one catalog so platform teams stop tracking them in scattered documents.'
  },
  {
    icon: Workflow,
    iconSrc: '/MLOps infrastructure management.svg',
    title: 'MLOps infrastructure management',
    description:
      'Record endpoint versions, owners and documentation links so model-serving administrators can see what is published and where.'
  },
  {
    icon: Briefcase,
    iconSrc: '/Enterprise model API organization.svg',
    title: 'Enterprise model API organization',
    description:
      'Group APIs by provider, model family, project and environment to give large organizations a consistent structure.'
  },
  {
    icon: Lock,
    iconSrc: '/API client governance.svg',
    title: 'API client governance',
    description:
      'Track registered clients, credential labels, expiry dates and access scopes, with a history of issuance, rotation and revocation.'
  },
  {
    icon: Route,
    iconSrc: '/Model endpoint administration.svg',
    title: 'Model endpoint administration',
    description:
      'Associate gateway configurations, routing references and request limits with the endpoints and clients they apply to.'
  },
  {
    icon: Cpu,
    iconSrc: '/AI infrastructure operations.svg',
    title: 'AI infrastructure operations',
    description:
      'Review request volumes, response statuses, latency observations and error records to support day-to-day operations.'
  }
];

export const BENEFITS = [
  {
    visual: 'catalog',
    points: [
      {
        title: 'Simplified API Administration',
        description:
          'Keep model API information and endpoint records organized in one accessible workspace.'
      },
      {
        title: 'Clear Access Oversight',
        description:
          'Maintain visibility into API client permissions, credential statuses and administrative activities.'
      }
    ]
  },
  {
    visual: 'access',
    points: [
      {
        title: 'Consistent Configuration Records',
        description:
          'Track gateway configuration versions, approval statuses and associated changes.'
      },
      {
        title: 'Organized Usage Insights',
        description:
          'Review recorded API activity and usage summaries across models, endpoints and clients.'
      }
    ]
  },
  {
    visual: 'gateway',
    points: [
      {
        title: 'Improved Operational Traceability',
        description:
          'Maintain administrative histories to review changes made to API configurations and access records.'
      },
      {
        title: 'Usage and performance reporting',
        description:
          'Summaries by model, endpoint, client and reporting period make recorded activity easy to read.'
      }
    ]
  },
  {
    visual: 'audit',
    points: [
      {
        title: 'Administrative accountability',
        description:
          'Credential administration and configuration changes are logged against the person who made them.'
      },
      {
        title: 'Better operational organization',
        description:
          'Role-based access gives administrators, API managers, engineers and auditors the views they need.'
      }
    ]
  }
];

export const PLANS = [
  {
    name: 'Starter',
    blurb: 'For small teams beginning to organize their model APIs.',
    monthlyPrice: '$49',
    yearlyPrice: '$39',
    features: [
      'Basic API administration',
      'Model and endpoint records',
      'Basic client management',
      'Essential reporting'
    ],
    featured: false
  },
  {
    name: 'Professional',
    blurb: 'For growing teams managing several endpoints and clients.',
    monthlyPrice: '$149',
    yearlyPrice: '$119',
    features: [
      'Expanded API administration',
      'Advanced client records',
      'Gateway configuration management',
      'Extended usage reporting'
    ],
    featured: true
  },
  {
    name: 'Enterprise',
    blurb: 'For organizations that need governance and custom requirements.',
    monthlyPrice: '$399',
    yearlyPrice: '$319',
    features: [
      'Organizational administration',
      'Advanced access controls',
      'Expanded governance capabilities',
      'Enterprise reporting',
      'Custom requirements'
    ],
    featured: false
  }
];

export const TESTIMONIALS = [
  {
    name: 'Marcus Vance',
    role: 'Head of AI Platform, Kinetix Cloud',
    quote:
      'Ravique gave our engineering teams a single structured registry for every LLM endpoint, client scope, and gateway configuration without spreadsheet sprawl.',
    avatar: '/Marcus Vance.svg'
  },
  {
    name: 'Elena Sato',
    role: 'VP of Infrastructure, VerveLabs',
    quote:
      'Credential metadata, environment ownership, and usage summaries now live in one clear workspace. Onboarding new API clients takes minutes instead of days.',
    avatar: '/Elena Sato.svg'
  },
  {
    name: 'Devon Brooks',
    role: 'Principal MLOps Architect, Northstar AI',
    quote:
      'Having gateway version approvals and audit trails alongside model endpoint records immediately improved accountability across our staging and production environments.',
    avatar: '/Devon Brooks.svg'
  },
  {
    name: 'Priya Nair',
    role: 'Director of Engineering, Helios Data',
    quote:
      'Ravique bridged the gap between model providers and internal product teams with clean reporting by endpoint, client, and reporting period.',
    avatar: '/Priya Nair.svg'
  }
];

export const FAQS = [
  {
    q: 'What is Ravique?',
    a: 'Ravique is a centralized platform for managing AI model APIs, endpoints and inference gateway configurations.'
  },
  {
    q: 'Which AI model providers can I manage with Ravique?',
    a: 'Ravique helps organize API and endpoint information from multiple model providers.'
  },
  {
    q: 'How does Ravique manage API access?',
    a: 'It provides API client management, credential records and access permissions.'
  },
  {
    q: 'Can I manage multiple AI model endpoints?',
    a: 'Yes. You can register and organize multiple endpoints, providers and environments.'
  },
  {
    q: 'Does Ravique provide API usage monitoring?',
    a: 'Yes. It provides request histories, usage summaries and performance reports.'
  },
  {
    q: 'Who can benefit from using Ravique?',
    a: 'AI engineers, MLOps teams, API administrators and enterprise infrastructure teams.'
  }
];

export const OFFICES = [
  {
    region: 'Sri Lanka office',
    entity: 'Ravique Innovations (Pvt) Ltd',
    address: '36, Flower Road, Colombo 07, Western Province, Sri Lanka',
    phone: '+94 11 555 0264',
    phoneHref: 'tel:+94115550264'
  },
  {
    region: 'USA office',
    entity: 'Ravique Innovations Inc.',
    address: '1160 Battery Street, San Francisco, CA 94111, USA',
    phone: '+1 202-555-0163',
    phoneHref: 'tel:+12025550163'
  }
];

export const FOOTER_COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About Ravique', href: '#about' },
      { label: 'Our Platform', href: '#platform' },
      { label: 'Contact', href: '#contact' },
      { label: 'Request a Demo', href: '#contact' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Use Cases', href: '#use-cases' },
      { label: 'Benefits', href: '#benefits' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' }
    ]
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
      { label: 'Cookie Policy', href: '#' }
    ]
  }
];

// Placeholders until the real profile URLs are available.
export const SOCIALS = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Facebook', href: 'https://www.facebook.com/ravique01' },
  { label: 'YouTube', href: 'https://www.youtube.com/@ravique01' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/ravique1/' },
  { label: 'X (Twitter)', href: '#' },
  { label: 'Medium', href: '#' },
  { label: 'Crunchbase', href: 'https://www.crunchbase.com/organization/ravique' },
  { label: 'F6S', href: 'https://www.f6s.com/ravique' }
];

// Icons re-exported for sections that need a few extras.
export const EXTRA_ICONS = { Boxes, Building2, ClipboardList, GitBranch, Network, Gauge };
