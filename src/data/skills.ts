import type { SkillCategory, SoftSkill } from '@/types/portfolio';

export const TECHNICAL_SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-libraries',
    title: 'Programming & Libraries',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Java', iconKey: 'java' },
      { name: 'Pandas', iconKey: 'pandas' },
      { name: 'NumPy', iconKey: 'numpy' },
    ],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    skills: [
      {
        name: 'SQL',
        iconKey: 'sql',
        subLabel: 'SELECT, JOIN, GROUP BY, Filtering, Aggregations',
      },
      {
        name: 'Microsoft Excel',
        iconKey: 'excel',
        subLabel: 'Pivot Tables, XLOOKUP, Charts',
      },
      { name: 'Google Sheets', iconKey: 'google-sheets' },
    ],
  },
  {
    id: 'bi-visualization',
    title: 'BI & Visualization',
    skills: [
      { name: 'Power BI', iconKey: 'power-bi' },
      { name: 'Tableau', iconKey: 'tableau' },
      { name: 'Matplotlib', iconKey: 'matplotlib' },
      { name: 'Seaborn', iconKey: 'seaborn' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MongoDB', iconKey: 'mongodb' },
    ],
  },
  {
    id: 'etl-version-control',
    title: 'ETL & Version Control',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
    ],
  },
];

export const ANALYTICAL_CAPABILITIES: string[] = [
  'Data Cleaning',
  'Data Validation',
  'Descriptive Statistics',
  'Trend Analysis',
  'KPI Tracking',
  'Dashboard Development',
  'Reporting',
  'Basic ETL Concepts',
  'Data Visualization',
];

export const SOFT_SKILLS: SoftSkill[] = [
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description:
      'Structuring ambiguous business questions into clear analytical workflows.',
  },
  {
    id: 'team-collaboration',
    title: 'Team Collaboration',
    description:
      'Partnering across teams to align data definitions, metrics, and reporting needs.',
  },
  {
    id: 'analytical-thinking',
    title: 'Analytical Thinking',
    description:
      'Investigating patterns, anomalies, and root causes from raw datasets.',
  },
  {
    id: 'communication',
    title: 'Communication',
    description:
      'Translating quantitative findings into clear dashboards and stakeholder insights.',
  },
  {
    id: 'adaptability',
    title: 'Adaptability',
    description:
      'Learning new tools, schemas, and domain metrics across varied datasets.',
  },
];
