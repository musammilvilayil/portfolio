/** Copy for the services, method, stack and journey sections. */

export const SERVICES = [
  {
    no: "01",
    title: "Brand & business websites",
    body: "Story-led sites for shops, studios and institutions, each with its own design system, motion, local SEO and a WhatsApp-first enquiry flow.",
    proof: ["Zenith Softworks", "Vilayil Gardens", "Poonkavanam", "Malhar"],
  },
  {
    no: "02",
    title: "E-commerce & ordering",
    body: "Catalogues, carts, hampers and wishlists, with orders sent on WhatsApp or through a server-validated checkout and a protected admin.",
    proof: ["Mama Coco", "Aishwariyam", "MISMA"],
  },
  {
    no: "03",
    title: "Web apps & SaaS",
    body: "Multi-role dashboards with access control, real-time features, payments and reports on Next.js, Node, PostgreSQL and MongoDB.",
    proof: ["FITO", "MEGHAM", "Projexify", "SICN"],
  },
  {
    no: "04",
    title: "AI, data & automation",
    body: "AI that shows its evidence: background jobs, ML pipelines and model-assisted workflows with a human approving anything that matters.",
    proof: ["OpsPilot AI", "VDYO", "Atlas", "NeuroTwin"],
  },
] as const;

export const METHOD = [
  {
    no: "01",
    title: "Requirement first, never template first",
    body: "Every build starts with who the visitors are, what they need to do and what success looks like. Then the scope is written down before a single screen is drawn.",
    evidence: "Zenith Softworks scopes every project in writing before work begins.",
  },
  {
    no: "02",
    title: "Give every brand its own world",
    body: "A design system per project: a palette taken from the logo or the shop poster, a type pairing, motion rules and a written DESIGN.md, so the site could only belong to that brand.",
    evidence: "Poonkavanam’s greens and sunflower yellow come straight from its printed poster.",
  },
  {
    no: "03",
    title: "Mobile-first, Kerala-first",
    body: "Most visitors arrive on a phone, so navigation sits within thumb reach, enquiries open WhatsApp with the message already written, and Malayalam gets its own line-height and spacing.",
    evidence: "Vilayil Gardens switches between English and Malayalam and remembers the choice.",
  },
  {
    no: "04",
    title: "Ship it properly, then hand it over",
    body: "Structured data, sitemaps, reduced-motion fallbacks and honest labels on stock photos, plus a README that tells the owner exactly where to change prices, numbers and photos.",
    evidence: "Mama Coco’s README maps prices, WhatsApp number and colours to one file each.",
  },
] as const;

export const STACK = [
  { group: "Front end", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion", "GSAP", "Vite"] },
  { group: "Back end", items: ["Node.js", "Express", "FastAPI", "Flask", "Socket.IO", "REST APIs", "Clerk / JWT"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Drizzle", "SQLite", "IndexedDB"] },
  { group: "AI & ML", items: ["OpenAI", "Gemini", "Claude", "Ollama", "scikit-learn", "TensorFlow", "MNE-Python"] },
  { group: "Ship & run", items: ["Vercel", "Render", "Docker", "GitHub Actions", "BullMQ", "S3 storage", "Playwright"] },
  { group: "Mobile & IoT", items: ["Android (Java)", "Firebase", "ESP32", "BLE", "PWA", "Leaflet maps"] },
] as const;

export const JOURNEY = [
  {
    when: "Now",
    title: "Zenith Softworks",
    role: "Running the studio",
    body: "A small development studio in Kollam building business websites, online stores, custom software and student projects for clients across India.",
  },
  {
    when: "Company work",
    title: "GrowXpace",
    role: "Web development",
    body: "Contributed to the website of a strategy-focused digital marketing agency in Kollam.",
  },
  {
    when: "2025 — Now",
    title: "Freelance full-stack developer",
    role: "Independent",
    body: "Sites and products for nurseries, jewellers, food brands, institutions and founders, from first conversation to deployment and handover.",
  },
  {
    when: "2026",
    title: "Bachelor of Computer Applications",
    role: "Sree Narayana College of Technology, Kollam",
    body: "Graduated with project work in full-stack development, cloud-storage workflows and application security.",
  },
] as const;

export const FACTS = [
  { k: "Based in", v: "Kollam, Kerala (IST)" },
  { k: "Studio", v: "Zenith Softworks" },
  { k: "Education", v: "BCA, 2026" },
  { k: "Languages", v: "Malayalam, English" },
  { k: "Open to", v: "Freelance & full-time roles" },
] as const;
