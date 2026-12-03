export interface WorkExperience {
  id: string;
  company: string;
  shortCompany: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
}

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: 'costipro',
    company: 'Costipro Technologies Pvt. Ltd. | BONC Network',
    shortCompany: 'Costipro · BONC Network',
    role: 'Software Engineering Intern',
    period: 'July 2026 – Nov 2026',
    location: 'Remote',
    summary:
      'Built Python, FastAPI, and SQL Server backend services powering BrochureIQ, BONC Search AI, and the React/FastAPI Search AI Admin Dashboard.',
    bullets: [
      'Developed backend services for BONC Network’s AI platforms using Python, FastAPI, and SQL Server to power search and document extraction workflows.',
      'Engineered BrochureIQ’s extraction pipeline using Tesseract OCR, image processing, and Groq LLMs for structured data verification.',
      'Enhanced the BONC Search AI platform by improving query understanding, category handling, and backward compatibility for legacy search.',
      'Built a Search AI Admin Dashboard using React and FastAPI APIs for real-time search testing, configuration management, and admin control.',
    ],
  },
  {
    id: 'heal-bharat',
    company: 'Heal Bharat',
    shortCompany: 'Heal Bharat',
    role: 'Frontend Web Development Intern',
    period: 'Jan 2025 – Feb 2025',
    location: 'India',
    summary:
      'Developed responsive, interactive web applications prioritizing semantic structure, cross-browser compatibility, and dynamic UI state management.',
    bullets: [
      'Developed responsive, interactive web applications focusing on semantic structure, cross-browser compatibility, and dynamic UI state management.',
    ],
  },
];
