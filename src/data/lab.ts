export type LabCategory =
  | 'Creative Development'
  | 'Artificial Intelligence'
  | 'Cloud'
  | 'Security'
  | 'Experiments';

export type LabStatus = 'Live' | 'In Progress' | 'Prototype' | 'Archived';

export interface LabExperiment {
  slug: string;
  title: string;
  description: string;
  category: LabCategory;
  status: LabStatus;
  previewImage: string | null;
  stack: string[];
  date: string;
  repositoryUrl: string | null;
  liveUrl: string | null;
  notes?: string[];
}

export const labCategories: Array<'All' | LabCategory> = [
  'All',
  'Creative Development',
  'Artificial Intelligence',
  'Cloud',
  'Security',
  'Experiments',
];

/**
 * Add verified experiments here as they are built.
 * Left empty intentionally so no fictional experiments are presented.
 */
export const labExperiments: LabExperiment[] = [];

export const labEmptyState = {
  heading: 'Experiments in progress.',
  description:
    "I'm currently exploring new ideas across cloud computing, artificial intelligence and interactive development. New experiments will appear here as they take shape.",
};
