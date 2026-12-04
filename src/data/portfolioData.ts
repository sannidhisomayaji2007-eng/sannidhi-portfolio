export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HighlightCard {
  id: string;
  title: string;
  description: string;
  icon: string;
  accent: 'primary' | 'secondary';
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  accent: 'primary' | 'secondary';
  variant: 'default' | 'suggestion';
  items: string[];
}

export interface ProjectItem {
  id: 'expense-ai' | 'roadsafe-ai';
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  features: string[];
  stack: string[];
  githubUrl: string;
  accent: 'primary' | 'secondary';
}

export interface CertificationItem {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: string;
  accent: 'primary' | 'secondary';
}

export const PROFILE_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDIt5NCqOjPFS2PHAp42baPkqIgRlBSYEAUkVPmt9o-17lsea5fyCXqGmft3Y1Z1kXQqCfn-BxambJj-5xuSA49_pxD8wgZ_Ao7q7kN34hRtRRDekUoFREgtFd3dcaYeLgANbIZrip0eEwchVoUP5DGQZEHZSMnGixz_vc83K3mqBe1NNz6eFu_d_uqTz7frf2kRi3kbbH0AI4JMGX7stB2Kst1M8VyXOykJdYeNuHBgI3GKl0BpCy_Jg';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const TYPING_ROLES: string[] = [
  'Software Developer',
  'AI/ML Enthusiast',
  'Problem Solver',
  'Full Stack Developer',
];

export const ABOUT_HIGHLIGHTS: HighlightCard[] = [
  {
    id: 'problem-solver',
    title: 'Problem Solver',
    description:
      'Approaching algorithmic and product challenges with structured decomposition and clean architecture.',
    icon: 'psychology',
    accent: 'primary',
  },
  {
    id: 'continuous-learner',
    title: 'Continuous Learner',
    description:
      'Actively exploring machine learning pipelines, modern frameworks, and system design fundamentals.',
    icon: 'trending_up',
    accent: 'secondary',
  },
  {
    id: 'technology-enthusiast',
    title: 'Technology Enthusiast',
    description:
      'Passionate about intelligent automation, data-driven platforms, and developer productivity tools.',
    icon: 'memory',
    accent: 'primary',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'code',
    accent: 'primary',
    variant: 'default',
    items: ['C', 'Python', 'JavaScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'web',
    accent: 'secondary',
    variant: 'default',
    items: ['HTML', 'CSS', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'dns',
    accent: 'primary',
    variant: 'default',
    items: ['Node.js', 'Express.js'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'database',
    accent: 'secondary',
    variant: 'default',
    items: ['MySQL', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'build',
    accent: 'primary',
    variant: 'default',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'interests',
    title: 'Interests',
    icon: 'auto_awesome',
    accent: 'secondary',
    variant: 'suggestion',
    items: ['Artificial Intelligence', 'Machine Learning', 'Full Stack Development'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'expense-ai',
    title: 'ExpenseAI',
    category: 'FinTech • AI',
    description:
      'AI-powered personal expense management application that tracks income, expenses, budgets, and savings while providing intelligent spending analysis and financial recommendations.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCE4BdDJlkU9UKVTp-lV93iBxuKmzgcOHWsx_PPOW61TV1yNzi6vAP45dDKnlDQfY3yxv7zI3mrjBq3IWLVCVUrNAy-dKoLzfpeNkkO6_sRRbdDce3lkU2UVUltUK_jM_68zDW1pZHtCXNLGfYmU1LXYB0LcXZWq0hfI2HdE9B4PxJeCi95SR2U_E3Zap_FDsAgpVz6JP6e5fBjEF6PQZdM7qoYiuuMawQqhe13cZTGCfuGG1HLEo6ICB_whQ',
    imageAlt: 'ExpenseAI personal finance analytics dashboard interface',
    features: [
      'Expense tracking',
      'Budget management',
      'Spending analytics',
      'AI-powered financial insights',
    ],
    stack: ['React.js', 'Node.js', 'MongoDB', 'Python ML'],
    githubUrl: 'https://github.com/sannidhi-somayaji',
    accent: 'primary',
  },
  {
    id: 'roadsafe-ai',
    title: 'RoadSafe AI',
    category: 'GeoAI • Safety',
    description:
      'AI-powered road safety intelligence platform that identifies accident-prone locations and analyzes geographical accident patterns to improve road safety.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrA6368qfjtjBN4Dt0NStXhOfQSt6RfXnqjx63BfTrxJSPHzigFd04fAw9B1a-d-ebLZpDycivu0k9NI4iHRcpV60K-996nyAocGDthmZo4we0q5O_fsuaNgGqg5fdhsb7YxxH90tSOKb1_ypt7klnUSsgNEaBN35jTZAGKPVeIQ9-7etXcIKmDAh3vGUsmPf7xQcMyH1qkAquvzMm3FALdX9CmkL8v6RVFIyuQCHuN03fX8XnFdLzGZhiz7aMk',
    imageAlt: 'RoadSafe AI geospatial accident risk heatmap visualization',
    features: [
      'Accident risk analysis',
      'Geographical visualization',
      'Risk prediction',
      'Road safety intelligence',
    ],
    stack: ['Python', 'Machine Learning', 'React.js', 'Express.js'],
    githubUrl: 'https://github.com/sannidhi-somayaji',
    accent: 'secondary',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ml-python',
    category: 'Technical Certification',
    title: 'Machine Learning & Python Specialization',
    description:
      'Completed foundational certification in supervised learning, data preprocessing, and model evaluation.',
    icon: 'workspace_premium',
    accent: 'primary',
  },
  {
    id: 'hackathon',
    category: 'Hackathon',
    title: 'National AI & Civic Tech Hackathon',
    description:
      'Built and pitched a working AI prototype within 24 hours focused on urban road safety analytics.',
    icon: 'emoji_events',
    accent: 'secondary',
  },
  {
    id: 'workshop',
    category: 'Workshop',
    title: 'Full-Stack MERN & Cloud Bootcamp',
    description:
      'Hands-on university workshop covering REST APIs, React state architecture, and MongoDB modeling.',
    icon: 'co_present',
    accent: 'primary',
  },
  {
    id: 'coding',
    category: 'Coding Achievement',
    title: '250+ Algorithmic Problems Solved',
    description:
      'Consistent problem-solving across data structures, dynamic programming, and graph algorithms.',
    icon: 'terminal',
    accent: 'secondary',
  },
];

export const CONTACT_INFO = {
  email: 'sannidhi.somayaji@example.com',
  linkedinLabel: 'linkedin.com/in/sannidhi-somayaji',
  linkedinUrl: 'https://linkedin.com/in/sannidhi-somayaji',
  githubLabel: 'github.com/sannidhi-somayaji',
  githubUrl: 'https://github.com/sannidhi-somayaji',
};
