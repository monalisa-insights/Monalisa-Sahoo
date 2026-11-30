import type { AboutHighlight, ProfileInfo, SocialLink } from '@/types/portfolio';

export const PROFILE_DATA: ProfileInfo = {
  name: 'Monalisa Sahoo',
  title: 'Entry-Level Data Analyst',
  heroLabel: "HELLO, I'M",
  heroTagline:
    'I turn raw data into meaningful insights through Python, SQL, Excel, and data visualization.',
  objective:
    'An entry-level Data Analyst with skills in SQL, Excel, Python, data cleaning, data visualization, and exploratory data analysis. Interested in applying analytical and problem-solving capabilities to build dashboards, generate actionable business insights, and support data-driven decision-making.',
  location: 'Bangalore, Karnataka, India',
  email: 'Monalisasahoo404@gmail.com',
  phone: '+91 8260695104',
  resumeFileName: 'Monalisa_Sahoo_Resume.pdf',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/monalisa-sahoo-b150052a8',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/monalisa-insights',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:Monalisasahoo404@gmail.com',
    external: false,
  },
];

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    id: 'education',
    title: 'Bachelor of Science',
    subtitle: 'Sri Sri Jagannath Degree Mahavidyalaya (78%)',
  },
  {
    id: 'internship',
    title: 'Data Analyst Internship',
    subtitle: 'Gwing Sft Pvt Ltd (Remote)',
  },
  {
    id: 'projects',
    title: 'Four Featured Projects',
    subtitle: 'EDA, Credit Risk, Sales BI & HR Analytics',
  },
  {
    id: 'tools',
    title: 'Data Analytics and BI Tools',
    subtitle: 'Python, SQL, Excel, Power BI & Tableau',
  },
];
