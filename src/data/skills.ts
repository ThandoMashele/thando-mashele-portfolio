export interface ExpertisePillar {
  number: string;
  title: string;
  description: string;
  focusAreas: string[];
}

export interface ToolkitCategory {
  category: string;
  items: string[];
}

export const expertisePillars: ExpertisePillar[] = [
  {
    number: '01',
    title: 'Cloud Computing',
    description:
      'Cloud infrastructure, cloud architecture, networking, serverless computing and infrastructure management.',
    focusAreas: [
      'Cloud Infrastructure',
      'Multi-Tier Architecture',
      'Networking',
      'Serverless Computing',
    ],
  },
  {
    number: '02',
    title: 'Cybersecurity',
    description:
      'Identity and access management, cloud security, defensive security principles and practical cybersecurity learning.',
    focusAreas: [
      'Identity & Access Management',
      'Cloud Security',
      'Defensive Security Principles',
      'Technical Documentation',
    ],
  },
  {
    number: '03',
    title: 'Artificial Intelligence',
    description:
      'AI-assisted applications, intelligent workflows, emerging technologies and the security of AI systems.',
    focusAreas: [
      'AI-Assisted Applications',
      'Intelligent Workflows',
      'Amazon QuickSight',
      'AI Systems Security',
    ],
  },
  {
    number: '04',
    title: 'Systems Development',
    description:
      'Systems analysis, solution architecture, application development, database design and business requirements.',
    focusAreas: [
      'Systems Analysis',
      'Solution Architecture',
      'Database Design',
      'Business Requirements',
    ],
  },
];

export const technicalToolkit: ToolkitCategory[] = [
  {
    category: 'Cloud Platforms',
    items: ['Cloud Infrastructure', 'Serverless Architecture', 'Multi-Tier Workloads'],
  },
  {
    category: 'Programming & Development',
    items: ['TypeScript', 'JavaScript', 'Web Application Development'],
  },
  {
    category: 'Databases',
    items: ['Database Design', 'Relational Data Modelling', 'Structured Data Validation'],
  },
  {
    category: 'Networking',
    items: ['Cloud Networking Fundamentals', 'Tier Isolation', 'Access Control'],
  },
  {
    category: 'Cybersecurity',
    items: [
      'Identity & Access Management',
      'Defensive Security Principles',
      'Security Documentation',
    ],
  },
  {
    category: 'Development Tools',
    items: ['Git', 'Spreadsheets & Compliance Tooling', 'Technical Documentation'],
  },
  {
    category: 'AI & Analytics',
    items: ['Amazon QuickSight', 'AI-Assisted Workflow Concepts', 'Sensor Data Monitoring'],
  },
];
