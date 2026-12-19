export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  status: 'Completed' | 'Admitted / Upcoming';
  description: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  dateEarned: string;
  verificationUrl?: string;
}

export const educationEntries: EducationEntry[] = [
  {
    id: 'uj-honours',
    institution: 'University of Johannesburg',
    qualification: 'Honours in Information Systems',
    status: 'Admitted / Upcoming',
    description:
      'Admitted to postgraduate Honours studies in Information Systems, deepening research and architectural focus across secure digital systems.',
  },
  {
    id: 'uj-undergraduate',
    institution: 'University of Johannesburg',
    qualification: 'Undergraduate Qualification in Information Systems',
    status: 'Completed',
    description:
      'Completed undergraduate studies combining business foundations, systems analysis, database design, software development and information systems architecture.',
  },
];

/**
 * Only add earned certifications here once officially verified.
 * Empty array ensures no unverified certification badges are ever displayed.
 */
export const completedCertifications: CertificationEntry[] = [];

export const ongoingLearningFocus: string[] = [
  'Cloud infrastructure and serverless architecture',
  'Identity and access management and cloud security',
  'AI systems architecture and security',
];
