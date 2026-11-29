/**
 * All the text on the site lives here. Edit this file to update the portfolio.
 */
export const profile = {
  name: "Pritish Nair",
  firstName: "Pritish",
  lastName: "Nair",
  initials: "PN",
  title: "Full Stack Developer",
  currentRole: "Lead Front End Developer",
  company: "Techmojo Solutions",
  location: "Kadapra, India",
  // Set in .env.local (see .env.example). Email buttons are hidden while empty.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: "+91 79870 86070",
  linkedin: "https://www.linkedin.com/in/pritish-nair-80ba63109",
  // Plain links to files in public/ need the base path added by hand.
  resume: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Pritish_Nair_Resume.pdf`,
  description:
    "Full Stack Developer with 4+ years of experience building scalable web applications with React, Next.js, TypeScript and Node.js.",
  intro:
    "I build fast, scalable web applications with React, Next.js, TypeScript and Node.js — from real-time interfaces to the APIs behind them.",
  roles: [
    "Full Stack Developer",
    "React & Next.js Engineer",
    "Real-Time Systems Builder",
    "Performance Optimizer",
  ],
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "highlights", label: "Highlights" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  paragraphs: [
    "I'm a Full Stack Developer with 4+ years of software development experience. My work spans frontend architecture, REST API development and integration, server-side rendering, real-time systems and reusable component design.",
    "I've owned products end to end — from complex user journeys to production support — on a globally deployed sportsbook platform, and I now lead front-end work on an online classifieds marketplace with an AI-first engineering workflow.",
  ],
  stats: [
    { value: 4, suffix: "+", label: "Years building software" },
    { value: 30, suffix: "%", label: "Faster page loads after SSR migration" },
    { value: 5, suffix: "", label: "International markets launched" },
    { value: 15, suffix: "+", label: "Stories delivered in ~3.5 months" },
  ],
  pillars: [
    {
      icon: "layout",
      title: "Frontend Architecture",
      text: "Scalable React and Next.js apps, monorepos, SDK-based components and Storybook documentation.",
    },
    {
      icon: "server",
      title: "APIs & Backend",
      text: "REST APIs with Node.js, Express.js and MongoDB, designed and integrated cleanly.",
    },
    {
      icon: "pulse",
      title: "Real-Time Systems",
      text: "RxJS and WebSocket pipelines for live data with controlled, efficient rendering.",
    },
    {
      icon: "bolt",
      title: "Performance & SEO",
      text: "SSR, code splitting, lazy loading, memoization and custom virtualization.",
    },
  ],
} as const;

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "SCSS", "Responsive Design"],
  },
  {
    title: "Backend & Database",
    skills: ["Node.js", "Express.js", "REST API Development", "MongoDB"],
  },
  {
    title: "Performance & SEO",
    skills: ["SSR", "SEO", "FCP", "Lazy Loading", "Code Splitting", "Memoization", "Virtualization"],
  },
  {
    title: "AI & Agentic Development",
    skills: [
      "Agentic Coding",
      "Model Context Protocol (MCP)",
      "Claude Code",
      "GitHub Copilot",
      "OpenAI Codex",
      "Prompt Engineering",
    ],
  },
  {
    title: "State & Real-Time",
    skills: ["Redux Toolkit", "Context API", "RxJS", "WebSockets", "REST APIs"],
  },
  {
    title: "Tools & Practices",
    skills: ["Git", "Storybook", "Monorepo", "Agile / Scrum", "Chrome DevTools"],
  },
] as const;

export const experience = {
  role: "Lead Front End Developer",
  company: "Techmojo Solutions Pvt Ltd",
  projects: [
    {
      name: "Mudah.my",
      kind: "Online Classifieds Marketplace · Malaysia · Client project",
      period: "Aug 2026 — Present",
      current: true,
      award: "",
      points: [
        "Migrated the seller dashboard and management web apps to remediate a Node.js security vulnerability, upgrading 11 modules across shared components, routing, deals, credits and gallery.",
        "Ported the Stripe payment flow and protobuf-based API hooks and state stores to the upgraded stack; rewrote the test suite, fixed intermittent CI failures and triaged Sentry production errors.",
        "Drove an AI-first workflow with Claude Code for implementation, debugging, test generation and technical documentation, reviewing all AI-generated code; delivered 15+ stories in ~3.5 months.",
        "Led technical discovery for seller listing onboarding from external platforms and evaluated a computer vision pipeline (YOLOv8, MAT inpainting) for listing photos.",
      ],
      stack: ["Node.js", "Stripe", "Protobuf", "Sentry", "Claude Code", "YOLOv8"],
    },
    {
      name: "PPBet",
      kind: "Global Sportsbook Platform",
      period: "Jul 2022 — Aug 2026",
      current: false,
      award:
        "Recognized by TechMojo and Product stakeholders for independently owning the Horse & Greyhound Racing vertical end to end — complex betting journeys, market groupings, bet types and bet-slip integration. The vertical supported approximately 30% of the platform's UK market revenue.",
      points: [
        "Developed and launched a scalable sportsbook application across five international markets — the UK, Germany, Spain, Japan and Turkey — with multi-language localization and market-specific configuration.",
        "Led migration to Next.js with server-side rendering, improving page-load time by 30% while strengthening SEO and First Contentful Paint.",
        "Engineered custom horizontal and vertical virtualization using IntersectionObserver and ResizeObserver for screens with hundreds of markets and thousands of selections, reducing DOM load and preserving smooth scrolling.",
        "Built reusable React hooks with RxJS and WebSockets for real-time odds and market updates, price-change detection, controlled subscriptions and efficient rendering.",
        "Improved rendering performance using Chrome DevTools, React.memo, useMemo, useCallback, lazy loading and code splitting, plus a custom inertia-enabled swiper.",
        "Delivered SDK-based web components in a monorepo with runtime theme and style loading and Storybook documentation; collaborated with Product, UI/UX, Backend, QA and clients through Agile/Scrum while resolving production issues.",
      ],
      stack: ["Next.js", "React", "TypeScript", "RxJS", "WebSockets", "Storybook", "Monorepo"],
    },
  ],
};

export const education = [
  {
    degree: "M.S. / M.Sc. in Computers",
    school: "International Institute of Information Technology, Hyderabad",
    year: "2022",
  },
  {
    degree: "B.Tech in Electronics & Telecommunication Engineering",
    school: "Technocrats Institute of Technology, Bhopal",
    year: "2018",
  },
] as const;

export const languages = ["English", "Hindi", "Malayalam"] as const;
