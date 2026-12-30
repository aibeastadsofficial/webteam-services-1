import type {
  CompanyStat,
  MediaAsset,
  PageContent,
  ProjectItem,
  ServiceItem,
  SiteSettings,
  TeamMember,
  TestimonialItem,
} from "@/types/agency";

export const SEED_SETTINGS: SiteSettings = {
  id: "default",
  agencyName: "WEBTEAM SERVICES",
  tagline: "Swiss Editorial Precision × Interactive 3D Digital Craft",
  heroIntro:
    "We architect high-impact brand platforms, 3D web experiences, and scalable software products for ambitious companies that refuse to blend in.",
  contactEmail: "hello@webteam.studio",
  phone: "+1 (415) 890-4420",
  whatsappNumber: "14158904420",
  officeAddress: "548 Market Street, Suite 41200",
  city: "San Francisco",
  country: "United States",
  seoTitle: "WEBTEAM SERVICES — Creative Design & Digital Agency",
  seoDescription:
    "Swiss-inspired creative design and digital engineering agency crafting interactive 3D websites, mobile apps, SaaS platforms, and bold digital brands.",
  ogImage: "/images/studio-interior.svg",
  socialLinks: {
    instagram: "https://instagram.com",
    dribbble: "https://dribbble.com",
    behance: "https://behance.net",
    linkedin: "https://linkedin.com",
    x: "https://x.com",
    github: "https://github.com",
  },
  updatedAt: new Date().toISOString(),
};

export const SEED_STATS: CompanyStat[] = [
  {
    id: "stat-projects",
    label: "Projects Completed",
    value: 140,
    suffix: "+",
    prefix: "",
    description: "Custom web, 3D, mobile, and enterprise builds delivered",
    sortOrder: 1,
  },
  {
    id: "stat-clients",
    label: "Happy Clients",
    value: 85,
    suffix: "+",
    prefix: "",
    description: "Long-term partnerships across startups and global brands",
    sortOrder: 2,
  },
  {
    id: "stat-years",
    label: "Years of Experience",
    value: 8,
    suffix: "+",
    prefix: "",
    description: "Combined leadership in Swiss editorial & web engineering",
    sortOrder: 3,
  },
  {
    id: "stat-industries",
    label: "Industries Served",
    value: 18,
    suffix: "",
    prefix: "",
    description: "Fintech, luxury retail, SaaS, AI, architecture & media",
    sortOrder: 4,
  },
  {
    id: "stat-satisfaction",
    label: "Client Satisfaction",
    value: 98,
    suffix: "%",
    prefix: "",
    description: "Measured across post-launch retention and NPS reviews",
    sortOrder: 5,
  },
];

export const SEED_SERVICES: ServiceItem[] = [
  {
    id: "srv-web",
    slug: "website-design-development",
    title: "Website Design & Development",
    shortDesc:
      "Bespoke editorial websites, WebGL 3D flagships, and lightning-fast Next.js platforms built to convert.",
    fullDesc:
      "We engineer flagship web platforms that merge Swiss typographic rigor with real-time 3D motion and sub-second Core Web Vitals. Every layout is custom-crafted around your brand architecture—never recycled templates.",
    iconName: "Globe",
    colorTheme: "black",
    features: [
      "Custom Next.js App Router & SSR architecture",
      "Interactive Three.js & GSAP ScrollTrigger motion",
      "Headless CMS & real-time database integration",
      "WCAG AA contrast & technical SEO optimization",
    ],
    deliverables: [
      "Interactive Figma Design System",
      "Production Next.js + TypeScript Codebase",
      "3D WebGL Hero & Micro-interactions",
      "Admin CMS & Analytics Setup",
    ],
    techStack: ["Next.js", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"],
    timeline: "4–8 Weeks",
    startingPrice: "$8,500",
    sortOrder: 1,
    isFeatured: true,
  },
  {
    id: "srv-mobile",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDesc:
      "Fluid iOS and Android applications engineered with native gestures, offline sync, and haptic polish.",
    fullDesc:
      "From fintech wallets to AI-powered consumer companions, we build cross-platform and native mobile experiences that feel effortless at 120fps and scale reliably across millions of sessions.",
    iconName: "Smartphone",
    colorTheme: "white",
    features: [
      "React Native & native iOS/Android engineering",
      "Biometric auth, push notifications & offline cache",
      "Custom gesture physics and micro-animations",
      "App Store & Play Store release automation",
    ],
    deliverables: [
      "Mobile UX Flow & Interactive Prototype",
      "iOS & Android Production Binaries",
      "API & Real-time Sync Backend",
      "Crashlytics & Telemetry Dashboard",
    ],
    techStack: ["React Native", "Swift", "Kotlin", "TypeScript", "Supabase"],
    timeline: "6–12 Weeks",
    startingPrice: "$14,000",
    sortOrder: 2,
    isFeatured: true,
  },
  {
    id: "srv-uiux",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDesc:
      "Swiss-grid product interfaces, design systems, and user-tested prototypes that elevate brand authority.",
    fullDesc:
      "Our UI/UX practice turns complex workflows into crystal-clear interfaces. We combine quantitative usability testing with bold editorial art direction to maximize engagement and product clarity.",
    iconName: "Layers",
    colorTheme: "orange",
    features: [
      "User journey mapping & heuristic audits",
      "Scalable multi-brand Figma component tokens",
      "High-fidelity interactive motion prototypes",
      "Design-to-engineering handoff specs",
    ],
    deliverables: [
      "UX Research & Wireframe Architecture",
      "Complete Design Token Library",
      "Clickable High-Fidelity Prototypes",
      "Accessibility & Responsive Spec",
    ],
    techStack: ["Figma", "Framer", "Principle", "Storybook", "Design Tokens"],
    timeline: "3–6 Weeks",
    startingPrice: "$6,000",
    sortOrder: 3,
    isFeatured: true,
  },
  {
    id: "srv-software",
    slug: "software-development",
    title: "Software Development",
    shortDesc:
      "Mission-critical SaaS platforms, internal operational tools, and resilient cloud APIs built for scale.",
    fullDesc:
      "We architect full-stack cloud software with strict type safety, automated testing, role-based security, and clean observability—transforming manual workflows into durable competitive advantages.",
    iconName: "Cpu",
    colorTheme: "blue",
    features: [
      "Multi-tenant SaaS architecture & billing",
      "PostgreSQL schema design & query tuning",
      "OAuth2, SSO, and zero-trust API security",
      "CI/CD pipelines and automated test suites",
    ],
    deliverables: [
      "Technical Architecture Blueprint",
      "Full-Stack Application & REST/GraphQL APIs",
      "Database Migrations & Seed Tooling",
      "Cloud Deployment & Runbooks",
    ],
    techStack: ["TypeScript", "Node.js", "PostgreSQL", "Docker", "Redis"],
    timeline: "8–16 Weeks",
    startingPrice: "$18,000",
    sortOrder: 4,
    isFeatured: true,
  },
  {
    id: "srv-ecommerce",
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortDesc:
      "High-converting headless storefronts with instant checkout, 3D product previews, and omnichannel sync.",
    fullDesc:
      "Modern luxury and D2C commerce demands editorial storytelling alongside frictionless checkout speed. We build headless Shopify and custom Stripe storefronts engineered for measurable AOV and conversion lift.",
    iconName: "ShoppingBag",
    colorTheme: "white",
    features: [
      "Headless Shopify Plus & custom Stripe checkout",
      "Interactive 3D/AR product inspection views",
      "Multi-currency localization & ERP inventory sync",
      "Sub-second edge-cached product collections",
    ],
    deliverables: [
      "Custom Editorial Storefront",
      "Cart, Checkout & Subscription Flows",
      "Inventory & Fulfillment Integrations",
      "Conversion Rate Optimization Audit",
    ],
    techStack: ["Next.js", "Shopify Plus", "Stripe", "Three.js", "Edge CDN"],
    timeline: "5–10 Weeks",
    startingPrice: "$10,500",
    sortOrder: 5,
    isFeatured: true,
  },
  {
    id: "srv-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDesc:
      "Data-backed growth campaigns, conversion funnels, and creative performance assets built for ROI.",
    fullDesc:
      "Great products deserve ruthless distribution. We pair sharp Swiss creative direction with full-funnel attribution, paid acquisition, and landing page experimentation to scale qualified pipeline.",
    iconName: "TrendingUp",
    colorTheme: "black",
    features: [
      "Paid social, search & programmatic media buying",
      "High-velocity landing page A/B experimentation",
      "Server-side conversion tracking & attribution",
      "Lifecycle email & retention automation",
    ],
    deliverables: [
      "90-Day Growth & Channel Strategy",
      "Motion Ad Creatives & Landing Pages",
      "Server-Side Analytics & Attribution",
      "Bi-weekly Performance Reporting",
    ],
    techStack: ["GA4", "Meta Ads", "Google Ads", "HubSpot", "PostHog"],
    timeline: "Ongoing / Retainer",
    startingPrice: "$4,000/mo",
    sortOrder: 6,
    isFeatured: true,
  },
  {
    id: "srv-seo-branding",
    slug: "seo-branding",
    title: "SEO & Branding",
    shortDesc:
      "Unmistakable visual identities, brutalist typography systems, and compounding organic search dominance.",
    fullDesc:
      "We forge iconic brand identities paired with technical SEO foundations—ensuring your company commands both human attention and top-of-page search visibility across competitive markets.",
    iconName: "Compass",
    colorTheme: "blue",
    features: [
      "Brand positioning, logomark & typographic systems",
      "Technical SEO, schema markup & Core Web Vitals",
      "Programmatic content & topic cluster architecture",
      "Comprehensive brand guidelines & asset kits",
    ],
    deliverables: [
      "Brand Book & Visual Identity System",
      "Technical SEO & Schema Implementation",
      "Keyword & Competitive Gap Roadmap",
      "Social & Print Stationery Kit",
    ],
    techStack: ["Figma", "JSON-LD", "Next.js SEO", "Ahrefs", "Search Console"],
    timeline: "4–7 Weeks",
    startingPrice: "$7,000",
    sortOrder: 7,
    isFeatured: true,
  },
  {
    id: "srv-ai",
    slug: "ai-automation-solutions",
    title: "AI Automation Solutions",
    shortDesc:
      "Custom LLM agents, RAG knowledge engines, and automated business pipelines built into your stack.",
    fullDesc:
      "We design production-grade AI workflows—from custom support & sales copilots to automated document intelligence—complete with guardrails, semantic search, and real-time human-in-the-loop controls.",
    iconName: "Sparkles",
    colorTheme: "orange",
    features: [
      "Custom LLM agents & tool-calling workflows",
      "Vector search & private knowledge base RAG",
      "CRM, Slack, email & ERP workflow automation",
      "Evaluation benchmarks, guardrails & cost tuning",
    ],
    deliverables: [
      "AI Opportunity & ROI Audit",
      "Production Agent & RAG Pipeline",
      "Admin Monitoring & Prompt Controls",
      "Team Training & Security Governance",
    ],
    techStack: ["Gemini API", "OpenAI", "LangGraph", "pgvector", "Next.js"],
    timeline: "4–8 Weeks",
    startingPrice: "$9,500",
    sortOrder: 8,
    isFeatured: true,
  },
];

export const SEED_PROJECTS: ProjectItem[] = [
  {
    id: "proj-velox",
    slug: "velox-obsidian-fintech",
    title: "VELOX TREASURY OS",
    client: "Velox Financial Labs",
    category: "SaaS Dashboard",
    year: "2026",
    shortDesc:
      "Real-time institutional liquidity dashboard with sub-50ms WebSocket telemetry and Swiss typographic hierarchy.",
    challenge:
      "Enterprise CFOs struggled with fragmented legacy banking portals that buried critical cash-flow signals under cluttered tables.",
    solution:
      "We redesigned the entire SaaS experience around an obsidian dark-grid interface, condensed numeric KPIs, keyboard-first command palettes, and automated anomaly alerts.",
    outcome:
      "Reduced daily reconciliation time by 64% across pilot treasury teams and doubled enterprise demo-to-close conversion.",
    metrics: [
      { label: "Task Speedup", value: "64%" },
      { label: "UI Latency", value: "<40ms" },
      { label: "Design Tokens", value: "320+" },
    ],
    imageUrl: "/images/project-fintech.svg",
    hoverVideoUrl: "",
    galleryImages: [
      "/images/project-fintech.svg",
      "/images/project-mobile.svg",
    ],
    beforeImageUrl: "/images/project-mobile.svg",
    afterImageUrl: "/images/project-fintech.svg",
    beforeLabel: "Legacy Portal",
    afterLabel: "Velox OS 2.0",
    liveUrl: "https://example.com",
    tags: ["SaaS", "Design System", "Next.js", "WebSockets"],
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: "proj-kuro",
    slug: "kuro-atelier-ecommerce",
    title: "KURO ATELIER",
    client: "Kuro Footwear Tokyo",
    category: "E-commerce",
    year: "2026",
    shortDesc:
      "Headless Swiss editorial sneaker flagship with interactive 3D lookbooks and one-tap global checkout.",
    challenge:
      "Kuro's generic storefront template failed to convey the architectural craftsmanship of its limited-run footwear drops.",
    solution:
      "Built a custom Next.js + Shopify Plus storefront featuring brutalist oversized display headlines, smooth Lenis lookbook transitions, and instant size-matrix filtering.",
    outcome:
      "Achieved a 4.1% checkout conversion rate during launch week with 99/100 Lighthouse Performance on mobile.",
    metrics: [
      { label: "Conversion Rate", value: "4.1%" },
      { label: "Mobile LCP", value: "0.9s" },
      { label: "AOV Lift", value: "+38%" },
    ],
    imageUrl: "/images/project-ecommerce.svg",
    hoverVideoUrl: "",
    galleryImages: [
      "/images/project-ecommerce.svg",
      "/images/project-3d.svg",
    ],
    beforeImageUrl: "/images/studio-interior.svg",
    afterImageUrl: "/images/project-ecommerce.svg",
    beforeLabel: "Template Store",
    afterLabel: "Headless Flagship",
    liveUrl: "https://example.com",
    tags: ["Headless Commerce", "Shopify Plus", "GSAP", "Editorial"],
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: "proj-monolith",
    slug: "monolith-3d-architecture",
    title: "MONOLITH PAVILION",
    client: "Monolith Spatial Group",
    category: "3D Landing Page",
    year: "2025",
    shortDesc:
      "Interactive WebGL architectural showcase combining real-time metallic ribbon shaders with editorial storytelling.",
    challenge:
      "Communicating spatial acoustics and sculptural form through static architectural PDFs left international investors unengaged.",
    solution:
      "Crafted a GPU-accelerated Three.js landing experience synced with GSAP ScrollTrigger timelines and progressive asset streaming.",
    outcome:
      "Increased investor deck requests by 3.2x and earned recognition across design showcase galleries.",
    metrics: [
      { label: "Avg. Session", value: "4m 18s" },
      { label: "Frame Rate", value: "60 FPS" },
      { label: "Lead Lift", value: "3.2x" },
    ],
    imageUrl: "/images/project-3d.svg",
    hoverVideoUrl: "",
    galleryImages: ["/images/project-3d.svg", "/images/project-fintech.svg"],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "https://example.com",
    tags: ["Three.js", "WebGL", "GSAP", "Art Direction"],
    isFeatured: true,
    sortOrder: 3,
  },
  {
    id: "proj-pulse",
    slug: "pulse-ai-mobile-banking",
    title: "PULSE AI COPILOT",
    client: "Pulse NeoBank",
    category: "Mobile App",
    year: "2026",
    shortDesc:
      "Conversational wealth & automated expense intelligence app designed for mobile-first founders.",
    challenge:
      "Founders needed instant runway forecasting and receipt categorization without wrestling complex spreadsheets on the go.",
    solution:
      "Designed and engineered a tactile iOS & Android app pairing voice/text AI commands with crisp visual cash-flow cards.",
    outcome:
      "Onboarded 24,000 active founder accounts in the first quarter with a 4.9 App Store rating.",
    metrics: [
      { label: "App Rating", value: "4.9★" },
      { label: "AI Accuracy", value: "96.4%" },
      { label: "D30 Retention", value: "71%" },
    ],
    imageUrl: "/images/project-mobile.svg",
    hoverVideoUrl: "",
    galleryImages: ["/images/project-mobile.svg", "/images/project-fintech.svg"],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "https://example.com",
    tags: ["React Native", "AI Copilot", "Fintech", "iOS / Android"],
    isFeatured: true,
    sortOrder: 4,
  },
  {
    id: "proj-forma",
    slug: "forma-studio-rebrand",
    title: "FORMA INDUSTRIAL",
    client: "Forma Design Zurich",
    category: "Branding",
    year: "2025",
    shortDesc:
      "Complete Swiss brutalist brand identity, kinetic typography system, and digital flagship for an industrial lab.",
    challenge:
      "Forma's engineering breakthroughs were overshadowed by an outdated corporate identity that felt indistinguishable from legacy suppliers.",
    solution:
      "Established a high-contrast black, white, and signal-orange design language grounded in modular Swiss grids and custom motion rules.",
    outcome:
      "Unified 14 product lines under one cohesive brand system and unlocked enterprise partnerships across Europe.",
    metrics: [
      { label: "Brand Recall", value: "+78%" },
      { label: "Markets", value: "11" },
      { label: "System Assets", value: "450+" },
    ],
    imageUrl: "/images/studio-interior.svg",
    hoverVideoUrl: "",
    galleryImages: [
      "/images/studio-interior.svg",
      "/images/project-ecommerce.svg",
    ],
    beforeImageUrl: "/images/project-mobile.svg",
    afterImageUrl: "/images/studio-interior.svg",
    beforeLabel: "Legacy Identity",
    afterLabel: "Swiss Rebrand",
    liveUrl: "https://example.com",
    tags: ["Brand Identity", "Typography", "Art Direction", "Guidelines"],
    isFeatured: true,
    sortOrder: 5,
  },
  {
    id: "proj-aether",
    slug: "aether-creative-collective",
    title: "AETHER COLLECTIVE",
    client: "Aether Media Berlin",
    category: "Creative Agency",
    year: "2025",
    shortDesc:
      "Editorial motion portfolio and interactive reel archive built for a commercial film & CGI collective.",
    challenge:
      "Showcasing 4K director reels without sluggish load times or generic video-grid monotony.",
    solution:
      "Engineered a horizontal scrubbable showcase with adaptive preview thumbnails, magnetic cursors, and seamless page transitions.",
    outcome:
      "Won 2x international agency showcases and doubled inbound commercial production briefs.",
    metrics: [
      { label: "Inbound Briefs", value: "2.4x" },
      { label: "Bounce Rate", value: "-42%" },
      { label: "Load Time", value: "1.1s" },
    ],
    imageUrl: "/images/project-3d.svg",
    hoverVideoUrl: "",
    galleryImages: ["/images/project-3d.svg", "/images/studio-interior.svg"],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "https://example.com",
    tags: ["Creative Agency", "Lenis", "Framer Motion", "Video"],
    isFeatured: true,
    sortOrder: 6,
  },
  {
    id: "proj-nordic",
    slug: "nordic-energy-corporate",
    title: "NORDIC GRID CORP",
    client: "Nordic Clean Energy",
    category: "Corporate",
    year: "2025",
    shortDesc:
      "Enterprise investor & sustainability platform translating complex grid telemetry into clear visual narratives.",
    challenge:
      "Investors and regulators needed transparent, real-time access to clean energy capacity metrics across 9 regions.",
    solution:
      "Delivered an accessible, multi-language corporate platform powered by live ESG data visualizations and headless content publishing.",
    outcome:
      "Served 120K+ monthly stakeholder visits with zero downtime and AAA accessibility compliance on key reports.",
    metrics: [
      { label: "Uptime", value: "99.99%" },
      { label: "Accessibility", value: "98/100" },
      { label: "Page Speed", value: "99/100" },
    ],
    imageUrl: "/images/project-fintech.svg",
    hoverVideoUrl: "",
    galleryImages: [
      "/images/project-fintech.svg",
      "/images/studio-interior.svg",
    ],
    beforeImageUrl: "",
    afterImageUrl: "",
    beforeLabel: "Before",
    afterLabel: "After",
    liveUrl: "https://example.com",
    tags: ["Corporate", "ESG Data", "SSR", "Accessibility"],
    isFeatured: false,
    sortOrder: 7,
  },
];

export const SEED_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    clientName: "Elena Rostova",
    role: "VP of Brand & Digital",
    company: "Kuro Atelier",
    quote:
      "WEBTEAM turned our storefront into a kinetic editorial flagship. Conversion jumped 38% in week one and our mobile load times feel instantaneous.",
    imageUrl: "/images/portrait-1.svg",
    projectSlug: "kuro-atelier-ecommerce",
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: "test-2",
    clientName: "Marcus Vance",
    role: "Co-Founder & CEO",
    company: "Velox Financial Labs",
    quote:
      "Rarely do you find an agency that combines Swiss visual discipline with deep systems engineering. Our enterprise clients notice the difference immediately.",
    imageUrl: "/images/portrait-2.svg",
    projectSlug: "velox-obsidian-fintech",
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: "test-3",
    clientName: "Sora Takahashi",
    role: "Creative Director",
    company: "Forma Zurich",
    quote:
      "Every typographic proportion, scroll cue, and 3D transition felt deliberate. They didn't just redesign our site—they elevated our entire market tier.",
    imageUrl: "/images/portrait-3.svg",
    projectSlug: "forma-studio-rebrand",
    isFeatured: true,
    sortOrder: 3,
  },
  {
    id: "test-4",
    clientName: "Daniel Lindqvist",
    role: "Head of Product",
    company: "Pulse NeoBank",
    quote:
      "Their team shipped our AI mobile experience ahead of schedule with zero compromises on gesture polish, security, or accessibility.",
    imageUrl: "/images/portrait-2.svg",
    projectSlug: "pulse-ai-mobile-banking",
    isFeatured: true,
    sortOrder: 4,
  },
  {
    id: "test-5",
    clientName: "Camille Laurent",
    role: "Managing Partner",
    company: "Monolith Spatial",
    quote:
      "The interactive 3D showcase transformed how global investors experience our architectural developments before a single brick is laid.",
    imageUrl: "/images/portrait-1.svg",
    projectSlug: "monolith-3d-architecture",
    isFeatured: true,
    sortOrder: 5,
  },
];

export const SEED_TEAM: TeamMember[] = [
  {
    id: "team-1",
    name: "Julian Mercer",
    role: "Founder & Executive Creative Director",
    bio: "12+ years leading Swiss editorial systems, brand architecture, and kinetic digital flagships across San Francisco and Zurich.",
    imageUrl: "/images/portrait-2.svg",
    specialty: "Art Direction & Brand Systems",
    sortOrder: 1,
  },
  {
    id: "team-2",
    name: "Nadia Kovács",
    role: "Partner & Head of 3D Engineering",
    bio: "Creative technologist specializing in React Three Fiber, custom GLSL shaders, and silky 60fps GSAP scroll choreography.",
    imageUrl: "/images/portrait-1.svg",
    specialty: "WebGL, Three.js & Motion",
    sortOrder: 2,
  },
  {
    id: "team-3",
    name: "Aria Chen",
    role: "Principal Product & AI Architect",
    bio: "Full-stack systems lead architecting multi-tenant SaaS platforms, headless commerce, and production AI agent pipelines.",
    imageUrl: "/images/portrait-3.svg",
    specialty: "Next.js, AI & Cloud Systems",
    sortOrder: 3,
  },
];

export const SEED_MEDIA: MediaAsset[] = [
  {
    id: "med-1",
    title: "Velox Fintech Dashboard Mockup",
    url: "/images/project-fintech.svg",
    type: "image",
    category: "Projects",
    altText: "Dark mode fintech analytics dashboard mockup with orange accents",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-2",
    title: "Kuro E-commerce Editorial Storefront",
    url: "/images/project-ecommerce.svg",
    type: "image",
    category: "Projects",
    altText: "Swiss editorial sneaker e-commerce storefront UI mockup",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-3",
    title: "Monolith 3D Architectural Ribbons",
    url: "/images/project-3d.svg",
    type: "image",
    category: "Projects",
    altText: "3D geometric architectural landing page visual in black and orange",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-4",
    title: "Pulse Mobile App Showcase",
    url: "/images/project-mobile.svg",
    type: "image",
    category: "Projects",
    altText: "Isometric mobile banking and AI automation screens",
    createdAt: new Date().toISOString(),
  },
  {
    id: "med-5",
    title: "Studio Interior Collaboration",
    url: "/images/studio-interior.svg",
    type: "image",
    category: "Studio",
    altText: "Minimalist Swiss architectural digital agency studio interior",
    createdAt: new Date().toISOString(),
  },
];

export const SEED_PAGES: PageContent[] = [
  {
    slug: "about",
    title: "About Us",
    eyebrow: "02 / THE STUDIO",
    headline: "DESIGNED FOR IMPACT. ENGINEERED FOR SPEED.",
    subheadline:
      "We are an independent creative design and software engineering studio bridging Swiss editorial discipline with interactive 3D technology.",
    content: {
      mission:
        "To replace forgettable web templates with bespoke, high-converting digital flagships and software systems that compound brand value.",
      vision:
        "A web where industrial-grade engineering and daring editorial artistry coexist without sacrificing speed or accessibility.",
      values: [
        {
          title: "Precision Over Noise",
          desc: "Every pixel, grid line, and millisecond of animation serves a clear strategic purpose.",
        },
        {
          title: "Engineering as Craft",
          desc: "Clean TypeScript, strict Core Web Vitals, and accessible semantics from day one.",
        },
        {
          title: "Radical Transparency",
          desc: "Weekly live staging builds, direct senior access, and measurable KPI accountability.",
        },
        {
          title: "Future-Ready Stacks",
          desc: "Built on Next.js, WebGL, edge caching, and modular AI pipelines.",
        },
      ],
    },
    seoTitle: "About Us — WEBTEAM Creative Design & Digital Agency",
    seoDescription:
      "Meet the directors, engineers, and creative technologists behind WEBTEAM Studio.",
    updatedAt: new Date().toISOString(),
  },
];
