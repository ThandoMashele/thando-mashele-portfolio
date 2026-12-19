export interface ExperienceEntry {
  id: string;
  date: string;
  organisation: string;
  role: string;
  engagementType: string;
  description: string;
  highlights?: string[];
  repositoryUrl?: string | null;
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'bitventure-2026',
    date: 'December 2026',
    organisation: 'Bitventure',
    role: 'Data Validation Project',
    engagementType: 'Short-Term Engagement',
    description:
      'Short-term data validation engagement involving university residence applications, reviewing submitted documentation, checking compliance and recording information accurately using spreadsheets and the application platform.',
    highlights: [
      'Reviewed submitted applicant documentation against compliance criteria',
      'Recorded and reconciled structured application records across spreadsheets and the application platform',
      'Maintained high process accuracy and attention to data quality under operational deadlines',
    ],
  },
  {
    id: 'vodacom-hackathon-2026',
    date: 'October 2026',
    organisation: 'Vodacom Hackathon',
    role: 'Clinic Flow Copilot',
    engagementType: 'Collaborative Hackathon',
    description:
      'Collaborative hackathon project exploring an AI-assisted healthcare navigation and patient flow solution, incorporating analytics exploration with Amazon QuickSight.',
    highlights: [
      'Collaborated on solution framing for AI-assisted healthcare navigation',
      'Explored operational data visualisation using Amazon QuickSight',
    ],
  },
  {
    id: 'mwr-internship-2026',
    date: 'March 2026 – July 2026',
    organisation: 'MWR',
    role: 'Cybersecurity Internship',
    engagementType: 'Internship',
    description:
      'Practical cybersecurity internship focused on hands-on security learning, defensive concepts and structured technical documentation.',
    highlights: [
      'Documented practical cybersecurity exercises and technical learnings',
      'Applied defensive security principles across structured lab and learning environments',
    ],
    repositoryUrl: null,
  },
];

export interface JourneyPreviewItem {
  id: string;
  date: string;
  organisation: string;
  role: string;
  description: string;
}

export const homepageJourneyItems: JourneyPreviewItem[] = [
  {
    id: 'journey-bitventure',
    date: 'December 2026',
    organisation: 'Bitventure',
    role: 'Data Validation Project',
    description:
      'Short-term data validation engagement reviewing university residence application documentation, checking compliance and maintaining accurate records.',
  },
  {
    id: 'journey-vodacom',
    date: 'October 2026',
    organisation: 'Vodacom Hackathon',
    role: 'Clinic Flow Copilot',
    description:
      'Collaborative hackathon concept exploring AI-assisted healthcare navigation and patient flow, including Amazon QuickSight analytics.',
  },
  {
    id: 'journey-mwr',
    date: 'March 2026 – July 2026',
    organisation: 'MWR',
    role: 'Cybersecurity Internship',
    description:
      'Hands-on cybersecurity learning, defensive security fundamentals and structured technical documentation.',
  },
  {
    id: 'journey-uj',
    date: 'Graduate & Honours Admission',
    organisation: 'University of Johannesburg',
    role: 'BCom Information Systems',
    description:
      'BCom Information Systems graduate with admission into Honours in Information Systems.',
  },
];
