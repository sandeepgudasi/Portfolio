export const portfolioProfile = {
  name: "Sandeep Gudasi",
  title: "AI Engineer",
  location: "Bengaluru, India",
  currentCompany: "Sofrego / Gtechnohubb Solutions",
  experience: "1.5+ years",
  education: "B.E. Electronics & Communication, CGPA 8.3",
  focus: ["Generative AI", "RAG pipelines", "Autonomous agents", "Python backends"],
  summary:
    "AI Engineer building production LLM systems, retrieval-augmented generation workflows, autonomous agents, and reliable Python/FastAPI services.",
  contact: {
    email: "sandeepgudasi01@gmail.com",
    github: "https://github.com/sandeepgudasi",
    linkedin: "https://www.linkedin.com/in/sandeep-gudasi/",
  },
} as const;

export type PortfolioProject = {
  name: string;
  repo: string;
  year: string;
  kind: string;
  description: string;
  featured?: boolean;
  liveUrl?: string;
  githubUrl: string;
};

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    name: "DocuMind AI",
    repo: "documind-ai",
    year: "2026",
    kind: "RAG · LangChain",
    description:
      "Enterprise document intelligence with multi-modal RAG over private knowledge bases.",
    featured: true,
    githubUrl: "https://github.com/sandeepgudasi/documind-ai",
  },
  {
    name: "Agentic Discharge",
    repo: "agentic-ai-discharge-summary",
    year: "2026",
    kind: "Agents · LangGraph",
    description: "Multi-agent system that drafts structured medical discharge summaries.",
    githubUrl: "https://github.com/sandeepgudasi/agentic-ai-discharge-summary",
  },
  {
    name: "AI Resume Maker",
    repo: "AI-Resume-maker",
    year: "2026",
    kind: "LLM · TypeScript",
    description: "LLM-powered, ATS-friendly resume builder with adaptive templates.",
    liveUrl: "https://ats-resume-maker-ai.lovable.app",
    githubUrl: "https://github.com/sandeepgudasi/AI-Resume-maker",
  },
  {
    name: "AI Resume Screening",
    repo: "AI_Resume_Screening",
    year: "2026",
    kind: "NLP · FastAPI",
    description: "Ranks candidates against job descriptions with TF-IDF + cosine similarity.",
    liveUrl: "https://ai-resume-screening-t9kb.onrender.com/",
    githubUrl: "https://github.com/sandeepgudasi/AI_Resume_Screening",
  },
  {
    name: "AI Email Generator",
    repo: "AI-Email-Generator",
    year: "2026",
    kind: "OpenAI · JavaScript",
    description: "Context-aware email drafts across tone, intent, and audience.",
    githubUrl: "https://github.com/sandeepgudasi/AI-Email-Generator",
  },
  {
    name: "Email Spam Detector",
    repo: "Email_Spam_Detector",
    year: "2025",
    kind: "Scikit-learn",
    description: "Naive Bayes + TF-IDF classifier reaching roughly 96% test accuracy.",
    liveUrl: "https://email-spam-detector-2-8m2g.onrender.com/",
    githubUrl: "https://github.com/sandeepgudasi/Email_Spam_Detector",
  },
  {
    name: "ML Monitoring",
    repo: "ML-Model-Monitoring-and-Alerting-with-Prometheus",
    year: "2026",
    kind: "MLOps",
    description: "Production ML observability with Prometheus metrics and alerting.",
    githubUrl:
      "https://github.com/sandeepgudasi/ML-Model-Monitoring-and-Alerting-with-Prometheus",
  },
  {
    name: "Retail Foot Traffic",
    repo: "Retail-Foot-Traffic-Analysis",
    year: "2026",
    kind: "Analytics",
    description: "Analytics exploring in-store retail foot traffic patterns.",
    githubUrl: "https://github.com/sandeepgudasi/Retail-Foot-Traffic-Analysis",
  },
] as const;

export const portfolioStack = [
  { category: "LLM / Agents", technologies: ["OpenAI", "LangChain", "LangGraph", "RAG"] },
  { category: "Backend", technologies: ["Python", "FastAPI", "Flask", "Async APIs"] },
  { category: "Data / ML", technologies: ["PyTorch", "Scikit-learn", "Pandas", "NLP"] },
  { category: "Vector / DB", technologies: ["ChromaDB", "FAISS", "MySQL", "Postgres"] },
  { category: "MLOps", technologies: ["Docker", "Prometheus", "Grafana", "MLflow"] },
  { category: "Cloud", technologies: ["AWS", "Git", "Linux"] },
] as const;