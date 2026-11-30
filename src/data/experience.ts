import type { EducationItem, WorkExperienceItem } from '@/types/portfolio';

export const EXPERIENCE_DATA: WorkExperienceItem[] = [
  {
    id: 'gwing-intern',
    role: 'Data Analyst Intern',
    company: 'Gwing Sft Pvt Ltd',
    workMode: 'Remote',
    duration: 'August 2026 – November 2026',
    responsibilities: [
      'Cleaned, transformed, and validated datasets using Python, Pandas, and NumPy, ensuring reliable datasets for analysis.',
      'Developed analytical workflows using Python, Pandas, and NumPy to identify trends, patterns, and anomalies.',
      'Created interactive data visualizations and analytical reports using Matplotlib and Seaborn to present KPIs and business insights.',
    ],
    achievements: [
      {
        id: 'data-quality',
        value: 30,
        suffix: '%',
        description: 'Improvement in data quality and accuracy.',
      },
      {
        id: 'manual-reduction',
        value: 35,
        suffix: '%',
        description: 'Reduction in manual data-processing efforts.',
      },
      {
        id: 'reporting-clarity',
        value: 20,
        suffix: '%',
        description:
          'Improvement in reporting clarity and stakeholder decision-making efficiency.',
      },
    ],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'bsc',
    degree: 'Bachelor of Science',
    institution: 'Sri Sri Jagannath Degree Mahavidyalaya',
    location: 'Kendrapada, Odisha',
    duration: '2020–2023',
    scoreLabel: 'Percentage',
    scoreValue: '78%',
  },
];
