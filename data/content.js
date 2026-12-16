// ─────────────────────────────────────────────────────────────────────────────
// All copy for the site lives here. Replace the sample content (projects,
// experience, testimonials, recognition, email, socials) with your own.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  brand: "CODESIGN",
  role: "Product Designer & Engineer",
  email: "hello@codesign.studio",
  location: "Jakarta, Indonesia",
  timezone: "Asia/Jakarta",
  available: "Available for projects",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "Instagram", short: "IG", href: "https://instagram.com/fandy.codesign" },
  { label: "TikTok", short: "TT", href: "https://tiktok.com/@fandy.codesign" },
  { label: "Dribbble", short: "DR", href: "#" },
  { label: "LinkedIn", short: "LI", href: "#" },
];

export const hero = {
  title: "Product Designer & Engineer",
  intro:
    "I help startups and product teams turn complex problems into intuitive, beautiful products — from research and UX to pixel-perfect interfaces and production-ready code.",
  script: "Product Design",
  card: {
    title: "About Me",
    text: "Designer who codes. Obsessed with details, systems and shipping.",
    cta: "See more",
  },
};

export const marquee = [
  "Product Design",
  "UI/UX",
  "Design Systems",
  "Prototyping",
  "React & Next.js",
  "Motion",
  "UX Research",
];

export const about = {
  label: "About",
  // Keep this short (± 10 words) — it's set in a huge display font.
  statement: "I design and build products people love to use.",
  // words (lower-case, no punctuation) highlighted in the accent colour
  highlight: ["design", "build", "love"],
  body: [
    "For 7 years I've worked with fintech, healthcare and SaaS teams as the bridge between design and engineering — from the first sketch in Figma to production-ready code.",
    "That means fewer hand-off gaps, design systems that actually get used, and products that feel as good live as they did in the prototype.",
  ],
  stats: [
    { value: 7, suffix: "+", label: "Years of experience" },
    { value: 50, suffix: "+", label: "Products shipped" },
    { value: 30, suffix: "+", label: "Teams & clients" },
    { value: 12, suffix: "", label: "Awards & features" },
  ],
};

export const projects = [
  {
    slug: "finflow",
    name: "Finflow",
    year: "2025",
    category: "Fintech · iOS & Android",
    role: "Lead Product Designer",
    summary:
      "Redesigned onboarding and money management for a digital bank — turning a 14-step KYC into a guided 4-minute flow for first-time investors.",
    metrics: [
      { value: "+42%", label: "Onboarding completion" },
      { value: "4.8★", label: "App store rating" },
    ],
    tags: ["UX Research", "Mobile", "Prototyping"],
    image: "/assets/projects/finflow.webp",
  },
  {
    slug: "orbit",
    name: "Orbit",
    year: "2025",
    category: "AI SaaS · Web App",
    role: "Product Designer & Frontend",
    summary:
      "Designed and built a conversational analytics workspace where teams ask questions in plain language and get live charts in seconds.",
    metrics: [
      { value: "3×", label: "Faster time-to-insight" },
      { value: "12k", label: "Weekly active users" },
    ],
    tags: ["AI UX", "Dashboard", "React"],
    image: "/assets/projects/orbit.webp",
  },
  {
    slug: "medilink",
    name: "Medilink",
    year: "2024",
    category: "Healthcare · Web & Tablet",
    role: "Senior Product Designer",
    summary:
      "A clinician dashboard that brings vitals, appointments and video consultations into one calm, accessible workspace.",
    metrics: [
      { value: "−35%", label: "Admin time per patient" },
      { value: "AA", label: "WCAG 2.2 compliant" },
    ],
    tags: ["Healthcare", "Accessibility", "Design Ops"],
    image: "/assets/projects/medilink.webp",
  },
  {
    slug: "kanvas",
    name: "Kanvas",
    year: "2024",
    category: "B2B SaaS · Design System",
    role: "Design System Lead",
    summary:
      "A token-based design system with 120+ components in Figma and React, adopted by six product squads across web and mobile.",
    metrics: [
      { value: "60%", label: "Faster UI delivery" },
      { value: "120+", label: "Components shipped" },
    ],
    tags: ["Design Tokens", "Figma", "Storybook"],
    image: "/assets/projects/kanvas.webp",
  },
];

export const archive = [
  { name: "Finflow", type: "Mobile banking app", role: "Product Design", year: "2025", image: "/assets/projects/finflow.webp" },
  { name: "Orbit", type: "AI analytics platform", role: "Design + Frontend", year: "2025", image: "/assets/projects/orbit.webp" },
  { name: "Roamly", type: "Travel booking app", role: "UX/UI Design", year: "2024", image: "/assets/projects/roamly.webp" },
  { name: "Medilink", type: "Telemedicine dashboard", role: "Product Design", year: "2024", image: "/assets/projects/medilink.webp" },
  { name: "Kanvas", type: "Design system", role: "Design Systems", year: "2024", image: "/assets/projects/kanvas.webp" },
  { name: "Pulse", type: "Fitness & wearable app", role: "Product Design", year: "2023", image: "/assets/projects/pulse.webp" },
];

export const services = [
  {
    title: "Product Design",
    text: "End-to-end product thinking — from discovery and user flows to high-fidelity interfaces that solve real business problems.",
    items: ["Product strategy", "User flows", "Wireframes", "High-fidelity UI"],
  },
  {
    title: "UX Research",
    text: "Interviews, usability testing and analytics that replace assumptions with evidence, so every design decision has a reason.",
    items: ["User interviews", "Usability testing", "Journey mapping", "UX audits"],
  },
  {
    title: "Design Systems",
    text: "Scalable, token-based systems that keep products consistent and let teams ship new features without reinventing the wheel.",
    items: ["Design tokens", "Component libraries", "Documentation", "Governance"],
  },
  {
    title: "Frontend Dev",
    text: "I build what I design — fast, accessible, animated interfaces in React and Next.js, with no detail lost in hand-off.",
    items: ["React & Next.js", "Tailwind CSS", "GSAP motion", "Design QA"],
  },
];

export const process = [
  {
    title: "Discover",
    icon: "fa-solid fa-magnifying-glass",
    time: "Week 1",
    text: "Stakeholder workshops, user interviews and a product audit to understand the problem, the users and what success looks like.",
  },
  {
    title: "Define",
    icon: "fa-solid fa-diagram-project",
    time: "Week 2",
    text: "Turning insights into clear priorities: user flows, information architecture and a scope everyone agrees on.",
  },
  {
    title: "Design",
    icon: "fa-solid fa-pen-nib",
    time: "Week 3–6",
    text: "Wireframes to high-fidelity UI and interactive prototypes, tested with real users and refined in tight feedback loops.",
  },
  {
    title: "Deliver",
    icon: "fa-solid fa-rocket",
    time: "Week 6+",
    text: "Production-ready code or developer-ready specs, a documented design system and close QA until it ships.",
  },
];

export const experience = [
  {
    role: "Lead Product Designer",
    company: "Series B Fintech",
    period: "2023 — Present",
    text: "Leading a team of four designers across the consumer app and internal tools. Owning the design system and product discovery.",
  },
  {
    role: "Senior Product Designer",
    company: "AI SaaS Startup",
    period: "2021 — 2023",
    text: "First design hire. Shaped the product from MVP to 10k+ users and built the React component library with engineering.",
  },
  {
    role: "Product Designer & Frontend Dev",
    company: "Freelance",
    period: "2019 — 2021",
    text: "Designed and shipped websites, dashboards and mobile apps for 20+ startups and agencies across Asia and Europe.",
  },
  {
    role: "UI Designer",
    company: "Digital Agency",
    period: "2017 — 2019",
    text: "Crafted interfaces, landing pages and brand visuals for e-commerce and lifestyle brands.",
  },
];

export const stack = [
  { name: "Figma", note: "Interface design", icon: "fa-brands fa-figma" },
  { name: "Framer", note: "Prototyping & sites", icon: "fa-solid fa-bolt" },
  { name: "React", note: "UI engineering", icon: "fa-brands fa-react" },
  { name: "Next.js", note: "Web apps", icon: "fa-solid fa-n" },
  { name: "TypeScript", note: "Typed code", icon: "fa-brands fa-js" },
  { name: "Tailwind", note: "Styling", icon: "fa-solid fa-wind" },
  { name: "GSAP", note: "Motion", icon: "fa-solid fa-wand-magic-sparkles" },
  { name: "Notion", note: "Docs & research", icon: "fa-solid fa-book-open" },
];

export const recognition = [
  { title: "Honorable Mention", by: "Awwwards", year: "2025" },
  { title: "Site of the Day", by: "CSS Design Awards", year: "2025" },
  { title: "Top Product Designer", by: "Dribbble", year: "2024" },
  { title: "Featured Case Study", by: "Behance", year: "2023" },
];

export const testimonials = [
  {
    quote:
      "Rare to find someone who thinks like a PM, designs like a senior designer and ships like an engineer. Our onboarding conversion jumped in the first month.",
    name: "Rina Saputra",
    role: "Head of Product, Fintech",
  },
  {
    quote:
      "The design system completely changed how our squads work. We ship features in days instead of weeks — and everything finally looks consistent.",
    name: "Daniel Hart",
    role: "VP Engineering, B2B SaaS",
  },
  {
    quote:
      "Clear process, beautiful work and zero hand-off drama. They took our rough idea to a polished, tested product faster than we thought possible.",
    name: "Maya Lindqvist",
    role: "Founder, AI Startup",
  },
];

export const notes = [
  {
    tag: "Design Systems",
    title: "Tokens first: scaling a design system to six squads",
    date: "Nov 2025",
    read: "6 min read",
    image: "/assets/gen/note-systems.webp",
  },
  {
    tag: "AI UX",
    title: "Designing interfaces people trust with AI answers",
    date: "Sep 2025",
    read: "8 min read",
    image: "/assets/gen/note-ai.webp",
  },
  {
    tag: "Process",
    title: "Killing the hand-off: how designers who code ship faster",
    date: "Jul 2025",
    read: "5 min read",
    image: "/assets/gen/note-handoff.webp",
  },
];

export const contact = {
  script: "Have an idea?",
  title: ["Let's work", "together"],
  text: "Tell me about your product, your users and what you want to achieve. I usually reply within 24 hours.",
};
