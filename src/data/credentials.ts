export interface SkillCategory {
  label: string;
  items: string[];
}

export interface LeadershipRole {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
}

export const TECHNICAL_SKILLS: SkillCategory[] = [
  {
    label: 'Languages',
    items: ['C++', 'Python', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    label: 'Frontend',
    items: ['React.js', 'Tailwind CSS', 'DOM Manipulation'],
  },
  {
    label: 'Backend & Databases',
    items: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'MongoDB',
      'SQL Server',
      'MySQL',
      'Socket.io',
      'RESTful API Design',
    ],
  },
  {
    label: 'Applied AI & Search',
    items: [
      'Groq LLMs',
      'FAISS',
      'Sentence-Transformers',
      'PyMuPDF',
      'Tesseract OCR',
      'ONNX rembg',
    ],
  },
  {
    label: 'Core & Tools',
    items: [
      'Git',
      'GitHub',
      'Linux (Ubuntu)',
      'Nginx',
      'JWT',
      'OAuth 2.0',
      'Postman',
      'Data Structures & Algorithms',
    ],
  },
];

export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    id: 'gemini-ambassador',
    role: 'Google Gemini Student Ambassador',
    organization: 'Mandsaur University',
    period: 'April 2026 – Sept 2026',
    description:
      'Promoted AI advocacy by facilitating interactive online sessions and prompt-writing challenges for students, successfully achieving “The Architect (Gold)” tier.',
  },
  {
    id: 'gfg-design-head',
    role: 'GeeksforGeeks – Design & Creative Head (Campus Mantri Team)',
    organization: 'Mandsaur University',
    period: 'August 2025 – May 2026',
    description:
      'Spearheaded visual branding and graphic design for coding contests and technical workshops using Figma and Canva to drive student participation.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'gate-2026',
    title: 'GATE 2026 Qualified (CS)',
    description:
      'Successfully qualified the Graduate Aptitude Test in Engineering (GATE) in Computer Science and Engineering.',
  },
  {
    id: 'gcp-arcade',
    title: 'Google Cloud “Arcade Legend”',
    description:
      'Achieved “Arcade Legend” status by completing advanced hands-on labs covering cloud infrastructure, serverless computing, and GCP deployment.',
  },
  {
    id: 'leetcode-dsa',
    title: 'Algorithmic Problem Solving',
    description: 'Solved 300+ DSA problems in C++ on LeetCode.',
  },
];
