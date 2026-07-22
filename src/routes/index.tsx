import { createFileRoute } from "@tanstack/react-router";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Sparkles,
  Bot,
  FileText,
  Mails,
  ShieldCheck,
  Activity,
  Store,
  BrainCircuit,
  MapPin,
} from "lucide-react";
import type { ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sandeep Gudasi — AI Engineer · RAG, Agents & FastAPI" },
      {
        name: "description",
        content:
          "Sandeep Gudasi — AI Engineer in Bengaluru with 1+ year building document intelligence, RAG pipelines and AI agents on Python, FastAPI, LangChain and vector databases.",
      },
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

const projects = [
  {
    name: "AI Resume Screening",
    repo: "AI_Resume_Screening",
    year: "2025",
    kind: "NLP · FastAPI",
    desc: "Resume screening tool that parses resumes and ranks candidates against a job description using TF-IDF and cosine similarity. Adds keyword and skill extraction to surface the closest matches and cut manual shortlisting effort by roughly half in test runs. Exposed as a FastAPI endpoint for programmatic scoring.",
    live: "https://ai-resume-screening-t9kb.onrender.com/",
    featured: true,
    icon: ShieldCheck,
  },
  {
    name: "Email Spam Detector",
    repo: "Email_Spam_Detector",
    year: "2025",
    kind: "Scikit-learn · NLP",
    desc: "Text classification model using TF-IDF vectorization and Multinomial Naive Bayes to flag spam on a public email dataset, achieving ~96% test accuracy. Evaluated with precision, recall and confusion-matrix analysis and tuned to reduce false positives. Ships a small preprocessing pipeline for cleaning, tokenization and vectorization to support retraining.",
    live: "https://email-spam-detector-2-8m2g.onrender.com/",
    featured: true,
    icon: ShieldCheck,
  },
  {
    name: "DocuMind AI",
    repo: "documind-ai",
    year: "2025",
    kind: "RAG · LangChain",
    desc: "Personal RAG project that ingests PDFs and text documents into a local vector store (ChromaDB / FAISS) with Sentence Transformers embeddings. Retrieves relevant chunks and answers questions through an LLM with cited context. Built to practise the same document intelligence patterns used in real client work.",
    icon: BrainCircuit,
  },
  {
    name: "Agentic Discharge Summary",
    repo: "agentic-ai-discharge-summary",
    year: "2025",
    kind: "Agents · LangGraph",
    desc: "Exploratory LangGraph agent that turns raw clinical notes into a structured discharge summary. Uses tool calling and conversation memory to break the task into extraction, drafting and review steps. Built as a learning project for multi-agent orchestration patterns.",
    icon: Bot,
  },
  {
    name: "AI Resume Maker",
    repo: "AI-Resume-maker",
    year: "2025",
    kind: "LLM · TypeScript",
    desc: "LLM-assisted resume builder that generates ATS-friendly resumes from a short profile brief and target role. Provides adaptive templates, live preview and one-click export. Deployed as a small full-stack app with auth and saved drafts.",
    live: "https://ats-resume-maker-ai.lovable.app",
    icon: FileText,
  },
  {
    name: "AI Email Generator",
    repo: "AI-Email-Generator",
    year: "2025",
    kind: "OpenAI · Python",
    desc: "Prompt-driven email drafting tool built in Python that composes cold outreach, follow-ups and internal replies. Users pick tone, intent and length and the model returns multiple variants. Built as a lightweight OpenAI API practice project.",
    icon: Mails,
  },
  {
    name: "ML Monitoring",
    repo: "ML-Model-Monitoring-and-Alerting-with-Prometheus",
    year: "2025",
    kind: "MLOps",
    desc: "Learning project that instruments a deployed ML model with Prometheus metrics — latency, throughput and prediction distribution. Grafana dashboards visualise model health and Alertmanager rules fire on threshold breaches. Built to understand production monitoring patterns end to end.",
    icon: Activity,
  },
  {
    name: "Retail Foot Traffic",
    repo: "Retail-Foot-Traffic-Analysis",
    year: "2025",
    kind: "Analytics",
    desc: "Analytics notebook exploring in-store foot-traffic patterns across days, hours and store zones. Cleans and aggregates counter data into time-series and heat-map views to surface peak-hour trends and dwell time. Presented as a reproducible workflow with decision-ready charts.",
    icon: Store,
  },
];


const stack = [
  { label: "Generative AI", value: "OpenAI · LangChain · LangGraph · RAG · Prompt Engineering" },
  { label: "Backend", value: "Python · FastAPI · Flask · REST · Async APIs" },
  { label: "ML / NLP", value: "Scikit-learn · PyTorch · TensorFlow · Hugging Face" },
  { label: "Vector / DB", value: "ChromaDB · FAISS · Sentence Transformers · MySQL" },
  { label: "DevOps", value: "Docker · Git · GitHub · MLflow · Linux" },
  { label: "Cloud", value: "AWS (EC2, S3)" },
];

// ─── Page ────────────────────────────────────────────────────────────────────

function Portfolio() {
  return (
    <div className="min-h-screen text-[#f5f5f5]">
      <main
        id="top"
        className="mx-auto grid w-full max-w-[1720px] grid-cols-1 gap-10 px-4 pb-24 pt-8 sm:px-8 sm:pt-14 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:pb-32 xl:px-20"
      >
        {/* ── Left column (sticky intro · 5/12) ─────────────────────── */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-10 flex flex-col gap-8">
            {/* Identity */}
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full iridescent-bg text-sm font-bold text-[#0a0a0a] shadow-[0_8px_24px_-6px_rgba(255,255,255,0.35)]">
                  S
                </span>
                <span className="text-sm text-white/60">Sandeep Gudasi</span>
              </div>

              <h1
                className="mt-10 text-4xl leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Building <span className="iridescent-text">AI systems</span>
                <br /> for real business workflows.
              </h1>


              <p className="mt-8 max-w-md text-base leading-relaxed text-white/60 sm:text-lg">
                AI Engineer with 1+ year of experience building document
                intelligence, RAG pipelines and AI agents on Python, FastAPI
                and LangChain — from prototype to production.
              </p>
            </div>

            {/* Quick facts */}
            <div className="glass glass-hover flex flex-col gap-4 rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-white/50">Role</span>
                <span className="text-right font-medium">AI Engineer</span>
              </div>
              <div className="h-px bg-white/5" />
              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="shrink-0 text-white/50">Payroll</span>
                <span className="text-right font-medium">
                  Sofrego Private Limited
                </span>
              </div>
              <div className="h-px bg-white/5" />
              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="shrink-0 text-white/50">Client</span>
                <span className="text-right font-medium">
                  Gtechnohubb Solutions Pvt. Ltd.
                </span>
              </div>

              <div className="h-px bg-white/5" />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-white/50">Tenure</span>
                <span className="text-right font-medium">Jun 2025 — Present</span>
              </div>
              <div className="h-px bg-white/5" />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-white/50">Based in</span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-[#ffffff]" />
                  Bengaluru, IN
                </span>
              </div>
              <div className="h-px bg-white/5" />
              <div className="flex items-center justify-between gap-4 text-sm">
                <span className="text-white/50">Status</span>
                <span className="inline-flex items-center gap-2 font-medium text-[#ffffff]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ffffff] opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ffffff]" />
                  </span>
                  Open to roles
                </span>
              </div>
            </div>


            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="mailto:sandeepgudasi01@gmail.com"
                className="magnetic group inline-flex items-center gap-2 rounded-full iridescent-bg px-6 py-3 text-sm font-bold text-[#0a0a0a] transition hover:shadow-[0_10px_40px_-10px_rgba(255,255,255,0.5)]"
              >
                <Mail className="h-4 w-4" /> Get in touch
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <IconButton href="https://github.com/sandeepgudasi" aria="GitHub">
                <Github className="h-4.5 w-4.5" />
              </IconButton>
              <IconButton
                href="https://www.linkedin.com/in/sandeep-gudasi/"
                aria="LinkedIn"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </IconButton>
            </div>

            <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-white/30">
              Portfolio · 2026
            </p>
          </div>
        </aside>

        {/* ── Right column (content · 7/12) ─────────────────────────── */}
        <div className="flex flex-col gap-24 lg:col-span-7 lg:pt-2">
          {/* ── Selected Work ─────────────────────────────────────── */}
          <section id="work" className="flex flex-col gap-8">
            <SectionHeader
              eyebrow="01 · Selected work"
              title="Recent projects."
              right={
                <a
                  href="https://github.com/sandeepgudasi?tab=repositories"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/70 transition hover:border-[#ffffff]/40 hover:text-white"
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
          </section>

          {/* ── Stack ─────────────────────────────────────────────── */}
          <section id="stack" className="flex flex-col gap-8">
            <SectionHeader eyebrow="02 · Toolkit" title="The stack I reach for." />

            <div className="glass glass-hover grid grid-cols-1 gap-x-10 gap-y-8 rounded-3xl p-6 sm:grid-cols-2 sm:p-10">
              {stack.map((s) => (
                <div key={s.label} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-[#ffffff]" />
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] iridescent-text">
                      {s.label}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-white/80">{s.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Contact ───────────────────────────────────────────── */}
          <section id="contact" className="flex flex-col gap-8">
            <SectionHeader eyebrow="03 · Contact" title="Let's build something." />

            <div className="relative overflow-hidden rounded-3xl p-7 sm:p-12 iridescent-bg text-[#0a0a0a]">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#0a0a0a]/60">
                Reach out
              </p>
              <h3
                className="mt-4 text-3xl leading-tight sm:text-4xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Start a conversation.
              </h3>
              <p className="mt-4 max-w-md text-sm text-[#0a0a0a]/70">
                Open to full-time AI engineering roles and freelance LLM / RAG
                projects. Fastest reply on email.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:sandeepgudasi01@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0a0a0a] px-6 py-3 text-sm font-bold text-[#f5f5f5] transition hover:bg-[#0a0a0a]/90"
                >
                  <Mail className="h-4 w-4" /> Email me
                  <ArrowUpRight className="h-4 w-4" />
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

            <p className="text-center text-xs text-white/40">
              © {new Date().getFullYear()} Sandeep Gudasi · Built with care.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

// ─── Building blocks ─────────────────────────────────────────────────────────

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
          <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-white/5 font-mono text-[10px] text-white/70">
            {num.trim()}
          </span>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-white/45">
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
    <div className="glass glass-hover group relative overflow-hidden rounded-3xl p-6 sm:p-8">
      {project.featured && (
        <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-white/[0.14] blur-3xl" />
      )}

      <div className="relative flex flex-col gap-5">
        {/* Top row: number · kind · year · live */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
          <span className="text-white/70">{String(index + 1).padStart(2, "0")}</span>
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
        </div>

        {/* Title row with icon + arrow */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-white">
              <Icon className="h-5 w-5" />
            </div>
            <h3
              className="truncate text-2xl sm:text-[1.6rem]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {project.name}
            </h3>
          </div>
          <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white sm:block" />
        </div>

        <p className="text-[15px] leading-relaxed text-white/65">
          {project.desc}
        </p>

        <div className="hairline mt-1" />

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <a
            href={`https://github.com/sandeepgudasi/${project.repo}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-white/50 transition hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="truncate">{project.repo}</span>
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-black transition hover:bg-white/90"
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
      className="magnetic grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-[#ffffff]/40 hover:bg-white/10 hover:text-[#ffffff]"
    >
      {children}
    </a>
  );
}
