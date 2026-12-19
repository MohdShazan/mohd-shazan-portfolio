export const PROFILE = {
  name: 'Mohd Shazan',
  initials: 'MS',
  roleLine1: 'AI',
  roleLine2: 'Engineer',
  greeting: "Hey, I'm",
  tagline: 'Great AI should feel invisible.',
  heroSummary:
    'I build LLM-powered agents and RAG systems from the ground up.',
  email: 'mohdshazan9876@gmail.com',
  github: 'https://github.com/MohdShazan',
  githubRepos: 'https://github.com/MohdShazan?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/mohdshazan',
  linkedinCerts: 'https://www.linkedin.com/in/mohdshazan/details/certifications/',
  heroImage: '/src/assets/images/hero_portrait_silhouette_1797668153542.jpg',
  isroCertPdf:
    '/assets/aistudio/IIRS-_ISRO_AI_ML_for_Geodata_Analysis_Course_Certificate_3b321f99.pdf',
  isroVerifyUrl:
    'https://isrolms.iirs.gov.in/mod/customcert/verify_certificate.php',
} as const;

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
] as const;

export const FOCUS_AREAS = [
  { num: '01', label: 'LLM Agents' },
  { num: '02', label: 'RAG Systems' },
  { num: '03', label: 'Agentic Workflows' },
  { num: '04', label: 'Backend & APIs' },
] as const;

export const TOOL_STRIP = [
  { id: 'python', name: 'Python' },
  { id: 'langchain', name: 'LangChain' },
  { id: 'google-adk', name: 'Google ADK' },
  { id: 'faiss', name: 'FAISS' },
  { id: 'openai', name: 'OpenAI API' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'react', name: 'React' },
  { id: 'supabase', name: 'Supabase' },
  { id: 'aws', name: 'AWS' },
] as const;

export const ABOUT_HIGHLIGHTS = [
  'Build RAG pipelines that chunk, embed, index, and retrieve context for grounded LLM answers',
  'Develop autonomous, multi-step agents that plan, act, validate, and self-correct',
  'Create backend APIs and integrate AI features into full-stack applications',
] as const;

export const EDUCATION = {
  degree: 'B.Tech in Computer Science',
  institution: 'Jamia Hamdard University',
  period: 'Aug 2020 – Oct 2024',
} as const;

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'AI & LLMs',
    description: 'Reasoning loops, grounding, and model orchestration.',
    skills: [
      'LLM Agents',
      'Agentic AI',
      'RAG',
      'Prompt Engineering',
      'Tool Calling',
      'LangChain',
      'Google ADK',
      'Hugging Face Transformers',
    ],
  },
  {
    category: 'Data & Search',
    description: 'Semantic indexing, embeddings, and fast retrieval.',
    skills: ['FAISS', 'Vector Databases', 'Sentence-Transformers'],
  },
  {
    category: 'Backend & Cloud',
    description: 'APIs, persistence layers, and cloud infrastructure.',
    skills: ['Python', 'REST APIs', 'Supabase', 'AWS'],
  },
  {
    category: 'Frontend',
    description: 'Interactive web interfaces for AI-powered workflows.',
    skills: ['TypeScript', 'React'],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Software Engineer – AI',
    company: 'Pathshalahub',
    location: 'Remote',
    period: 'Jul 2025 – Sep 2026',
    points: [
      'Built AI-driven solutions that improved user engagement and support workflows.',
      'Developed backend APIs for core platform features and integrations.',
      'Owned projects end to end with timely, quality delivery.',
      'Built scalable backend systems for AI functionality.',
    ],
  },
  {
    role: 'Generative AI Engineer Intern',
    company: 'iNeuron.ai',
    location: 'Bengaluru, Hybrid',
    period: 'Dec 2024 – Feb 2025',
    points: [
      'Developed AI models and frameworks for recruitment automation and natural language understanding using LangChain and GANs.',
    ],
  },
  {
    role: 'AWS Intern',
    company: 'Internship Studio',
    location: 'Remote',
    period: 'May 2023 – Jun 2023',
    points: [
      'Assisted with AWS cloud services for scalability and security; helped improve service uptime and resource utilization.',
    ],
  },
];

export type ProjectVisualKind = 'rag' | 'agent' | 'memory' | 'gemspeak';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  repoSlug: string;
  description: string;
  details: string[];
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  visualKind: ProjectVisualKind;
  attachedScreenshot: string;
  dateLabel: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rag-from-scratch',
    index: '01',
    title: 'Minimal RAG System from Scratch',
    repoSlug: 'MohdShazan/rag-from-scratch',
    description:
      'Framework-free RAG pipeline that chunks documents, embeds them with sentence-transformers, indexes with FAISS, and augments LLM prompts with retrieved context for grounded answers.',
    details: [
      'Pure Python document chunking and embedding generation without high-level orchestration wrappers.',
      'Dense vector indexing and top-k semantic similarity search backed by FAISS.',
      'Transparent prompt augmentation stage grounding LLM answers in retrieved passages.',
    ],
    tags: ['Python', 'FAISS', 'Sentence-Transformers', 'OpenAI API'],
    githubUrl: 'https://github.com/MohdShazan/rag-from-scratch',
    demoUrl: 'https://github.com/MohdShazan/rag-from-scratch',
    visualKind: 'rag',
    attachedScreenshot: '/assets/projects/rag-from-scratch.png',
    dateLabel: 'Feb 2026',
  },
  {
    id: 'social-media-ai-agent',
    index: '02',
    title: 'Social Media AI Agent — Self-Improving Content System',
    repoSlug: 'MohdShazan/social-media-ai-agent',
    description:
      'Fully autonomous agent (built without agent frameworks) that plans, generates, and publishes social media content, then refines future posts from real-time engagement feedback.',
    details: [
      'End-to-end autonomous loop: topic planning, post drafting, publishing, and evaluation.',
      'Built directly in TypeScript without external agent frameworks for full control over state and retries.',
      'Closed-loop refinement using real-time engagement signals to adapt future content strategy.',
    ],
    tags: ['TypeScript', 'React'],
    githubUrl: 'https://github.com/MohdShazan/social-media-ai-agent',
    demoUrl: 'https://github.com/MohdShazan/social-media-ai-agent',
    visualKind: 'agent',
    attachedScreenshot: '/assets/projects/social-media-ai-agent.png',
    dateLabel: 'Feb 2026',
  },
  {
    id: 'ai-memory-assistant',
    index: '03',
    title: 'AI Memory Assistant — Personal AI with Long-Term Memory',
    repoSlug: 'MohdShazan/AI-Memory-Assistant',
    description:
      'Full-stack assistant that retains conversational context over time, with React/TypeScript frontend and Supabase backend for storage, authentication, and migrations.',
    details: [
      'Persistent long-term conversational memory across sessions for context-aware replies.',
      'Supabase backend covering database schema migrations, persistent storage, and user authentication.',
      'Clean React and TypeScript interface engineered for responsive multi-turn interactions.',
    ],
    tags: ['React', 'TypeScript', 'Supabase'],
    githubUrl: 'https://github.com/MohdShazan/AI-Memory-Assistant',
    demoUrl: 'https://github.com/MohdShazan/AI-Memory-Assistant',
    visualKind: 'memory',
    attachedScreenshot: '/assets/projects/ai-memory-assistant.png',
    dateLabel: 'Jan 2026',
  },
  {
    id: 'gemspeak',
    index: '04',
    title: 'GemSpeak — Multi-PDF Question-Answering System',
    repoSlug: 'MohdShazan/GemSpeak-Multi-PDF-Question-Answering-System-',
    description:
      'Web app built with Streamlit, Python, LangChain, and FAISS that lets users upload multiple PDFs and ask questions answered directly from their content.',
    details: [
      'Multi-PDF ingestion pipeline that extracts, chunks, and indexes uploaded documents on the fly.',
      'Interactive Streamlit interface for natural-language Q&A grounded in FAISS vector retrieval.',
      'Built with LangChain chains to synthesize accurate, document-backed responses.',
    ],
    tags: ['Streamlit', 'Python', 'LangChain', 'FAISS'],
    githubUrl:
      'https://github.com/MohdShazan/GemSpeak-Multi-PDF-Question-Answering-System-',
    demoUrl:
      'https://github.com/MohdShazan/GemSpeak-Multi-PDF-Question-Answering-System-',
    visualKind: 'gemspeak',
    attachedScreenshot: '/assets/projects/gemspeak-clean.png',
    dateLabel: 'Multi-PDF QA',
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  meta: string;
  href: string;
  isIsro?: boolean;
  ctaLabel: string;
  featured?: boolean;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'isro-geodata',
    title: 'AI/ML for Geodata Analytics',
    issuer: 'IIRS — ISRO',
    meta: 'Indian Space Research Organisation · Sep 2026 · 10 hrs',
    href: PROFILE.isroCertPdf,
    isIsro: true,
    ctaLabel: 'View Certificate',
    featured: true,
  },
  {
    id: 'google-badge-1',
    title: 'Google Skills Verified Badge',
    issuer: 'Google Cloud Skills',
    meta: 'Public Credential · Badge #27509787',
    href: 'https://www.skills.google/public_profiles/4a80097a-62cd-4202-98d1-6d02ac5819c1/badges/27509787',
    ctaLabel: 'View Certificate',
  },
  {
    id: 'google-badge-2',
    title: 'Google Skills Verified Badge',
    issuer: 'Google Cloud Skills',
    meta: 'Public Credential · Badge #27509737',
    href: 'https://www.skills.google/public_profiles/4a80097a-62cd-4202-98d1-6d02ac5819c1/badges/27509737',
    ctaLabel: 'View Certificate',
  },
  {
    id: 'linkedin-learning',
    title: 'LinkedIn Learning Verified Certificate',
    issuer: 'LinkedIn Learning',
    meta: 'Verified Credential · Certificate ID 973956c7',
    href: 'https://www.linkedin.com/learning/certificates/973956c72c8c1edf6119ccef138efee9029d1cb40eb500b48b6dd2140148d9c4',
    ctaLabel: 'View Certificate',
  },
  {
    id: 'msft-genai-productivity',
    title: 'Build Your Generative AI Productivity Skills with Microsoft and LinkedIn',
    issuer: 'Microsoft & LinkedIn Learning',
    meta: 'Professional Certificate',
    href: PROFILE.linkedinCerts,
    ctaLabel: 'View Certificate',
  },
  {
    id: 'google-prompts-pro',
    title: 'Start Writing Prompts like a Pro',
    issuer: 'Google via Coursera',
    meta: 'Prompt Engineering Course',
    href: PROFILE.linkedinCerts,
    ctaLabel: 'View Certificate',
  },
  {
    id: 'hf-transformers',
    title: 'Applied AI: Getting Started with Hugging Face Transformers',
    issuer: 'LinkedIn Learning',
    meta: 'Applied AI & NLP',
    href: PROFILE.linkedinCerts,
    ctaLabel: 'View Certificate',
  },
];
