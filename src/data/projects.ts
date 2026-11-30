import type { ProjectItem } from '@/types/portfolio';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'gurgaon-real-estate',
    number: '01',
    title: 'Gurgaon Real Estate Data Analysis',
    category: 'Exploratory Data Analysis',
    shortDescription:
      'An end-to-end exploratory data analysis project involving real estate data cleaning, feature engineering, and statistical analysis.',
    technologies: ['python', 'pandas', 'seaborn', 'matplotlib'],
    technologyLabels: ['Python', 'Pandas', 'Seaborn', 'Matplotlib'],
    analyticalObjective:
      'Uncover key market valuation drivers across property prices, localities, BHK configurations, RERA status, and builder tiers.',
    keyContributions: [
      'Developed an end-to-end EDA workflow.',
      'Cleaned and prepared real estate datasets.',
      'Created a Rate per Square Foot feature.',
      'Analyzed property prices across different localities.',
      'Examined BHK configurations.',
      'Analyzed RERA status and builder tiers.',
      'Investigated key property valuation drivers.',
    ],
    recommendedPresentation:
      'A data exploration case study with property price distributions, locality comparisons, and analytical visualizations.',
  },
  {
    id: 'flipkart-sales-dashboard',
    number: '02',
    title: 'Flipkart Sales Analysis Dashboard',
    category: 'Business Intelligence',
    shortDescription:
      'An interactive business intelligence dashboard developed to analyze sales performance, revenue, profitability, and customer segmentation.',
    technologies: ['power-bi', 'power-query', 'dax'],
    technologyLabels: ['Power BI', 'Power Query', 'DAX'],
    analyticalObjective:
      'Enable dynamic time-based reporting and product profitability analysis across revenue, sales volume, customer segments, and regional KPIs.',
    keyContributions: [
      'Developed an interactive Power BI dashboard.',
      'Performed data transformation using Power Query.',
      'Created custom DAX measures.',
      'Analyzed revenue and sales volume.',
      'Examined profit margins.',
      'Analyzed customer segmentation.',
      'Evaluated regional KPIs.',
      'Supported time-based reporting and product profitability analysis.',
    ],
    recommendedPresentation:
      'A dashboard-focused case study with sales KPIs, regional performance, revenue trends, and product profitability visuals.',
  },
  {
    id: 'bank-loan-credit-risk',
    number: '03',
    title: 'Bank Loan and Credit Risk Analysis',
    category: 'Financial Analytics',
    shortDescription:
      'An analytical project focused on evaluating banking loan portfolios, identifying high-risk borrowers, and understanding loan default patterns.',
    technologies: ['python', 'sql', 'excel', 'power-bi'],
    technologyLabels: ['Python', 'SQL', 'Excel', 'Power BI'],
    analyticalObjective:
      'Support data-driven credit risk assessment and loan portfolio performance monitoring by profiling borrower risk and default patterns.',
    keyContributions: [
      'Analyzed bank loan datasets.',
      'Used Python and SQL for data analysis.',
      'Examined loan default patterns.',
      'Identified high-risk borrower segments.',
      'Developed interactive dashboards.',
      'Evaluated loan portfolio performance.',
      'Supported data-driven credit risk assessment.',
    ],
    recommendedPresentation:
      'A financial analytics case study featuring loan distribution, default patterns, borrower risk categories, and portfolio insights.',
  },
  {
    id: 'hr-analytics-attrition',
    number: '04',
    title: 'HR Analytics and Employee Attrition Dashboard',
    category: 'People Analytics',
    shortDescription:
      'An interactive HR analytics dashboard designed to evaluate workforce demographics, employee attrition, job satisfaction, and workforce performance.',
    technologies: ['excel', 'sql', 'power-bi'],
    technologyLabels: ['Excel', 'SQL', 'Power BI'],
    analyticalObjective:
      'Identify employee turnover patterns and support data-driven HR decision-making across demographics, satisfaction, and performance.',
    keyContributions: [
      'Developed an interactive HR analytics dashboard.',
      'Analyzed employee demographics.',
      'Examined attrition trends.',
      'Evaluated job satisfaction.',
      'Analyzed workforce performance.',
      'Identified employee turnover patterns.',
      'Presented insights supporting data-driven HR decisions.',
    ],
    recommendedPresentation:
      'An HR dashboard case study featuring workforce composition, attrition analysis, job satisfaction, and employee trends.',
  },
];
