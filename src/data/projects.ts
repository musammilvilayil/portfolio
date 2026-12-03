/**
 * Every project in the portfolio. Facts here come from each project's own
 * repository, README and live site. Screenshots were captured from the live
 * sites (December 2026) and live in src/assets/work as <shot>.webp,
 * <shot>-2.webp, <shot>-m.webp and <shot>-sm.webp.
 */

export type ProjectKind = "web" | "commerce" | "product" | "ai" | "systems";

export type ProjectTheme = {
  /** panel background */
  bg: string;
  /** main text on bg */
  fg: string;
  /** brand accent (fills, rules, the glyph) */
  accent: string;
  /** secondary text on bg */
  muted: string;
  /** text colour to place on top of the accent */
  onAccent: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  kind: ProjectKind;
  credit: string;
  place?: string;
  summary: string;
  built: string[];
  stack: string[];
  live?: string;
  repo?: string;
  /** key into src/assets/work, when the project has a live site */
  shot?: string;
  /** a second desktop screenshot exists (<shot>-2.webp) */
  shot2?: boolean;
  featured?: boolean;
  status: "Live" | "Source" | "Private";
  theme: ProjectTheme;
};

export const KIND_LABELS: Record<ProjectKind, string> = {
  web: "Websites & brands",
  commerce: "Commerce",
  product: "Apps & SaaS",
  ai: "AI & data",
  systems: "Mobile, IoT & tools",
};

const GH = "https://github.com/musammilvilayil";

export const PROJECTS: Project[] = [
  {
    slug: "zenith-softworks",
    name: "Zenith Softworks",
    tagline: "My studio’s website, drawn as one architectural drawing set.",
    category: "Studio website",
    kind: "web",
    credit: "My studio · Design & development",
    place: "Kollam, Kerala",
    summary:
      "The website for Zenith Softworks, the development studio I run in Kollam. Every page is a numbered sheet from an architect’s drawing set: navy linework, a single redline accent for actions, and a hero “scope drawing” where ticking a service plots it into an SVG elevation.",
    built: [
      "26 prerendered routes, including city landing pages and 18 long-form guides",
      "Tick-to-draw SVG scope drawing and a GSAP-plotted process chain",
      "Enquiry API on Vercel with honeypot, validation and a WhatsApp fallback",
      "A written design system (DESIGN.md) and an SEO plan with structured data",
    ],
    stack: ["React 19", "Vite", "Tailwind CSS v4", "GSAP", "React Router", "Vercel"],
    live: "https://zenithsoftworks.in/",
    repo: `${GH}/zenith`,
    shot: "zenith",
    shot2: true,
    featured: true,
    status: "Live",
    theme: { bg: "#f5f7f9", fg: "#0e2742", accent: "#c73519", muted: "#475b70", onAccent: "#ffffff" },
  },
  {
    slug: "growxpace",
    name: "GrowXpace",
    tagline: "A strategy-first digital marketing agency in Kollam.",
    category: "Agency website · Company work",
    kind: "web",
    credit: "Company work · GrowXpace",
    place: "Kollam, Kerala",
    summary:
      "GrowXpace is a strategy-focused digital marketing agency in Kollam. As part of my work with the company I contributed to the development of its website: a dark, confident stage with one yellow accent, a centred hero with a bottom meta bar, numbered sections and a giant wordmark footer.",
    built: [
      "Centred hero with a bottom meta bar and a scroll cue",
      "Scroll-pinned showcase and hover-dim list rows",
      "Pill buttons with arrow discs and numbered section labels",
      "Giant wordmark footer that closes every page",
    ],
    stack: ["Web development", "Responsive UI", "Motion"],
    live: "https://www.growxpace.com/",
    shot: "growxpace",
    shot2: true,
    featured: true,
    status: "Live",
    theme: { bg: "#070707", fg: "#f5f3ee", accent: "#f4d21c", muted: "#a5a39c", onAccent: "#070707" },
  },
  {
    slug: "vilayil-gardens",
    name: "Vilayil Gardens",
    tagline: "A bilingual nursery & landscaping site with a monsoon-video hero.",
    category: "Nursery & landscaping",
    kind: "web",
    credit: "Business website · Design & development",
    place: "Mynagappally, Kollam",
    summary:
      "A website for a plant nursery and garden-design service in Mynagappally, Kollam: “Grow Beautiful Spaces.” A full-bleed background-video hero, an editorial serif voice, a filterable plant catalogue and an English ⇄ Malayalam switch tuned for Malayalam’s line-height and conjuncts.",
    built: [
      "English ⇄ Malayalam switch, remembered per visitor, with script-aware typography",
      "Filterable plant catalogue with one-tap WhatsApp enquiries",
      "Hover list with a sticky photo on desktop, swipeable slides on mobile",
      "LocalBusiness, WebSite and FAQPage JSON-LD, with no animation library at all",
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "next/font", "Vercel"],
    live: "https://vilayil-gardens.vercel.app/",
    repo: `${GH}/vilayil`,
    shot: "vilayil",
    shot2: true,
    featured: true,
    status: "Live",
    theme: { bg: "#183c2b", fg: "#f5f2e8", accent: "#d7e5cb", muted: "#b7c8b0", onAccent: "#183c2b" },
  },
  {
    slug: "poonkavanam",
    name: "Poonkavanam",
    tagline: "Garden works & plants in Thiruvalla, in the shop poster’s own colours.",
    category: "Garden works & plants",
    kind: "web",
    credit: "Business website · Design & development",
    place: "Thiruvalla, Kerala",
    summary:
      "A five-page site for a garden works and plants business at Thirumoolapuram, Thiruvalla. The palette is lifted straight from the shop’s printed poster — deep leaf green, sunflower yellow, lime and berry — and the whole site was redesigned mobile-first with a thumb-reach dock and Motion animations.",
    built: [
      "27 plants in 5 categories, each with a WhatsApp “Enquire” button",
      "Works gallery filtered by service, with a photo viewer",
      "Enquiry form that composes a WhatsApp message, plus call and map actions",
      "Mobile dock navigation, marquees, parallax works and a film-grain texture",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Motion"],
    live: "https://poonkavanm.vercel.app/",
    shot: "poonkavanam",
    shot2: true,
    featured: true,
    status: "Live",
    theme: { bg: "#0b2412", fg: "#f8f5ea", accent: "#ffd21a", muted: "#b9c9ad", onAccent: "#0b2412" },
  },
  {
    slug: "mama-coco",
    name: "Mama Coco",
    tagline: "A homemade snacks brand with brutalist artisanal swagger.",
    category: "Food brand & ordering",
    kind: "commerce",
    credit: "Brand website · Design & development",
    place: "Chelamattom, Ernakulam",
    summary:
      "Mama Coco makes homemade cookies, bars, choco treats and mixes in a home kitchen in Chelamattom, Ernakulam. The owner pinned the direction — brutalist artisanal luxury — so the site runs on oversized condensed type, asymmetry and background-free product cutouts, with a cart and a gift hamper that send the order on WhatsApp.",
    built: [
      "Pantry, table and gift-hamper builder sharing one product catalogue",
      "Order flow that composes a WhatsApp message, with no payment gateway needed",
      "Background-free product cutouts made from the original photographs",
      "“Ask the price” fallback for any product without a confirmed price",
    ],
    stack: ["React 19", "Vite", "GSAP"],
    live: "https://mama-blue-three.vercel.app/",
    repo: `${GH}/mama`,
    shot: "mama",
    shot2: true,
    featured: true,
    status: "Live",
    theme: { bg: "#2a120a", fg: "#fff3dd", accent: "#ffb21a", muted: "#d8bf9f", onAccent: "#2a120a" },
  },
  {
    slug: "aishwariyam",
    name: "Aishwariyam",
    tagline: "A traditional gold jewellery storefront in wine and gold.",
    category: "Jewellery storefront",
    kind: "commerce",
    credit: "Storefront · Design & development",
    summary:
      "A jewellery storefront themed on the Aishwariyam logo: wine background, golden lotus and ivory lettering. Shoppers browse collections, keep a wishlist, fill a bag and send the order on WhatsApp — all from a static host.",
    built: [
      "Shop, collections, product pages, bag, wishlist and checkout on a hash router",
      "Bag and wishlist saved in the browser; the order goes out as a WhatsApp message",
      "Scroll reveals, parallax and count-up motion helpers",
      "Care, shipping, returns, privacy and terms pages",
    ],
    stack: ["React 19", "Vite", "Framer Motion"],
    live: "https://jewellery-ten-kappa.vercel.app/",
    repo: `${GH}/jewellery`,
    shot: "aishwariyam",
    shot2: true,
    featured: true,
    status: "Live",
    theme: { bg: "#3b151d", fg: "#f8f4ec", accent: "#e8d6b5", muted: "#cdb6a6", onAccent: "#3b151d" },
  },
  {
    slug: "opspilot-ai",
    name: "OpsPilot AI",
    tagline: "Turns failed CI runs into evidence-backed answers.",
    category: "AI + DevOps incident intelligence",
    kind: "ai",
    credit: "Product · Full-stack & AI",
    summary:
      "An incident-management platform that turns failed GitHub Actions runs into structured evidence, root-cause analysis, confidence scores and approval-based recovery plans — without letting AI make unchecked code changes.",
    built: [
      "Verified GitHub workflow webhooks feeding an incident pipeline",
      "Evidence-linked failure analysis with confidence scoring",
      "Redis + BullMQ background jobs and PostgreSQL incident history",
      "Python FastAPI analysis service, with human approval before any code-changing action",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "BullMQ", "FastAPI", "Docker"],
    live: "https://opspilot-web-ztwr.onrender.com/",
    repo: `${GH}/OpsPilot-AI-your-flagship`,
    shot: "opspilot",
    shot2: true,
    featured: true,
    status: "Live",
    theme: { bg: "#050912", fg: "#f3f8ff", accent: "#65e6c4", muted: "#8fa4bb", onAccent: "#050912" },
  },
  {
    slug: "megham",
    name: "MEGHAM",
    tagline: "Private file storage you can share from.",
    category: "Cloud storage product",
    kind: "product",
    credit: "Product · Full-stack",
    summary:
      "A cloud-storage workspace built around fast file journeys: upload, organise into folders, search and preview, then share by link or by email with access that can expire or be revoked.",
    built: [
      "Private-by-default files with expiring, revocable share links",
      "Folders, bulk actions, search and in-browser preview",
      "Parallel direct uploads with per-file progress",
      "Activity history plus admin and moderation views",
    ],
    stack: ["Next.js 16", "React", "TypeScript", "MongoDB", "Cloudinary"],
    live: "https://megham-six.vercel.app/",
    repo: `${GH}/Megham`,
    shot: "megham",
    shot2: true,
    featured: true,
    status: "Live",
    theme: { bg: "#eef3fc", fg: "#0f172a", accent: "#2563eb", muted: "#475569", onAccent: "#ffffff" },
  },
  {
    slug: "malhar",
    name: "Malhar",
    tagline: "A journey of faith, learning and service, told cinematically.",
    category: "Institution website",
    kind: "web",
    credit: "Institution website · Design & development",
    summary:
      "A story-led website for Malhar Noori Islami Tha’eleemi, with cinematic visual pacing, horizontal story journeys, motion-rich galleries and an editorial presentation built for desktop and mobile.",
    built: [
      "Horizontal story sections that auto-slide on mobile",
      "Cinematic overlays and image choreography",
      "Motion-focused campus gallery",
      "Admissions, donation, media and ventures sections",
    ],
    stack: ["React", "TypeScript", "Vite", "Motion", "Vercel"],
    live: "https://malhar2.vercel.app/",
    repo: `${GH}/malhar`,
    shot: "malhar",
    status: "Live",
    theme: { bg: "#17140f", fg: "#f6f0e2", accent: "#d9a441", muted: "#b9ad97", onAccent: "#17140f" },
  },
  {
    slug: "misma",
    name: "MISMA",
    tagline: "An organic baby-wear boutique on the MERN stack.",
    category: "E-commerce platform",
    kind: "commerce",
    credit: "Storefront · Full-stack",
    place: "Kollam, Kerala",
    summary:
      "A boutique store for organic cotton baby girls’ wear: accounts, product discovery, a persistent cart, server-validated checkout and a protected admin for orders and inventory.",
    built: [
      "Customer accounts and a persistent cart",
      "Server-validated checkout with owner-or-admin order access",
      "Inventory management with restricted Cloudinary uploads",
      "CORS, rate limiting and security headers on the API",
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT", "Cloudinary"],
    live: "https://frontend-sandy-omega-90.vercel.app/",
    repo: `${GH}/MISMA`,
    shot: "misma",
    status: "Live",
    theme: { bg: "#fbf6f1", fg: "#2b2422", accent: "#c76b86", muted: "#6b5d58", onAccent: "#ffffff" },
  },
  {
    slug: "projexify",
    name: "Projexify",
    tagline: "Project incubation, mentoring and an academic-project storefront.",
    category: "Multi-role web platform",
    kind: "product",
    credit: "Product · Full-stack",
    summary:
      "Projexify is a multi-role platform where centres publish projects, students enrol, mentors are assigned by capacity and teams collaborate in an authenticated virtual lab. Its live site is the storefront for academic web and Android projects.",
    built: [
      "Admin, centre admin, mentor and student roles with JWT and bcrypt",
      "Capacity-aware mentor assignment, milestones and progress tracking",
      "Socket.IO virtual lab, Jitsi meetings and protected ZIP assets",
      "Optional Gemini helpers for mentoring and pricing",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Socket.IO", "JWT", "Gemini"],
    live: "https://projexify.vercel.app/",
    repo: `${GH}/Projexify`,
    shot: "projexify",
    shot2: true,
    status: "Live",
    theme: { bg: "#070915", fg: "#eef0ff", accent: "#8b6bff", muted: "#a3a8c8", onAccent: "#ffffff" },
  },
  {
    slug: "lifedrop",
    name: "LifeDrop",
    tagline: "A community blood-donor directory for Kerala.",
    category: "Community platform",
    kind: "product",
    credit: "Community project · Full-stack",
    place: "Mynagappally, Kollam",
    summary:
      "An emergency blood-donor directory for a community in Mynagappally. Mobile-first, searchable by blood group, district and town, with call and WhatsApp buttons that appear only when a donor has consented.",
    built: [
      "Filters across all 8 blood groups and Kerala’s 14 districts",
      "“Available now” versus “resting” availability for every donor",
      "One-tap call and a pre-filled WhatsApp emergency request",
      "Contact details shown only with the donor’s explicit consent",
    ],
    stack: ["React 19", "Vite", "Tailwind CSS 4"],
    live: "https://bloodpmbrozz.vercel.app/",
    repo: `${GH}/bloodpmbrozz`,
    shot: "lifedrop",
    status: "Live",
    theme: { bg: "#0b1d30", fg: "#eef6ff", accent: "#22c08a", muted: "#9db2c7", onAccent: "#06231a" },
  },
  {
    slug: "fito",
    name: "FITO",
    tagline: "Gym management where AI drafts plans and trainers approve them.",
    category: "Multi-tenant SaaS",
    kind: "product",
    credit: "Product · Full-stack",
    summary:
      "A gym management and fitness platform for owners, front desk, trainers and members: memberships, payments and receipts, QR attendance, trainer workflows and AI workout drafts that never reach a member without a trainer’s approval. Each gym’s data is isolated with Postgres row-level security.",
    built: [
      "Memberships, part payments, freezes and PDF receipts numbered per financial year",
      "QR check-in by phone camera, USB or Bluetooth scanner, or name search",
      "AI plan drafts checked against limitations, equipment and session length",
      "Multi-tenant PostgreSQL with row-level security behind a versioned REST API",
    ],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle", "Tailwind CSS 4", "Vitest", "Playwright"],
    repo: `${GH}/fito`,
    status: "Source",
    theme: { bg: "#090b0a", fg: "#f5f7f4", accent: "#b8f34a", muted: "#a3aaa3", onAccent: "#090b0a" },
  },
  {
    slug: "sicn",
    name: "SICN",
    tagline: "Indoor navigation across eight floors of a real college.",
    category: "Campus navigation system",
    kind: "product",
    credit: "Academic system · Full-stack",
    place: "Bishop Jerome Institute, Kollam",
    summary:
      "Smart Indoor College Navigation: a pan-and-zoom map drawn from the college’s architectural floor plans across eight floors, with A* turn-by-turn routing, QR checkpoints, live location-sharing rooms and optional AR camera guidance.",
    built: [
      "Multi-floor SVG map from the real drawings, with A* routing and an accessible-route toggle",
      "QR checkpoint scanner and printable campus QR plaques",
      "Faculty finder driven by live timetables, with role-gated editing",
      "Socket.IO location-sharing rooms and WebRTC AR guidance with a 2D fallback",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Socket.IO"],
    repo: `${GH}/sicn`,
    status: "Source",
    theme: { bg: "#0d1b36", fg: "#eef4ff", accent: "#4cc3ff", muted: "#9fb3d1", onAccent: "#0d1b36" },
  },
  {
    slug: "vdyo",
    name: "VDYO",
    tagline: "An AI video-editing studio: upload, brief, render, revise.",
    category: "AI media product",
    kind: "ai",
    credit: "Product · Full-stack & AI",
    summary:
      "A web-first video-editing workspace. Customers upload clips, images and music to private storage, an AI Director writes the brief and picks usable moments from sampled frames, and an FFmpeg worker renders, checks and versions the edit, with captions and revisions.",
    built: [
      "Signed uploads to private S3-compatible storage",
      "Vision-model frame sampling to select and order usable moments",
      "Redis + BullMQ render queue with an FFmpeg and FFprobe worker",
      "Clerk auth, per-user scoping, captions and versioned revisions",
    ],
    stack: ["React", "Vite", "Express", "MongoDB", "Clerk", "Redis", "BullMQ", "FFmpeg", "OpenAI"],
    repo: `${GH}/vdyo`,
    status: "Source",
    theme: { bg: "#130d20", fg: "#f6f0ff", accent: "#ff6fb5", muted: "#b6a8cc", onAccent: "#130d20" },
  },
  {
    slug: "atlas",
    name: "Atlas",
    tagline: "A multi-market AI paper-trading workspace.",
    category: "AI & finance research",
    kind: "ai",
    credit: "Personal research · Full-stack & ML",
    summary:
      "A personal AI research and autonomous paper-trading workspace across stocks, crypto, forex and commodities, starting from a ₹25,000 paper account. Real-money execution is deliberately not implemented.",
    built: [
      "Gradient-boosting signal model with EMA and VWAP confirmation",
      "SQLite paper ledger with fees, slippage, P&L and stop-loss monitoring",
      "Hard risk limits: 0.5% per trade and a 2% daily drawdown guard",
      "Backtests and out-of-sample walk-forward evaluation",
    ],
    stack: ["Python", "FastAPI", "scikit-learn", "React", "Vite", "SQLite", "Docker"],
    repo: `${GH}/trading`,
    status: "Source",
    theme: { bg: "#06140e", fg: "#eafbf2", accent: "#3ee08f", muted: "#9cc2ae", onAccent: "#06140e" },
  },
  {
    slug: "neurotwin",
    name: "NeuroTwin",
    tagline: "An EEG research prototype with a digital-twin record.",
    category: "AI research prototype",
    kind: "ai",
    credit: "Research prototype · Full-stack & ML",
    summary:
      "An academic research prototype that combines scalp-EEG preprocessing, an experimental deep-learning model and longitudinal patient-context records behind role-based access. Research only, and clearly not a medical device.",
    built: [
      "EDF upload, validation and MNE-based EEG preprocessing",
      "Multi-scale dilated temporal CNN inference service",
      "18-channel waveform and score-timeline visualisation",
      "Admin, doctor, patient and caregiver roles with audit events and PDF summaries",
    ],
    stack: ["React", "Vite", "Express", "MongoDB", "FastAPI", "MNE-Python", "TensorFlow"],
    repo: `${GH}/neurotwin`,
    status: "Source",
    theme: { bg: "#0b0f22", fg: "#eef0ff", accent: "#a58bff", muted: "#a5abc9", onAccent: "#0b0f22" },
  },
  {
    slug: "nexa",
    name: "NEXA",
    tagline: "A local-first personal AI kernel with audited skills.",
    category: "AI agent platform",
    kind: "ai",
    credit: "Personal research · Python",
    summary:
      "A local-first autonomous personal AI platform built around a standalone kernel rather than a chatbot. Language models can interpret and propose, but every executable action passes deterministic skill validation, a risk policy and an audit ledger.",
    built: [
      "Kernel with a context bus, skill registry, security gate, dispatcher and audit ledger",
      "Ollama, Gemini and subprocess model bridges",
      "Trading skills with a risk engine, backtester and kill switch",
      "Teacher–student learning loop: a Gemini teacher and an Ollama student",
    ],
    stack: ["Python", "Ollama", "Gemini", "pytest"],
    repo: `${GH}/nexa`,
    status: "Source",
    theme: { bg: "#0c0c0c", fg: "#f2f2f2", accent: "#e8e8e8", muted: "#a3a3a3", onAccent: "#0c0c0c" },
  },
  {
    slug: "finance-ai",
    name: "Finance AI",
    tagline: "Bank-statement import, ML categories and spending forecasts.",
    category: "Academic ML project",
    kind: "ai",
    credit: "Academic project · Python & ML",
    summary:
      "A personal finance and subscription tracker that imports PDF (even password-protected) or CSV bank statements, de-duplicates overlapping imports, categorises transactions with a model that learns from corrections, and forecasts next month’s spending.",
    built: [
      "Statement preview before anything is saved, and undoable imports",
      "One-to-one duplicate matching across overlapping statements",
      "TF-IDF + logistic-regression categoriser with a measured evaluation",
      "Subscription detection, forecasts, budgets and anomaly alerts",
    ],
    stack: ["Python", "Flask", "SQLite", "scikit-learn", "Chart.js"],
    repo: `${GH}/expense-tracker`,
    status: "Source",
    theme: { bg: "#0e1522", fg: "#eef4ff", accent: "#6aa8ff", muted: "#9fb0c8", onAccent: "#0e1522" },
  },
  {
    slug: "carematrix",
    name: "CareMatrix",
    tagline: "Hospital operations intelligence and forecasting.",
    category: "Healthcare intelligence",
    kind: "ai",
    credit: "Product · Private repository",
    summary:
      "An AI-driven business-intelligence platform for hospital operations, forecasting and decision support, shaped around the way hospital teams actually work.",
    built: [
      "Operational intelligence views for hospital teams",
      "Forecasting and decision-support workflows",
    ],
    stack: ["AI", "Business intelligence", "Forecasting"],
    status: "Private",
    theme: { bg: "#06191b", fg: "#eafcfb", accent: "#2fd3c2", muted: "#98c3c0", onAccent: "#06191b" },
  },
  {
    slug: "ai-kanban",
    name: "AI Kanban",
    tagline: "A Kanban board that turns sentences, or your voice, into tasks.",
    category: "Productivity app",
    kind: "product",
    credit: "Product · Full-stack",
    summary:
      "A full-stack MERN Kanban workspace with drag and drop across five workflow columns, AI task parsing from plain sentences, and browser voice input.",
    built: [
      "Five columns from To do to Approved, with drag and drop",
      "AI task parsing with the OpenAI SDK",
      "Voice-to-text input through the Web Speech API",
      "Optimistic status updates with rollback when the API fails",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Express", "MongoDB", "OpenAI"],
    repo: `${GH}/kamban`,
    status: "Source",
    theme: { bg: "#15111d", fg: "#f6f1ff", accent: "#ff8a3d", muted: "#b5aac6", onAccent: "#15111d" },
  },
  {
    slug: "spendyy",
    name: "Spendyy",
    tagline: "A private, offline-first money and loan manager.",
    category: "Personal finance PWA",
    kind: "product",
    credit: "Personal product · Front-end",
    summary:
      "A personal finance and loan manager that keeps every record on the device in IndexedDB: no backend, no login, no cloud. It tracks the spendable balance after loan reserves, EMIs, one-time loans, income and expenses.",
    built: [
      "Spendable balance = cash minus the outstanding loan reserve",
      "EMI and one-time loan flows with repayment history",
      "Monthly summaries, reports and an editable essentials budget",
      "JSON backup and restore, plus offline app-shell caching",
    ],
    stack: ["JavaScript", "IndexedDB", "PWA", "Service worker"],
    repo: `${GH}/spendyy`,
    status: "Source",
    theme: { bg: "#0e1913", fg: "#ecfbf1", accent: "#5fe08a", muted: "#9cc0a8", onAccent: "#0e1913" },
  },
  {
    slug: "crossing",
    name: "Crossing",
    tagline: "Railway level-crossing awareness, as a mobile-first PWA.",
    category: "Civic-tech prototype",
    kind: "product",
    credit: "Prototype · Front-end & maps",
    place: "Kollam, Kerala",
    summary:
      "A mobile-first prototype for railway level-crossing awareness: a map-led dashboard, a crossing directory and route lookup with up to three options, clearly labelled as illustrative sample data rather than an official railway feed.",
    built: [
      "Leaflet + OpenStreetMap dashboard with status indicators",
      "Route lookup through Nominatim and OSRM, with crossing-proximity checks",
      "Operator console to simulate status changes",
      "Installable PWA shell with offline caching",
    ],
    stack: ["JavaScript", "Leaflet", "OpenStreetMap", "OSRM", "PWA"],
    repo: `${GH}/railway`,
    status: "Source",
    theme: { bg: "#171710", fg: "#fbf8e8", accent: "#ffcf24", muted: "#c3bd9a", onAccent: "#171710" },
  },
  {
    slug: "she-shield",
    name: "SHE-Shield",
    tagline: "An Android + ESP32 wearable safety ecosystem.",
    category: "Mobile & IoT",
    kind: "systems",
    credit: "Academic system · Android & firmware",
    summary:
      "A multi-trigger safety system built on “safety at the speed of a gesture.” A tap on the phone, a shake, or a press on a discreet BLE wearable sends alerts with location to trusted contacts, with background evidence capture and a GSM fallback.",
    built: [
      "Manual, shake and wearable SOS triggers",
      "GPS sharing and emergency calls to trusted contacts",
      "Background evidence capture",
      "ESP32 BLE wearable firmware with a GSM fallback",
    ],
    stack: ["Android", "Java", "Firebase", "BLE", "ESP32", "GSM"],
    repo: `${GH}/she-sheild`,
    status: "Source",
    theme: { bg: "#1d0c16", fg: "#fff0f5", accent: "#ff6f93", muted: "#cfa5b6", onAccent: "#1d0c16" },
  },
  {
    slug: "wifiguard",
    name: "WiFiGuard",
    tagline: "A Windows home-network monitor. Monitoring only.",
    category: "Network tool",
    kind: "systems",
    credit: "Personal tool · Python",
    summary:
      "A Windows home-network monitor that shows active devices, alerts on new or unknown ones and estimates which router each device uses. It runs on the Python standard library plus pywin32, and deliberately leaves out device blocking and any CAPTCHA bypass.",
    built: [
      "ARP-sweep discovery that finds devices even when they block ping",
      "New-device alerts through Windows toasts and the event log",
      "Router and signal estimates from pasted client lists",
      "Local dashboard served on the machine itself",
    ],
    stack: ["Python", "pywin32", "Windows"],
    repo: `${GH}/WiFiGuard`,
    status: "Source",
    theme: { bg: "#07161b", fg: "#e9fbff", accent: "#3fd6f0", muted: "#98bcc6", onAccent: "#07161b" },
  },
];

export const FEATURED = PROJECTS.filter((p) => p.featured);

export const LIVE_COUNT = PROJECTS.filter((p) => p.live).length;

export function projectBySlug(slug: string | null | undefined) {
  return PROJECTS.find((p) => p.slug === slug);
}
