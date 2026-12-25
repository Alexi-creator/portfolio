// Landing content: profile, metrics, projects, stack.

export interface Profile {
  name: string
  role: string
  subrole: string
  location: string
  email: string
  linkedin: string
  linkedinUrl: string
  telegram: string
  telegramUrl: string
  resume: string
  summary: string
}

export interface Stat {
  value: string
  unit: string
  label: string
}

export interface ProjectLink {
  label: string
  href: string
}

export interface ProjectMeta {
  role: string
  year: string
  type: string
}

export interface Highlight {
  metric: string
  label: string
}

export interface ProjectImage {
  src: string
  caption: string
}

export interface Project {
  id: string
  name: string
  tagline: string
  meta: ProjectMeta
  live: ProjectLink[]
  description: string
  stack: string[]
  highlights: Highlight[]
  note?: string
  images: ProjectImage[]
}

export interface SkillGroup {
  group: string
  items: string[]
}

export const PROFILE: Profile = {
  name: "Elijah Pavlov",
  role: "Full-Stack & AI Engineer",
  subrole: "Node.js / NestJS / React / Next.js / TypeScript / PostgreSQL / LLM & RAG",
  location: "Full-stack & applied AI — NestJS · Postgres · React · LLM / RAG",
  email: "pavlov.il.creator@gmail.com",
  linkedin: "linkedin.com/in/elijah-ai",
  linkedinUrl: "https://linkedin.com/in/elijah-ai",
  telegram: "@ilya_pavlov90",
  telegramUrl: "https://t.me/ilya_pavlov90",
  resume: "/Elijah_Pavlov_Resume.pdf",
  summary:
    "Full-stack engineer with 7+ years of commercial experience across React/Next.js and Node.js/NestJS, now focused on backend systems and applied AI. At LimeBalance I design, build and operate a production personal finance and trading journal platform: web dashboard, admin panel, Expo mobile app, Next.js landing page and Telegram bot, all served by one NestJS + PostgreSQL API. AI features in production: a RAG assistant with agentic tool calling and receipt scanning with Claude vision. Measure-first: model and retrieval choices are backed by benchmarks and eval suites, not intuition.",
}

// Headline metrics pulled from real impact at LimeBalance
export const STATS: Stat[] = [
  { value: "7+", unit: "yrs", label: "shipping full-stack in production" },
  { value: "97", unit: "evals", label: "retrieval & answer cases gating AI releases" },
  { value: "1.5k", unit: "+", label: "automated tests, unit & Playwright E2E" },
  { value: "0.2", unit: "s", label: "page switches, down from 2.4 s" },
]

export const PROJECTS: Project[] = [
  {
    id: "limebalance",
    name: "LimeBalance",
    tagline:
      "Personal-finance & trading-journal platform with a RAG assistant, paid subscriptions and five apps on one API",
    meta: {
      role: "Full-Stack Engineer",
      year: "2022 — Present",
      type: "Platform · Full-Stack & AI",
    },
    live: [
      { label: "Landing", href: "https://limebalance.com/" },
      { label: "Dashboard", href: "https://app.limebalance.com/" },
    ],
    description:
      "A production personal-finance and trading-journal platform — web dashboard, admin panel, Android app, landing page and Telegram bot — that I designed, built and operate end to end. One NestJS + Fastify API on Bun with PostgreSQL / Prisma serves all five apps; a RAG assistant with agentic tool calling (Claude API, self-hosted bge-m3 embeddings, pgvector) answers questions about users' finances in plain language, with eval suites as release gates, per-plan quotas and per-question cost tracking. Traders get Bybit sync, strategies with rule checks, R-multiples, drawdown analytics and FIFO profit on P2P orders; everyone gets multi-currency budgets, goals, debts, recurring payments and receipt scanning with Claude vision.",
    stack: [
      "Node.js",
      "Bun",
      "NestJS",
      "Fastify",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "pgvector",
      "Redis",
      "Claude API",
      "RAG",
      "bge-m3",
      "Claude vision",
      "Tesseract OCR",
      "Zod",
      "OpenAPI",
      "JWT / OAuth",
      "React",
      "Next.js",
      "React Native (Expo)",
      "TanStack Query",
      "Zustand",
      "Mantine",
      "i18next",
      "Docker",
      "Ansible",
      "GitHub Actions",
      "Cloudflare Pages",
      "Sentry",
      "Grafana / Loki",
      "Prometheus",
      "Playwright",
      "Bun test",
    ],
    highlights: [
      {
        metric: "RAG + tools",
        label:
          "AI assistant on Claude API, bge-m3 & pgvector — 5 data tools reuse the app's own services, so answers always match the UI",
      },
      {
        metric: "97 evals",
        label:
          "58 retrieval (hit@k) + 39 answer cases act as release gates — prompt & model regressions caught before users",
      },
      {
        metric: "200+ endpoints",
        label:
          "23-module NestJS + Fastify API on Bun serving 5 apps — subscriptions, Bybit import, JWT / Google / Telegram login",
      },
      {
        metric: "1,500+ tests",
        label:
          "1,349 unit + 171 Playwright E2E, with API mocks typed by the same contracts the backend serves",
      },
      {
        metric: "2 payment rails",
        label:
          "Telegram Stars subscriptions & crypto through one settlement path — a CLI rebuilds lost payments from provider history",
      },
      {
        metric: "11 roles",
        label:
          "the whole production server described in Ansible — plus staging, encrypted backups and a tested restore",
      },
      {
        metric: "34 languages",
        label: "across the web app, Android app and landing, from one typed language list",
      },
      {
        metric: "0 drift",
        label:
          "every request & response defined once in shared Zod schemas — validation, OpenAPI docs and 4 clients",
      },
      {
        metric: "2.4 → 0.2 s",
        label: "page switches in the web dashboard after preloading lazy routes",
      },
      {
        metric: "−360 KB",
        label: "off every page load by moving a spreadsheet parser into its own chunk",
      },
      {
        metric: "1 shared core",
        label:
          "client package behind the dashboard, admin panel and mobile app — analytics, periods, presets, charts, i18n",
      },
      {
        metric: "Full parity",
        label:
          "Expo / React Native app matches the web dashboard — receipt scanning, analytics, trading journal, AI assistant",
      },
    ],
    images: [
      {
        src: "/images/overview.webp",
        caption:
          "Overview — multi-currency balance, income, spend & difference at a glance, with a cash-flow chart and live goal progress",
      },
      {
        src: "/images/assistant.webp",
        caption:
          "AI assistant — plain-language questions about your own finances, answered through tool calls to the app's services",
      },
      {
        src: "/images/trade-journal.webp",
        caption:
          "Trade journal — PnL calendar with daily and weekly results, win rate and average R across imported trades",
      },
      {
        src: "/images/trade-analytics.webp",
        caption:
          "Trade analytics — expectancy, profit factor, max drawdown, streaks and the equity curve",
      },
      {
        src: "/images/strategies.webp",
        caption:
          "Strategies — each setup's results split by whether its entry rules were followed or broken",
      },
      {
        src: "/images/analytics.webp",
        caption:
          "Analytics — income, expenses, saved and savings-rate KPIs with period-over-period trends and a category breakdown",
      },
      {
        src: "/images/transactions.webp",
        caption:
          "Transactions — searchable, filterable ledger with saved presets, bulk actions and receipt scanning",
      },
      {
        src: "/images/categories.webp",
        caption:
          "Categories — every expense bucket ranked by spend, with transaction counts and all-time totals",
      },
      {
        src: "/images/goals.webp",
        caption:
          "Goals — savings targets with progress, amount left and the monthly pace needed to hit each deadline",
      },
    ],
  },
  {
    id: "finanso",
    name: "Finanso",
    tagline: "Financial services platform — account portal, marketing site & real-time data",
    meta: { role: "Frontend Developer", year: "2019 — 2022", type: "Platform · Real-time" },
    live: [{ label: "Site", href: "https://finanso.com/" }],
    description:
      "A financial services platform combining a personal account portal, a multi-page marketing site and real-time data services. I owned the entire frontend — from the component library and build tooling to project structure, the API integration layer and the release process — rewrote the legacy codebase onto a modern stack, and built a real-time WebSocket service for government debt-record data.",
    stack: [
      "JavaScript",
      "TypeScript",
      "React",
      "GatsbyJs",
      "SCSS",
      "WebSocket",
      "Webpack",
      "Gulp",
      "Pug",
      "UI Kit",
    ],
    highlights: [
      {
        metric: "10K+",
        label: "daily active users on the real-time WebSocket debt-record service",
      },
      {
        metric: "−40%",
        label: "build time after rewriting the legacy Pug / Gulp / Webpack codebase",
      },
      {
        metric: "3 teams",
        label: "adopted the company-wide UI kit",
      },
      {
        metric: "Real-time",
        label: "protocol & event schema co-designed with the backend team",
      },
    ],
    images: [
      { src: "/images/finanso-1.webp", caption: "Start" },
      { src: "/images/finanso-2.webp", caption: "Search" },
      { src: "/images/finanso-3.webp", caption: "Loan calculator" },
    ],
  },
]

export const SKILLS: SkillGroup[] = [
  {
    group: "Backend",
    items: [
      "Node.js",
      "Bun",
      "NestJS",
      "Fastify",
      "REST API design",
      "Zod schema contracts",
      "OpenAPI / Swagger",
      "JWT / OAuth",
      "Rate limiting",
      "Cron jobs",
      "Payments & webhooks",
      "WebSocket",
      "GraphQL",
    ],
  },
  {
    group: "AI / LLM",
    items: [
      "RAG",
      "Tool calling / agents",
      "Claude API",
      "Ollama",
      "Embeddings (bge-m3)",
      "Prompt design",
      "Eval suites (hit@k)",
      "LLM cost & token tracking",
      "Vision / OCR (Claude, Tesseract)",
    ],
  },
  {
    group: "Data",
    items: ["PostgreSQL", "pgvector", "Prisma", "Redis", "Distributed locks", "Lua"],
  },
  {
    group: "Infrastructure & Observability",
    items: [
      "Docker",
      "Ansible",
      "GitHub Actions",
      "GitLab CI",
      "Linux VPS",
      "Nginx",
      "Cloudflare",
      "GHCR",
      "Sentry",
      "Grafana",
      "Loki",
      "Prometheus",
      "Grafana Alloy",
    ],
  },
  {
    group: "Architecture & Tooling",
    items: [
      "Monorepos (Bun workspaces)",
      "Shared typed packages",
      "Microfrontends",
      "Module Federation",
      "TypeScript",
      "Biome",
      "ESLint",
    ],
  },
  {
    group: "Testing",
    items: ["Bun test", "Jest", "Playwright (E2E)", "Property-style checks"],
  },
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "React Native (Expo)",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "i18next",
    ],
  },
  {
    group: "UI / Styling",
    items: ["Mantine", "Tailwind CSS", "CSS Modules", "SCSS", "Styled Components", "Storybook"],
  },
]
