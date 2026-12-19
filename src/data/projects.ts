export type ProjectCategory =
  | 'Systems Development'
  | 'Cloud'
  | 'Cybersecurity'
  | 'AI';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  published?: boolean;
  slug: string;
  title: string;
  subtitle?: string;
  categoryLabel: string;
  filterCategory: ProjectCategory;
  featured: boolean;
  role: string;
  date: string;
  context: string;
  shortDescription: string;
  fullDescription: string[];
  technologies: string[];
  thumbnailUrl: string | null;
  screenshots: ProjectScreenshot[];
  problemStatement?: string;
  solution?: string;
  architectureNotes?: string;
  personalContributions?: string[];
  functionalityBreakdown?: {
    tested: string[];
    demonstrated: string[];
    proposed: string[];
  };
  challengesAndDecisions?: string[];
  limitationsAndScope?: string[];
  lessonsLearned?: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  documentationUrl: string | null;
}

const catalogue: ProjectItem[] = [
  {
    published: true,
    slug: 'ecotrack-mpumalanga',
    title: 'EcoTrack Mpumalanga',
    subtitle: 'Provincial Climate Change Information System',
    categoryLabel:
      'Systems Architecture · Environmental Technology · Information Systems',
    filterCategory: 'Systems Development',
    featured: true,
    role: 'System Architect',
    date: 'Final-Year Project',
    context:
      'University of Johannesburg final-year BCom Information Systems project developed by a nine-member multidisciplinary student team for a Mpumalanga Provincial Government use case.',
    shortDescription:
      'I worked as System Architect on a nine-person UJ team building a prototype for tracking climate projects, monitoring emissions and reporting progress across Mpumalanga.',
    fullDescription: [
      'EcoTrack Mpumalanga is a provincial climate change information system designed to centralise climate-related project information, support monitoring and improve coordination between participating organisations.',
      "As the team's System Architect, I contributed to the technical design of the platform and the translation of stakeholder requirements into a structured digital solution.",
    ],
    technologies: [
      'Systems Architecture',
      'Information Systems',
      'Real-Time Sensor Testing',
      'Technical Documentation',
    ],
    thumbnailUrl: '/projects/ecotrack/dashboard.webp',
    screenshots: [
      {src:'/projects/ecotrack/project-tracking.webp',alt:'KwaMhlanga Rural Water Supply task timeline and completion indicators',caption:'Track delivery. The project workspace separates weighted progress from completed tasks so a coordinator can see which work is overdue.'},
      {src:'/projects/ecotrack/sensor-trends.webp',alt:'24-hour chart comparing pollutant concentration and carbon dioxide mass flow',caption:'Investigate changes. The monitoring view plots readings over time so a reviewer can look beyond a single sensor alert.'},
      {src:'/projects/ecotrack/reporting.webp',alt:'Preview of a two-project portfolio performance report',caption:'Review the portfolio. The report brings project totals, budgets and disbursements together for a provincial review.'}
    ],
    problemStatement:
      'Climate-related project information is distributed across departments, municipalities and participating organisations, making centralised monitoring and reporting difficult.',
    solution:
      'A centralised platform designed to support climate project information management, monitoring and reporting across participating provincial stakeholders.',
    personalContributions: [
      'System architecture and structural planning across the nine-member team',
      'Technical planning and translation of stakeholder requirements into platform design',
      'Solution design balancing reporting needs with practical implementation scope',
      'Cross-team collaboration and technical alignment throughout delivery',
      'Preparation of user documentation to support system usability and handover',
    ],
    functionalityBreakdown: {
      tested: [
        'Testing of real-time sensor data ingestion and monitoring workflows',
      ],
      demonstrated: [
        'Core platform views and coordination workflows demonstrated using structured seed data where applicable',
      ],
      proposed: [
        'Broader inter-departmental rollout and extended provincial reporting integrations proposed as future system evolution',
      ],
    },
    challengesAndDecisions: [
      'Aligning nine team members around a coherent system architecture while balancing academic timelines and provincial stakeholder requirements.',
      'Separating validated real-time sensor data tests from seed-data demonstrations to communicate system readiness transparently.',
    ],
    limitationsAndScope: [
      'Academic final-year prototype developed within a university project scope rather than a full provincial production deployment.',
      'Demonstrated workflows outside sensor testing relied on representative seed data rather than live municipal production feeds.',
    ],
    lessonsLearned: [
      'Translating public-sector coordination requirements into clean system boundaries requires sustained stakeholder clarity and thorough documentation.',
      'Architectural decisions must stay grounded in verifiable, testable components rather than over-scoped assumptions.',
    ],
    githubUrl: null,
    liveUrl: null,
    documentationUrl: null,
  },
  {
    slug: 'three-tier-cloud-application',
    title: 'Three-Tier Cloud Application',
    categoryLabel: 'Cloud Architecture',
    filterCategory: 'Cloud',
    featured: false,
    role: 'Cloud Builder',
    date: 'Cloud Architecture Project',
    context:
      'Practical cloud architecture implementation focused on separating presentation, application, and data layers across cloud infrastructure.',
    shortDescription:
      'Multi-tier application architecture and cloud infrastructure.',
    fullDescription: [
      'A practical cloud project exploring how multi-tier application architecture separates responsibilities across presentation, application logic, and data storage layers.',
    ],
    technologies: ['Cloud Infrastructure', 'Multi-Tier Architecture', 'Networking'],
    thumbnailUrl: null,
    screenshots: [],
    problemStatement:
      'Understanding how to structure cloud workloads with clear network boundaries and separation of concerns between application tiers.',
    solution:
      'Designed and structured a three-tier cloud architecture separating front-facing access, application processing, and underlying data persistence.',
    limitationsAndScope: [
      'Built as a focused cloud architecture learning and implementation project.',
    ],
    githubUrl: null,
    liveUrl: null,
    documentationUrl: null,
  },
  {
    slug: 'serverless-application',
    title: 'Serverless Application',
    categoryLabel: 'Cloud Development',
    filterCategory: 'Cloud',
    featured: false,
    role: 'Cloud Developer',
    date: 'Cloud Development Project',
    context:
      'Cloud development exploration centred on serverless compute patterns and event-driven execution.',
    shortDescription:
      'Serverless architecture and event-driven application development.',
    fullDescription: [
      'An exploration of serverless application development, focusing on event-driven execution models and managed cloud services without managing underlying server infrastructure.',
    ],
    technologies: ['Serverless Computing', 'Event-Driven Architecture', 'Cloud'],
    thumbnailUrl: null,
    screenshots: [],
    problemStatement:
      'Evaluating how event-driven serverless architectures simplify operational overhead for modular application workflows.',
    solution:
      'Structured an event-driven serverless application pattern using managed cloud execution primitives.',
    limitationsAndScope: [
      'Personal cloud development project exploring serverless architectural trade-offs.',
    ],
    githubUrl: null,
    liveUrl: null,
    documentationUrl: null,
  },
  {
    slug: 'cybersecurity-portfolio',
    title: 'Cybersecurity Portfolio',
    categoryLabel: 'Cybersecurity',
    filterCategory: 'Cybersecurity',
    featured: false,
    role: 'Cybersecurity Intern & Learner',
    date: '2026',
    context:
      'Practical defensive security learning, documented exercises, and technical development conducted alongside cybersecurity study and internship experience.',
    shortDescription:
      'Practical security learning, documented exercises and technical development.',
    fullDescription: [
      'A structured collection of practical cybersecurity learning, documented defensive exercises, and technical notes built to reinforce foundational security principles.',
    ],
    technologies: [
      'Cybersecurity',
      'Identity & Access Management',
      'Cloud Security',
      'Technical Documentation',
    ],
    thumbnailUrl: null,
    screenshots: [],
    problemStatement:
      'Bridging theoretical security concepts with consistent, documented hands-on practice.',
    solution:
      'Maintained a disciplined technical journal and set of practical exercises covering defensive principles, access control, and security workflows.',
    limitationsAndScope: [
      'Ongoing learning repository and technical documentation portfolio.',
    ],
    githubUrl: null,
    liveUrl: null,
    documentationUrl: null,
  },
  {
    slug: 'clinic-flow-copilot',
    title: 'Clinic Flow Copilot',
    categoryLabel: 'Artificial Intelligence',
    filterCategory: 'AI',
    featured: false,
    role: 'Team Contributor',
    date: 'October 2026',
    context:
      'Collaborative Vodacom Hackathon concept exploring AI-assisted healthcare navigation and patient flow.',
    shortDescription:
      'A collaborative hackathon concept exploring AI-assisted healthcare navigation and patient flow.',
    fullDescription: [
      'Developed collaboratively during the October 2026 Vodacom Hackathon, Clinic Flow Copilot explored how AI-assisted navigation and analytics can support clearer patient flow in healthcare environments.',
    ],
    technologies: ['Artificial Intelligence', 'Amazon QuickSight', 'Analytics'],
    thumbnailUrl: null,
    screenshots: [],
    problemStatement:
      'Exploring ways to improve healthcare navigation visibility and reduce friction across patient flow stages.',
    solution:
      'A collaborative hackathon prototype combining AI-assisted healthcare navigation concepts with operational visibility through Amazon QuickSight.',
    limitationsAndScope: [
      'Hackathon prototype developed within a time-boxed collaborative event rather than a clinical production system.',
    ],
    githubUrl: null,
    liveUrl: null,
    documentationUrl: null,
  },
];

export const projects = catalogue.filter(p => p.published === true);

export const flagshipProject =
  projects.find((project) => project.featured) ?? projects[0];

export const supportingProjects = projects.filter((project) => !project.featured);

export const projectFilterCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Cloud',
  'Cybersecurity',
  'AI',
  'Systems Development',
];
