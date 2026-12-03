export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'twitter';
  label: string;
  category: string;
  handle: string;
  display: string;
  url: string;
  cta: string;
}

export interface EducationInfo {
  institution: string;
  degree: string;
  shortDegree: string;
  period: string;
  location: string;
  gpa: string;
}

export interface ProfileData {
  name: string;
  wordmarkSuffix: string;
  roleDescriptor: string[];
  headlineLead: string;
  headlineAccent: string;
  heroSummary: string;
  nowStatus: string;
  location: string;
  email: string;
  resumePdfUrl: string;
  resumePdfFilename: string;
  availability: string;
  contactSummary: string;
  closingQuote: string;
  education: EducationInfo;
  links: Record<SocialLink['id'], SocialLink>;
}

export const PROFILE: ProfileData = {
  name: 'Shreyansh Surana',
  wordmarkSuffix: '/ CSE & Systems',
  roleDescriptor: ['Software Engineer', 'Applied AI & Backend', 'B.Tech CSE'],
  headlineLead: 'Building thoughtful software for',
  headlineAccent: 'complex problems.',
  heroSummary:
    'I build backend services, hybrid search platforms, and AI-driven extraction pipelines that turn unstructured documents into reliable, searchable systems.',
  nowStatus:
    'Final-year B.Tech CSE (2027) · Seeking Backend & Software Engineering Roles · 300+ DSA in C++',
  location: 'Mandsaur, India',
  email: 'shreyanshsurana100@gmail.com',
  resumePdfUrl: '/Shreyansh_Surana_Resume.pdf',
  resumePdfFilename: 'Shreyansh_Surana_Resume.pdf',
  availability:
    'Open to 2027 Software Engineering & Backend roles, Applied AI engineering work, and technical conversations.',
  contactSummary:
    'Based in Mandsaur, India. Whether you want to discuss backend services, hybrid search and LLM extraction pipelines, or 2027 software engineering roles, my inbox is open.',
  closingQuote: '“Make fewer things happen, but make every detail feel intentional.”',
  education: {
    institution: 'Mandsaur University',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    shortDegree: 'B.Tech CSE',
    period: '2023 – 2027',
    location: 'Mandsaur, India',
    gpa: '8.32/10.0',
  },
  links: {
    linkedin: {
      id: 'linkedin',
      label: 'LinkedIn',
      category: 'Professional',
      handle: '/in/shreyansh-surana-dev',
      display: 'linkedin.com/in/shreyansh-surana-dev',
      url: 'https://www.linkedin.com/in/shreyansh-surana-dev',
      cta: 'Connect',
    },
    github: {
      id: 'github',
      label: 'GitHub',
      category: 'Source Code',
      handle: '@Shreyansh2025',
      display: 'github.com/Shreyansh2025',
      url: 'https://github.com/Shreyansh2025',
      cta: 'View repos',
    },
    leetcode: {
      id: 'leetcode',
      label: 'LeetCode',
      category: 'Problem Solving',
      handle: '/u/ShreyanshSurana',
      display: 'leetcode.com/u/ShreyanshSurana',
      url: 'https://leetcode.com/u/ShreyanshSurana',
      cta: '300+ DSA in C++',
    },
    twitter: {
      id: 'twitter',
      label: 'X (Twitter)',
      category: 'Notes & Updates',
      handle: '@Shreyansh_1_0',
      display: 'x.com/Shreyansh_1_0',
      url: 'https://x.com/Shreyansh_1_0',
      cta: 'Follow',
    },
  },
};
