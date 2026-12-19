export interface NavItem {
  label: string;
  href: string;
  isExternalIndicator?: boolean;
}

export const primaryNavLinks: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Lab', href: '/lab' },
  { label: 'Contact', href: '/contact', isExternalIndicator: true },
];
