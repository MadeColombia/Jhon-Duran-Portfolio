import { Experience, Project, Skill, SocialLink } from './types';

export const ABOUT_ME = `
  I am a passionate Data Analyst with over 5 years of experience transforming raw data into actionable insights. 
  My expertise lies in statistical analysis, data visualization, and machine learning. 
  I bridge the gap between technical data complexity and business strategy, ensuring stakeholders 
  make informed decisions based on solid evidence.
`;

export const RESUME_CONTEXT = `
  Name: John Gregory Duran
  Role: Senior Data Analyst
  Summary: ${ABOUT_ME}
  
  Skills: 
  - Python (Pandas, NumPy, Scikit-learn)
  - SQL (PostgreSQL, BigQuery)
  - Data Visualization (Tableau, PowerBI, D3.js)
  - Cloud (AWS S3, Redshift, Google Cloud Platform)
  - Statistical Analysis & A/B Testing
  
  Experience:
  1. Senior Data Analyst at FinTech Solutions (2021 - Present)
     - Led a team of 4 analysts to optimize customer retention strategies, reducing churn by 15%.
     - Developed automated ETL pipelines using Python and Airflow.
     - Created executive dashboards in Tableau for real-time KPI monitoring.
     
  2. Data Analyst at Retail Giants Inc. (2018 - 2021)
     - Analyzed sales data to identify seasonal trends, improving inventory turnover by 20%.
     - Conducted A/B testing on website layouts to enhance user conversion rates.
     - SQL optimization for large-scale datasets (10TB+).
     
  Projects:
  - Customer Churn Prediction Model (Python, XGBoost): Achieved 85% accuracy in predicting at-risk customers.
  - Real-time Sales Dashboard (React, D3.js, Firebase): A bespoke dashboard for monitoring global sales performance.
  - Market Basket Analysis (R, Apriori Algorithm): Uncovered product association rules to drive cross-selling strategies.
  
  Education:
  - B.S. Statistics, University of California, Berkeley
  - Google Data Analytics Professional Certificate
`;

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 1,
    role: "Senior Data Analyst",
    company: "FinTech Solutions",
    period: "2021 - Present",
    description: [
      "Spearheaded a machine learning initiative to predict credit risk, reducing default rates by 12%.",
      "Automated reporting processes using Python, saving 20+ hours of manual work weekly.",
      "Mentored junior analysts and established best practices for SQL code reviews."
    ]
  },
  {
    id: 2,
    role: "Data Analyst",
    company: "Retail Giants Inc.",
    period: "2018 - 2021",
    description: [
      "Designed and maintained Tableau dashboards used by C-level executives.",
      "Performed deep-dive analysis on marketing campaign performance, optimizing ad spend by 15%.",
      "Collaborated with engineering to implement tracking events for granular user behavior analysis."
    ]
  },
  {
    id: 3,
    role: "Junior Analyst",
    company: "StartUp Data",
    period: "2016 - 2018",
    description: [
      "Cleaned and preprocessed large datasets for downstream analysis.",
      "Assisted in the migration of on-premise databases to AWS Cloud.",
      "Generated ad-hoc reports for sales and operations teams."
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "Customer Churn Predictor",
    description: "A machine learning model built with Python and Scikit-learn to identify high-risk customers. Integrated into the CRM to trigger automated retention offers.",
    technologies: ["Python", "XGBoost", "Flask", "Docker"],
    imageUrl: "https://picsum.photos/600/400?random=1",
    link: "#"
  },
  {
    id: 2,
    title: "Global Sales Dashboard",
    description: "Interactive Tableau dashboard visualizing sales performance across 12 regions. Features drill-down capabilities and real-time data connections.",
    technologies: ["Tableau", "SQL", "Snowflake"],
    imageUrl: "https://picsum.photos/600/400?random=2",
    link: "#"
  },
  {
    id: 3,
    title: "E-commerce ETL Pipeline",
    description: "Automated data pipeline orchestrated with Airflow to extract data from Shopify API, transform it using DBT, and load it into BigQuery.",
    technologies: ["Python", "Airflow", "DBT", "BigQuery"],
    imageUrl: "https://picsum.photos/600/400?random=3",
    link: "#"
  }
];

export const SKILLS_DATA: Skill[] = [
  { name: "Python", level: 95, category: "Technical" },
  { name: "SQL", level: 90, category: "Technical" },
  { name: "Tableau", level: 85, category: "Tools" },
  { name: "Machine Learning", level: 75, category: "Technical" },
  { name: "React/JS", level: 60, category: "Technical" },
  { name: "Communication", level: 90, category: "Soft" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com", icon: "Github" },
  { platform: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
  { platform: "Twitter", url: "https://twitter.com", icon: "Twitter" },
  { platform: "Email", url: "mailto:john.doe@example.com", icon: "Mail" },
];
