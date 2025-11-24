import { Experience, Project, Skill, SocialLink, Education } from './types';

export const ABOUT_ME = `
  Recent Economics and Political Science graduate with a passion for applying economic tools to solve real-world problems. 
  I combine a strong academic foundation in quantitative methods and policy analysis with practical internship experience in financial processes. 
  Eager to launch a career in data analysis where I can leverage my skills in R, Stata, and financial reporting.
`;

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: 1,
    role: "Student Internship – Financial Resources Area",
    company: "Pontificia Universidad Javeriana",
    period: "Oct 2023 – May 2024",
    description: [
      "Managed supplier invoices, payroll deductions, and employee benefits.",
      "Processed advance reimbursements and reconciled accounts.",
      "Prepared income and performance reports for banking, digital platform, and cash operations.",
      "Developed performance indicators and supported process documentation.",
      "Identified and resolved discrepancies in unknown payments."
    ]
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    id: 1,
    degree: "BSc in Economics",
    school: "Pontificia Universidad Javeriana, Cali",
    period: "Jan 2019 – May 2025",
    description: "Completed coursework in economic theory, public policy, and quantitative methods."
  },
  {
    id: 2,
    degree: "BSc in Political Science",
    school: "Pontificia Universidad Javeriana, Cali",
    period: "Jul 2017 – May 2025",
    description: "Completed studies before transitioning fully to Economics."
  }
];

// Keeping placeholder projects as requested
export const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: "Economic Policy Analysis",
    description: "A comprehensive analysis of fiscal policy impacts on local markets using statistical modeling and historical data trends.",
    technologies: ["RStudio", "Stata", "Data Viz"],
    imageUrl: "https://picsum.photos/600/400?random=4",
    link: "#"
  },
  {
    id: 2,
    title: "Financial Reporting Dashboard",
    description: "Automated financial reporting system designed to track KPIs and visualize cash flow operations for better decision making.",
    technologies: ["Excel", "PowerBI", "SQL"],
    imageUrl: "https://picsum.photos/600/400?random=5",
    link: "#"
  },
  {
    id: 3,
    title: "Social Data Research",
    description: "Research project focusing on inequality metrics, utilizing large social datasets to identify key correlation factors.",
    technologies: ["Python", "Pandas", "Matplotlib"],
    imageUrl: "https://picsum.photos/600/400?random=6",
    link: "#"
  }
];

export const SKILLS_DATA: Skill[] = [
  { name: "RStudio", level: 90, category: "Technical" },
  { name: "Stata", level: 85, category: "Technical" },
  { name: "Economic Analysis", level: 90, category: "Technical" },
  { name: "Microsoft Office", level: 95, category: "Tools" },
  { name: "Financial Reporting", level: 80, category: "Technical" },
  { name: "Spanish (Native)", level: 100, category: "Languages" },
  { name: "English (B2)", level: 75, category: "Languages" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/johngregoryd", icon: "Linkedin", label: "johngregoryd" },
  { platform: "Email", url: "mailto:duranjohngregory@gmail.com", icon: "Mail", label: "duranjohngregory@gmail.com" },
  { platform: "Phone", url: "tel:+573196917257", icon: "Phone", label: "+57 319 6917257" },
];

export const RESUME_CONTEXT = `
About Me:
${ABOUT_ME}

Experience:
${EXPERIENCE_DATA.map(exp => `
- Role: ${exp.role}
- Company: ${exp.company}
- Period: ${exp.period}
- Description:
${exp.description.map(d => `  * ${d}`).join('\n')}
`).join('\n')}

Education:
${EDUCATION_DATA.map(edu => `
- Degree: ${edu.degree}
- School: ${edu.school}
- Period: ${edu.period}
- Description: ${edu.description}
`).join('\n')}

Projects:
${PROJECTS_DATA.map(proj => `
- Title: ${proj.title}
- Description: ${proj.description}
- Technologies: ${proj.technologies.join(', ')}
`).join('\n')}

Skills:
${SKILLS_DATA.map(skill => `- ${skill.name} (${skill.level}%)`).join('\n')}

Contact:
${SOCIAL_LINKS.map(link => `- ${link.platform}: ${link.label || link.url}`).join('\n')}
`;