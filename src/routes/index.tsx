import { createFileRoute } from "@tanstack/react-router";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Bot,
  FileText,
  Mails,
  ShieldCheck,
  Phone,
  Activity,
  Store,
  BrainCircuit,
  MapPin,
  ChevronUp,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Cloud,
  Terminal,
  Download,
  GraduationCap,
  CalendarDays,
  CheckCircle2,
  Layers,
  BarChart3,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sandeep Gudasi — AI Engineer · RAG, Agents & FastAPI" },
      {
        name: "description",
        content:
          "Sandeep Gudasi — AI Engineer in Bengaluru with 1+ year building document intelligence, RAG pipelines and AI agents on Python, FastAPI, LangChain and vector databases.",
      },
      { name: "theme-color", content: "#000000" },
      { property: "og:title", content: "Sandeep Gudasi — AI Engineer" },
      {
        property: "og:description",
        content:
          "Document intelligence, RAG pipelines and AI agents built on Python, FastAPI and LangChain. Selected work, stack and contact.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

// ─── Data ────────────────────────────────────────────────────────────────────

const stats = [
  { value: "8+", label: "Projects built", icon: Layers },
  { value: "1+", label: "Year of experience", icon: CalendarDays },
  { value: "15+", label: "Technologies used", icon: Zap },
  { value: "96%", label: "Best model accuracy", icon: BarChart3 },
];

const experience = [
  {
    role: "AI Engineer",
    company: "Sofrego Private Limited",
    client: "Gtechnohubb Solutions Pvt. Ltd., Bengaluru",
    project: "EnterpriseAI — Intelligence & Automation",
    period: "Jun 2025 — Present",
    location: "Bengaluru, India",
    type: "Full-time",
    responsibilities: [
      "Developed AI-powered applications for internal business workflows using Python, FastAPI, LangChain, and LLM APIs, cutting manual document lookup time by an estimated ~30%.",
      "Built Retrieval-Augmented Generation (RAG) pipelines using ChromaDB, FAISS, and Sentence Transformers to enable semantic search over internal documents.",
      "Developed document ingestion pipelines for parsing, chunking, embedding generation, vector indexing, and semantic retrieval across enterprise documents.",
      "Built REST APIs using FastAPI for core AI services, integrating authentication and asynchronous request handling.",
      "Integrated OpenAI and LLM APIs into backend services for document retrieval and conversational AI.",
      "Implemented AI agent workflows with tool calling and conversation memory to support multi-step business automation tasks.",
      "Refined prompt templates and retrieval strategies using manual evaluation and user feedback to improve response relevance.",
      "Containerized AI applications with Docker to standardize local development and deployment.",
      "Used Git and GitHub for version control, code reviews, and collaborative development.",
      "Collaborated with backend developers, QA engineers, and product teams in an Agile development process.",
    ],
    tags: ["Python", "FastAPI", "LangChain", "OpenAI API", "RAG", "ChromaDB", "FAISS", "Docker", "Git"],
  },
];

const education = [
  {
    degree: "Bachelor of Engineering — Electronics & Communication Engineering",
    institution: "VSM's Somashekhar R. Kothiwale Institute of Technology",
    period: "2021 — 2025",
    location: "Karnataka, India",
    cgpa: "8.3 / 10",
    highlights: [
      "Graduated with a CGPA of 8.3/10",
      "Self-taught in AI/ML and Python through hands-on projects and online courses during studies",
    ],
  },
];

const projects = [
  {
    name: "AI Resume Screening",
    repo: "AI_Resume_Screening",
    year: "2025",
    kind: "NLP · FastAPI",
    desc: "Resume screening tool that parses resumes and ranks candidates against a job description using TF-IDF and cosine similarity. Keyword and skill extraction surfaces the closest matches, cutting manual shortlisting effort by ~50% in test runs.",
    live: "https://ai-resume-screening-t9kb.onrender.com/",
    featured: true,
    icon: ShieldCheck,
  },
  {
    name: "Email Spam Detector",
    repo: "Email_Spam_Detector",
    year: "2025",
    kind: "Scikit-learn · NLP",
    desc: "Text classification model using TF-IDF vectorization and Multinomial Naive Bayes to flag spam on a public email dataset, achieving ~96% test accuracy. Evaluated with precision, recall and confusion-matrix analysis; ships a preprocessing pipeline for cleaning, tokenisation and vectorisation.",
    live: "https://email-spam-detector-2-8m2g.onrender.com/",
    featured: true,
    icon: Mails,
  },
  {
    name: "DocuMind AI",
    repo: "documind-ai",
    year: "2025",
    kind: "RAG · LangChain",
    desc: "Personal RAG project that ingests PDFs and text documents into a local vector store (ChromaDB / FAISS) with Sentence Transformers embeddings. Retrieves relevant chunks and answers questions through an LLM with cited context.",
    icon: BrainCircuit,
  },
  {
    name: "Agentic Discharge Summary",
    repo: "agentic-ai-discharge-summary",
    year: "2025",
    kind: "Agents · LangGraph",
    desc: "LangGraph agent that turns raw clinical notes into a structured discharge summary. Uses tool calling and conversation memory to break the task into extraction, drafting and review steps — a deep-dive into multi-agent orchestration patterns.",
    icon: Bot,
  },
  {
    name: "AI Resume Maker",
    repo: "AI-Resume-maker",
    year: "2025",
    kind: "LLM · TypeScript",
    desc: "LLM-assisted resume builder that generates ATS-friendly resumes from a short profile brief and target role. Provides adaptive templates, live preview and one-click export. Deployed as a full-stack app with auth and saved drafts.",
    live: "https://ats-resume-maker-ai.lovable.app",
    icon: FileText,
  },
  {
    name: "AI Email Generator",
    repo: "AI-Email-Generator",
    year: "2025",
    kind: "OpenAI · Python",
    desc: "Prompt-driven email drafting tool that composes cold outreach, follow-ups and internal replies. Users pick tone, intent and length; the model returns multiple variants — built as a lightweight OpenAI API practice project.",
    icon: Mail,
  },
  {
    name: "ML Monitoring",
    repo: "ML-Model-Monitoring-and-Alerting-with-Prometheus",
    year: "2025",
    kind: "MLOps",
    desc: "Instruments a deployed ML model with Prometheus metrics — latency, throughput and prediction distribution. Grafana dashboards visualise model health and Alertmanager rules fire on threshold breaches.",
    icon: Activity,
  },
  {
    name: "Retail Foot Traffic",
    repo: "Retail-Foot-Traffic-Analysis",
    year: "2025",
    kind: "Analytics",
    desc: "Analytics notebook exploring in-store foot-traffic patterns across days, hours and store zones. Aggregates counter data into time-series and heat-map views to surface peak-hour trends and dwell time.",
    icon: Store,
  },
];

const stack: { label: string; value: string[]; icon: typeof Code2 }[] = [
  {
    label: "Generative AI",
    icon: Cpu,
    value: ["OpenAI API", "LangChain", "LangGraph", "RAG", "AI Agents", "Prompt Engineering", "Tool Calling", "Hugging Face", "Sentence Transformers", "Ollama"],
  },
  {
    label: "Programming",
    icon: Code2,
    value: ["Python", "Java (Basic)"],
  },
  {
    label: "Backend",
    icon: Terminal,
    value: ["FastAPI", "Flask", "REST APIs", "Async APIs"],
  },
  {
    label: "ML / NLP",
    icon: BrainCircuit,
    value: ["Scikit-learn", "PyTorch", "TensorFlow", "NLP"],
  },
  {
    label: "Databases",
    icon: Database,
    value: ["MySQL", "ChromaDB", "FAISS"],
  },
  {
    label: "Cloud & DevOps",
    icon: Cloud,
    value: ["Docker", "Git", "GitHub", "AWS EC2", "S3", "Linux"],
  },
  {
    label: "Tools",
    icon: Zap,
    value: ["VS Code", "Jupyter Notebook", "Postman", "MLflow"],
  },
];

const NAV_LINKS = [
  { href: "#work",       label: "Work"       },
  { href: "#experience", label: "Experience" },
  { href: "#stack",      label: "Stack"      },
  { href: "#contact",    label: "Contact"    },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useInView(ref: React.RefObject<Element | null>, threshold = 0.12) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = ["work", "experience", "stack", "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return active;
}

// ─── Page ────────────────────────────────────────────────────────────────────

function Portfolio() {
  const activeSection = useActiveSection();

  return (
    <div className="min-h-screen text-[#f5f5f5]">
      {/* ── Navigation ──────────────────────────────────────────── */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 sm:px-10 py-4 backdrop-blur-xl border-b border-white/[0.06]">
        <a href="#top" className="text-xs font-mono uppercase tracking-[0.22em] text-white/50 hover:text-white transition-colors duration-200">
          SG
        </a>
        <div className="hidden sm:flex items-center gap-7">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`nav-link${activeSection === l.href.slice(1) ? " active" : ""}`}
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="mailto:sandeepgudasi01@gmail.com"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-white/60 transition hover:border-white/40 hover:text-white"
        >
          <Mail className="h-3 w-3" /> Hire me
        </a>
      </nav>

      <main
        id="top"
        className="mx-auto grid w-full max-w-[1720px] grid-cols-1 gap-10 px-4 pb-24 pt-24 sm:px-8 sm:pt-28 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:pb-32 xl:px-20"
      >
        {/* ── Left column ──────────────────────────────────────── */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 flex flex-col gap-8">
            {/* Identity */}
            <div className="animate-fade-up">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0">
                  <span
                    className="absolute inset-0 rounded-full animate-spin-slow"
                    style={{
                      background:
                        "conic-gradient(from 0deg, rgba(255,255,255,0.6), rgba(255,255,255,0.05), rgba(255,255,255,0.6))",
                      padding: "1.5px",
                      WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                    }}
                  />
                  <span className="absolute inset-[2px] grid place-items-center rounded-full iridescent-bg text-sm font-bold text-[#0a0a0a] shadow-[0_8px_24px_-6px_rgba(255,255,255,0.35)]">
                    S
                  </span>
                </div>
                <span className="text-sm text-white/55">Sandeep Gudasi</span>
              </div>

              <h1
                className="mt-10 text-4xl leading-[1.05] sm:text-5xl md:text-6xl lg:text-[4.2rem]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Building{" "}
                <span className="iridescent-text-anim">AI systems</span>
                <br />
                for real business
                <br />
                workflows.
              </h1>

              <p className="mt-7 max-w-md text-base leading-relaxed text-white/55 sm:text-lg">
                AI Engineer with <strong className="text-white/80 font-semibold">1+ year</strong> of experience developing AI-powered applications using Python, FastAPI, LLMs and RAG. Passionate about building reliable, production-ready AI applications.
              </p>
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-2 gap-3 animate-fade-up stagger-1">
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="glass flex flex-col gap-1.5 rounded-2xl px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 text-white/40" />
                      <span
                        className="text-2xl font-bold iridescent-text"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {s.value}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/45 leading-tight">{s.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Quick facts */}
            <div className="glass glass-hover flex flex-col gap-4 rounded-3xl p-6 sm:p-7 animate-fade-up stagger-2">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-white/45 inline-flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" /> Role</span>
                <span className="text-right font-medium">AI Engineer</span>
              </div>
              <div className="hairline" />
              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="shrink-0 text-white/45">Payroll</span>
                <span className="text-right font-medium">Sofrego Private Limited</span>
              </div>
              <div className="hairline" />
              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="shrink-0 text-white/45">Client</span>
                <span className="text-right font-medium">Gtechnohubb Solutions Pvt. Ltd.</span>
              </div>
              <div className="hairline" />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-white/45">Tenure</span>
                <span className="text-right font-medium">Jun 2025 — Present</span>
              </div>
              <div className="hairline" />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-white/45">Based in</span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-white/60" />
                  Bengaluru, IN
                </span>
              </div>
              <div className="hairline" />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-white/45">Status</span>
                <span className="inline-flex items-center gap-2 font-medium text-white">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>
                  Open to roles
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 animate-fade-up stagger-3">
              <a
                href="mailto:sandeepgudasi01@gmail.com"
                className="magnetic group inline-flex items-center gap-2 rounded-full iridescent-bg px-6 py-3 text-sm font-bold text-[#0a0a0a] transition hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.5)]"
              >
                <Mail className="h-4 w-4" /> Get in touch
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              {/* Resume download */}
              <a
                href="https://drive.google.com/drive/folders/1qvhw7i-BknI5FHXF8HwSoTnF0BPCqvGJ"
                target="_blank"
                rel="noreferrer"
                className="magnetic group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-white/35 hover:bg-white/10 hover:text-white"
              >
                <Download className="h-4 w-4" /> Resume
              </a>
              <IconButton href="https://github.com/sandeepgudasi" aria="GitHub">
                <Github className="h-4.5 w-4.5" />
              </IconButton>
              <IconButton href="https://www.linkedin.com/in/sandeep-gudasi/" aria="LinkedIn">
                <Linkedin className="h-4.5 w-4.5" />
              </IconButton>
            </div>

            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-white/25 animate-fade-up stagger-4">
              Portfolio · {new Date().getFullYear()}
            </p>
          </div>
        </aside>

        {/* ── Right column ─────────────────────────────────────── */}
        <div className="flex flex-col gap-24 lg:col-span-7 lg:pt-2">

          {/* ── Selected Work ────────────────────────────────────── */}
          <AnimatedSection id="work" className="flex flex-col gap-8">
            <SectionHeader
              eyebrow="01 · Selected work"
              title="Recent projects."
              right={
                <a
                  href="https://github.com/sandeepgudasi?tab=repositories"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/60 transition hover:border-white/35 hover:text-white"
                >
                  All repos <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              }
            />

            <div className="flex flex-col gap-4">
              {projects.map((p, i) => (
                <ProjectRow key={p.repo} project={p} index={i} />
              ))}
            </div>
          </AnimatedSection>

          {/* ── Experience ────────────────────────────────────────── */}
          <AnimatedSection id="experience" className="flex flex-col gap-8">
            <SectionHeader eyebrow="02 · Experience" title="Where I've worked." />

            <div className="flex flex-col gap-5">
              {experience.map((exp) => (
                <div key={exp.company} className="glass glass-hover relative overflow-hidden rounded-3xl p-6 sm:p-8">
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                  {/* Header */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-col gap-1">
                      <h3
                        className="text-xl font-bold sm:text-2xl"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {exp.role}
                      </h3>
                      <p className="text-sm text-white/65 font-medium">{exp.company}</p>
                      <p className="text-xs text-white/40">on behalf of {exp.client}</p>
                      {exp.project && (
                        <span className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] text-white/50">
                          {exp.project}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-col items-start gap-1.5 sm:items-end shrink-0">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-mono text-white/60">
                        <CalendarDays className="h-3 w-3" /> {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-white/40">
                        <MapPin className="h-3 w-3" /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="hairline my-5" />

                  {/* Responsibilities */}
                  <ul className="flex flex-col gap-3">
                    {exp.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-sm text-white/65 leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-white/35" />
                        {r}
                      </li>
                    ))}
                  </ul>

                  <div className="hairline my-5" />

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((t) => (
                      <span key={t} className="skill-pill">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* ── Education ─────────────────────────────────────────── */}
          <AnimatedSection id="education" className="flex flex-col gap-8">
            <SectionHeader eyebrow="03 · Education" title="Academic background." />

            <div className="flex flex-col gap-4">
              {education.map((edu) => (
                <div key={edu.institution} className="glass glass-hover relative overflow-hidden rounded-3xl p-6 sm:p-8">
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-white">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3
                          className="text-lg font-bold sm:text-xl"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {edu.degree}
                        </h3>
                        <p className="text-sm text-white/65 font-medium">{edu.institution}</p>
                        <p className="text-xs text-white/40 inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {edu.location}
                        </p>
                        {edu.cgpa && (
                          <span className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-mono text-white/50">
                            CGPA {edu.cgpa}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 h-fit rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-mono text-white/60 shrink-0">
                      <CalendarDays className="h-3 w-3" /> {edu.period}
                    </span>
                  </div>

                  <div className="hairline my-5" />

                  <ul className="flex flex-col gap-2.5">
                    {edu.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-white/60 leading-relaxed">
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-white/30" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* ── Stack ─────────────────────────────────────────────── */}
          <AnimatedSection id="stack" className="flex flex-col gap-8">
            <SectionHeader eyebrow="04 · Toolkit" title="The stack I reach for." />

            <div className="glass glass-hover grid grid-cols-1 gap-x-10 gap-y-8 rounded-3xl p-6 sm:grid-cols-2 sm:p-10">
              {stack.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 text-white/50" />
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] iridescent-text">
                        {s.label}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {s.value.map((pill) => (
                        <span key={pill} className="skill-pill">{pill}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>

          {/* ── Contact ───────────────────────────────────────────── */}
          <AnimatedSection id="contact" className="flex flex-col gap-8">
            <SectionHeader eyebrow="05 · Contact" title="Let's build something." />

            <div className="relative overflow-hidden rounded-3xl p-7 sm:p-12 iridescent-bg text-[#0a0a0a]">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/30 blur-3xl" />

              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#0a0a0a]/55">
                Reach out
              </p>
              <h3
                className="mt-4 text-3xl leading-tight sm:text-4xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Start a conversation.
              </h3>
              <p className="mt-4 max-w-sm text-sm text-[#0a0a0a]/65 leading-relaxed">
                Open to full-time AI engineering roles and freelance LLM / RAG
                projects. Fastest reply on email.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:sandeepgudasi01@gmail.com"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#0a0a0a] px-6 py-3 text-sm font-bold text-[#f5f5f5] transition hover:bg-[#1a1a1a] hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.6)]"
                >
                  <Mail className="h-4 w-4" /> Email me
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sandeep-gudasi/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a0a0a]/30 px-5 py-3 text-sm font-bold text-[#0a0a0a] transition hover:bg-[#0a0a0a]/10"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
                <a
                  href="https://github.com/sandeepgudasi"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0a0a0a]/30 px-5 py-3 text-sm font-bold text-[#0a0a0a] transition hover:bg-[#0a0a0a]/10"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-white/35">
              <p>© {new Date().getFullYear()} Sandeep Gudasi · Built with care.</p>
              <a
                href="#top"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-white/45 transition hover:border-white/25 hover:text-white"
              >
                <ChevronUp className="h-3.5 w-3.5" /> Top
              </a>
            </div>
          </AnimatedSection>
        </div>
      </main>
    </div>
  );
}

// ─── Building blocks ─────────────────────────────────────────────────────────

function AnimatedSection({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  return (
    <section
      id={id}
      ref={ref}
      className={`${className ?? ""} transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  right,
}: {
  eyebrow: string;
  title: string;
  right?: ReactNode;
}) {
  const [num, ...rest] = eyebrow.split("·");
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-white/5 font-mono text-[10px] text-white/65">
            {num.trim()}
          </span>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/40">
            {rest.join("·").trim()}
          </p>
        </div>
        <h2
          className="text-3xl leading-[1.05] sm:text-4xl md:text-[2.6rem]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {title}
        </h2>
      </div>
      {right}
    </div>
  );
}

function ProjectRow({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const Icon = project.icon;
  return (
    <div
      className={`glass glass-hover group relative overflow-hidden rounded-3xl p-6 sm:p-8 ${
        project.featured ? "featured-border" : ""
      }`}
    >
      {/* Background watermark number */}
      <span
        className="pointer-events-none absolute -right-3 -bottom-5 select-none font-mono text-[7rem] font-bold leading-none text-white/[0.025]"
        aria-hidden
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {project.featured && (
        <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-white/[0.12] blur-3xl" />
      )}

      <div className="relative flex flex-col gap-5">
        {/* Top row */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">
          <span className="text-white/65">{String(index + 1).padStart(2, "0")}</span>
          <span className="text-white/15">/</span>
          <span>{project.kind}</span>
          <span className="text-white/15">·</span>
          <span>{project.year}</span>
          {project.live && (
            <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[9px] tracking-[0.18em] text-white">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              Live
            </span>
          )}
          {project.featured && (
            <span className="ml-1 rounded-full border border-white/25 bg-white/8 px-2 py-0.5 text-[9px] tracking-[0.18em] text-white/70">
              Featured
            </span>
          )}
        </div>

        {/* Title row */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-white transition group-hover:border-white/20 group-hover:bg-white/[0.10]">
              <Icon className="h-5 w-5" />
            </div>
            <h3
              className="truncate text-2xl sm:text-[1.6rem]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {project.name}
            </h3>
          </div>
          <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white sm:block" />
        </div>

        <p className="text-[15px] leading-relaxed text-white/60">{project.desc}</p>

        <div className="hairline mt-1" />

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <a
            href={`https://github.com/sandeepgudasi/${project.repo}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-white/45 transition hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="truncate">{project.repo}</span>
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-black transition hover:bg-white/88 hover:shadow-[0_4px_16px_-4px_rgba(255,255,255,0.35)]"
            >
              Visit demo <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function IconButton({
  href,
  aria,
  children,
}: {
  href: string;
  aria: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={aria}
      target="_blank"
      rel="noreferrer"
      className="magnetic grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-white/35 hover:bg-white/10 hover:text-white"
    >
      {children}
    </a>
  );
}
