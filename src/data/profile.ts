export interface ProfileConfig {
  fullName: string;
  firstName: string;
  lastName: string;
  brandName: string;
  location: string;
  availability: string;
  tagline: string;
  heroTopLeft: string;
  heroTopRightLine1: string;
  heroTopRightLine2: string;
  heroEyebrow: string;
  heroVideoUrl: string;
  heroVideoFallbackUrl: string;
  /** Replace with local portrait path e.g. '/portraits/thando-mashele.jpg' once supplied */
  portraitUrl: string | null;
  portraitAlt: string;
  /** Set verified public contact details when ready for publication */
  contact: {
    email: string | null;
    linkedinUrl: string | null;
    githubUrl: string | null;
    cvUrl: string | null;
    mwrJournalUrl: string | null;
  };
  seo: {
    siteUrl: string | null;
    defaultTitle: string;
    defaultDescription: string;
  };
}

export const profile: ProfileConfig = {
  fullName: 'Thandolwami Mashele',
  firstName: 'Thandolwami',
  lastName: 'Mashele.',
  brandName: 'Thandolwami Mashele',
  location: 'South Africa',
  availability: 'Open to opportunities.',
  tagline: 'Building secure, intelligent digital systems.',
  heroTopLeft:
    'BCom Information Systems (Cum Laude) · University of Johannesburg',
  heroTopRightLine1: 'Based in South Africa.',
  heroTopRightLine2: 'Open to opportunities.',
  heroEyebrow: 'CLOUD · AI · CYBERSECURITY',
  heroVideoUrl: '/videos/hero-loop.mp4',
  heroVideoFallbackUrl:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4',
  portraitUrl: null,
  portraitAlt: 'Portrait of Thandolwami Mashele',
  contact: {
    email: 'cmashele85@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/thandolwami-mashele/',
    githubUrl: 'https://github.com/ThandoMashele',
    cvUrl: null,
    mwrJournalUrl: null,
  },
  seo: {
    siteUrl: null,
    defaultTitle: 'Thandolwami Mashele | Cloud, AI & Cybersecurity',
    defaultDescription:
      'Explore the portfolio of Thandolwami Mashele, a BCom Information Systems (Cum Laude) graduate with experience and interests in cloud computing, cybersecurity, artificial intelligence and systems architecture.',
  },
};

export const homepageAboutCopy = {
  label: '01 / ABOUT ME',
  heading: 'Where business meets technology.',
  paragraphs: [
    "I'm Thandolwami Mashele, a BCom Information Systems (Cum Laude) graduate from the University of Johannesburg with a particular interest in cloud computing, artificial intelligence and cybersecurity.",
    'I enjoy understanding how organisations work and translating real-world challenges into practical digital solutions.',
    "My experience spans systems architecture, cloud projects, cybersecurity and collaborative software development. I'm particularly interested in how emerging technologies can be built, deployed and secured responsibly.",
  ],
  ctaLabel: 'More about me',
  ctaHref: '/about',
};

export const homepageContactCopy = {
  label: '06 / CONTACT',
  heading: "Let's connect.",
  supportingCopy:
    "I'm open to graduate opportunities, technical collaborations and conversations about cloud computing, cybersecurity and AI.",
};
