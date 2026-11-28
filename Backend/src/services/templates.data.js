const INITIAL_TEMPLATES = [
    {
        id: "obsidian-minimalist",
        title: "Obsidian Minimalist",
        category: "Tech",
        description: "Dark slate modern aesthetic with high-contrast emerald accents, clean typographic hierarchy, and monospace metadata tags.",
        layout: "single-column",
        theme: {
            primaryColor: "#10b981",
            secondaryColor: "#0f172a",
            backgroundColor: "#090d16",
            textColor: "#f1f5f9",
            headingFont: "Syne, sans-serif",
            bodyFont: "Inter, sans-serif",
            accentColor: "#34d399"
        },
        badges: ["ATS Ready", "Dark Mode", "Developer Favorite"],
        popularity: 98,
        previewSvg: `<svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="280" rx="6" fill="#090D16"/><rect x="15" y="18" width="80" height="10" rx="3" fill="#10B981"/><rect x="15" y="32" width="50" height="6" rx="2" fill="#64748B"/><line x1="15" y1="48" x2="185" y2="48" stroke="#1E293B"/><rect x="15" y="58" width="40" height="6" rx="2" fill="#34D399"/><rect x="15" y="70" width="170" height="24" rx="3" fill="#111827"/><rect x="15" y="104" width="45" height="6" rx="2" fill="#34D399"/><rect x="15" y="116" width="170" height="40" rx="3" fill="#111827"/><rect x="15" y="166" width="45" height="6" rx="2" fill="#34D399"/><rect x="15" y="178" width="170" height="35" rx="3" fill="#111827"/></svg>`,
        isDefault: true
    },
    {
        id: "swiss-editorial",
        title: "Swiss International",
        category: "Minimalist",
        description: "Stark modernist typography inspired by Basel graphic design. Asymmetrical columns, bold display headings, and striking vermilion accents.",
        layout: "two-column-right",
        theme: {
            primaryColor: "#dc2626",
            secondaryColor: "#18181b",
            backgroundColor: "#ffffff",
            textColor: "#18181b",
            headingFont: "Cabinet Grotesk, sans-serif",
            bodyFont: "Inter, sans-serif",
            accentColor: "#ef4444"
        },
        badges: ["Design Award", "High Contrast", "Editorial"],
        popularity: 96,
        previewSvg: `<svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="280" rx="6" fill="#FFFFFF" stroke="#E4E4E7"/><rect x="15" y="20" width="100" height="12" rx="2" fill="#18181B"/><circle cx="125" cy="26" r="4" fill="#DC2626"/><rect x="15" y="36" width="60" height="5" rx="2" fill="#71717A"/><line x1="15" y1="52" x2="185" y2="52" stroke="#18181B" stroke-width="2"/><rect x="15" y="62" width="115" height="90" rx="2" fill="#F4F4F5"/><rect x="140" y="62" width="45" height="90" rx="2" fill="#FAFAFA"/><line x1="15" y1="162" x2="185" y2="162" stroke="#E4E4E7"/><rect x="15" y="172" width="115" height="85" rx="2" fill="#F4F4F5"/><rect x="140" y="172" width="45" height="85" rx="2" fill="#FAFAFA"/></svg>`,
        isDefault: false
    },
    {
        id: "executive-harvard",
        title: "Ivy Executive",
        category: "Executive",
        description: "Prestigious Ivy League single-column template. Refined serif headlines, traditional hairline rules, and structured corporate hierarchy.",
        layout: "single-column",
        theme: {
            primaryColor: "#1e3a8a",
            secondaryColor: "#0f172a",
            backgroundColor: "#ffffff",
            textColor: "#1e293b",
            headingFont: "Playfair Display, serif",
            bodyFont: "Georgia, serif",
            accentColor: "#3b82f6"
        },
        badges: ["Harvard Standard", "Fortune 500", "ATS Elite"],
        popularity: 99,
        previewSvg: `<svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="280" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/><rect x="40" y="18" width="120" height="10" rx="2" fill="#1E3A8A"/><rect x="60" y="32" width="80" height="5" rx="2" fill="#64748B"/><line x1="20" y1="46" x2="180" y2="46" stroke="#1E3A8A" stroke-width="1.5"/><rect x="20" y="56" width="60" height="6" rx="1" fill="#1E3A8A"/><line x1="20" y1="66" x2="180" y2="66" stroke="#E2E8F0"/><rect x="20" y="74" width="160" height="40" rx="2" fill="#F8FAFC"/><rect x="20" y="124" width="60" height="6" rx="1" fill="#1E3A8A"/><line x1="20" y1="134" x2="180" y2="134" stroke="#E2E8F0"/><rect x="20" y="142" width="160" height="55" rx="2" fill="#F8FAFC"/></svg>`,
        isDefault: false
    },
    {
        id: "neo-brutalist",
        title: "Neo-Brutalist Pop",
        category: "Creative",
        description: "High-voltage creative resume with chunky black borders, drop shadows, pop pastel skill tags, and electric personality.",
        layout: "card-grid",
        theme: {
            primaryColor: "#a855f7",
            secondaryColor: "#000000",
            backgroundColor: "#fffdf9",
            textColor: "#000000",
            headingFont: "Syne, sans-serif",
            bodyFont: "Space Grotesk, sans-serif",
            accentColor: "#fbbf24"
        },
        badges: ["Trendy", "Creative Portfolio", "Stand Out"],
        popularity: 94,
        previewSvg: `<svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="280" rx="6" fill="#FFFDF9" stroke="#000000" stroke-width="2"/><rect x="15" y="18" width="90" height="14" rx="3" fill="#A855F7" stroke="#000000" stroke-width="1.5"/><rect x="15" y="38" width="60" height="6" rx="2" fill="#000000"/><rect x="15" y="55" width="170" height="55" rx="4" fill="#FDE047" stroke="#000000" stroke-width="1.5"/><rect x="15" y="120" width="80" height="60" rx="4" fill="#67E8F9" stroke="#000000" stroke-width="1.5"/><rect x="105" y="120" width="80" height="60" rx="4" fill="#F472B6" stroke="#000000" stroke-width="1.5"/><rect x="15" y="190" width="170" height="65" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="1.5"/></svg>`,
        isDefault: false
    },
    {
        id: "silicon-glass",
        title: "Silicon Modern Glass",
        category: "Modern",
        description: "Sophisticated tech layout with soft translucent glass card styling, subtle indigo gradients, and rounded badge metrics.",
        layout: "single-column",
        theme: {
            primaryColor: "#6366f1",
            secondaryColor: "#1e1b4b",
            backgroundColor: "#f8fafc",
            textColor: "#0f172a",
            headingFont: "Inter, sans-serif",
            bodyFont: "Inter, sans-serif",
            accentColor: "#818cf8"
        },
        badges: ["Clean Tech", "Modern SaaS", "Product-Focused"],
        popularity: 95,
        previewSvg: `<svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="280" rx="6" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="15" y="15" width="170" height="42" rx="6" fill="#EEF2FF" stroke="#C7D2FE"/><rect x="25" y="23" width="70" height="10" rx="2" fill="#4F46E5"/><rect x="25" y="37" width="50" height="5" rx="2" fill="#6366F1"/><rect x="15" y="68" width="170" height="60" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/><rect x="15" y="138" width="170" height="55" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/><rect x="15" y="203" width="170" height="55" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/></svg>`,
        isDefault: false
    },
    {
        id: "compact-split",
        title: "Two-Column Infographic",
        category: "Tech",
        description: "Dark navy anchor sidebar showcasing technical skills, contact points, and certifications alongside a spacious career timeline.",
        layout: "two-column-left",
        theme: {
            primaryColor: "#0284c7",
            secondaryColor: "#0f172a",
            backgroundColor: "#ffffff",
            textColor: "#334155",
            headingFont: "Outfit, sans-serif",
            bodyFont: "Inter, sans-serif",
            accentColor: "#38bdf8"
        },
        badges: ["High Information Density", "Two Column", "Engineers"],
        popularity: 97,
        previewSvg: `<svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="280" rx="6" fill="#FFFFFF"/><rect width="65" height="280" rx="6" fill="#0F172A"/><circle cx="32" cy="30" r="14" fill="#0284C7"/><rect x="10" y="55" width="45" height="5" rx="2" fill="#E2E8F0"/><rect x="10" y="65" width="45" height="3" rx="1.5" fill="#64748B"/><rect x="10" y="90" width="45" height="4" rx="2" fill="#38BDF8"/><rect x="10" y="100" width="45" height="40" rx="2" fill="#1E293B"/><rect x="80" y="20" width="80" height="10" rx="2" fill="#0F172A"/><rect x="80" y="35" width="50" height="5" rx="2" fill="#0284C7"/><rect x="80" y="55" width="105" height="75" rx="3" fill="#F8FAFC"/><rect x="80" y="140" width="105" height="75" rx="3" fill="#F8FAFC"/></svg>`,
        isDefault: false
    },
    {
        id: "nordic-clean",
        title: "Nordic Clean Slate",
        category: "Minimalist",
        description: "Scandinavian minimalist layout with calm slate, sage green accents, generous whitespace, and pure focus on achievements.",
        layout: "single-column",
        theme: {
            primaryColor: "#0d9488",
            secondaryColor: "#334155",
            backgroundColor: "#fbfcfc",
            textColor: "#1e293b",
            headingFont: "Plus Jakarta Sans, sans-serif",
            bodyFont: "Inter, sans-serif",
            accentColor: "#14b8a6"
        },
        badges: ["Calm & Clean", "Product / Design", "Whitespace"],
        popularity: 93,
        previewSvg: `<svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="280" rx="6" fill="#FBFCFC" stroke="#E2E8F0"/><rect x="20" y="22" width="70" height="10" rx="2" fill="#334155"/><rect x="20" y="36" width="40" height="4" rx="2" fill="#0D9488"/><rect x="20" y="55" width="160" height="1" fill="#E2E8F0"/><rect x="20" y="68" width="50" height="5" rx="2" fill="#0D9488"/><rect x="20" y="80" width="160" height="45" rx="3" fill="#F1F5F9"/><rect x="20" y="138" width="50" height="5" rx="2" fill="#0D9488"/><rect x="20" y="150" width="160" height="45" rx="3" fill="#F1F5F9"/><rect x="20" y="208" width="50" height="5" rx="2" fill="#0D9488"/><rect x="20" y="220" width="160" height="40" rx="3" fill="#F1F5F9"/></svg>`,
        isDefault: false
    },
    {
        id: "cyber-matrix",
        title: "Cyber Terminal Matrix",
        category: "Tech",
        description: "Dark cyberpunk hacker aesthetic. Neon matrix green glow, terminal-style section tags, monospace type, and code-block skill chips.",
        layout: "single-column",
        theme: {
            primaryColor: "#22c55e",
            secondaryColor: "#052e16",
            backgroundColor: "#030712",
            textColor: "#4ade80",
            headingFont: "Space Grotesk, monospace",
            bodyFont: "Fira Code, monospace",
            accentColor: "#86efac"
        },
        badges: ["Terminal Vibe", "Cybersecurity", "DevOps"],
        popularity: 92,
        previewSvg: `<svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="280" rx="6" fill="#030712" stroke="#22C55E" stroke-opacity="0.3"/><rect x="15" y="18" width="60" height="8" rx="2" fill="#22C55E"/><rect x="15" y="30" width="100" height="4" rx="1.5" fill="#4ADE80" fill-opacity="0.6"/><rect x="15" y="45" width="170" height="1" fill="#22C55E" fill-opacity="0.2"/><rect x="15" y="58" width="40" height="6" rx="2" fill="#86EFAC"/><rect x="15" y="70" width="170" height="50" rx="3" fill="#052E16" fill-opacity="0.4" stroke="#22C55E" stroke-opacity="0.2"/><rect x="15" y="132" width="40" height="6" rx="2" fill="#86EFAC"/><rect x="15" y="144" width="170" height="50" rx="3" fill="#052E16" fill-opacity="0.4" stroke="#22C55E" stroke-opacity="0.2"/><rect x="15" y="206" width="40" height="6" rx="2" fill="#86EFAC"/><rect x="15" y="218" width="170" height="45" rx="3" fill="#052E16" fill-opacity="0.4" stroke="#22C55E" stroke-opacity="0.2"/></svg>`,
        isDefault: false
    },
    {
        id: "artisan-luxe",
        title: "Artisan Serif Luxe",
        category: "Creative",
        description: "Warm luxury stone background with refined bronze/gold borders, Cormorant serif headings, and timeless editorial styling.",
        layout: "header-split",
        theme: {
            primaryColor: "#b45309",
            secondaryColor: "#451a03",
            backgroundColor: "#fdfbf7",
            textColor: "#292524",
            headingFont: "Playfair Display, serif",
            bodyFont: "Newsreader, serif",
            accentColor: "#d97706"
        },
        badges: ["Luxury Editorial", "Art Direction", "Executive"],
        popularity: 91,
        previewSvg: `<svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="280" rx="6" fill="#FDFBF7" stroke="#E7E5E4"/><rect x="20" y="20" width="85" height="12" rx="2" fill="#451A03"/><rect x="20" y="36" width="60" height="5" rx="2" fill="#B45309"/><line x1="20" y1="52" x2="180" y2="52" stroke="#D97706" stroke-width="1.5"/><rect x="20" y="65" width="160" height="45" rx="2" fill="#F5F5F4"/><line x1="20" y1="120" x2="180" y2="120" stroke="#E7E5E4"/><rect x="20" y="132" width="160" height="55" rx="2" fill="#F5F5F4"/><line x1="20" y1="198" x2="180" y2="198" stroke="#E7E5E4"/><rect x="20" y="210" width="160" height="50" rx="2" fill="#F5F5F4"/></svg>`,
        isDefault: false
    },
    {
        id: "startup-catalyst",
        title: "Startup Catalyst",
        category: "Modern",
        description: "High-impact layout tailored for startup founders and lead operators. Metric callout highlights, vibrant violet-fuchsia accents, and achievement focus.",
        layout: "single-column",
        theme: {
            primaryColor: "#8b5cf6",
            secondaryColor: "#1e1b4b",
            backgroundColor: "#ffffff",
            textColor: "#0f172a",
            headingFont: "Cabinet Grotesk, sans-serif",
            bodyFont: "Inter, sans-serif",
            accentColor: "#ec4899"
        },
        badges: ["High Growth", "Metrics First", "Leadership"],
        popularity: 97,
        previewSvg: `<svg viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="280" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/><rect x="15" y="16" width="80" height="12" rx="3" fill="#8B5CF6"/><rect x="15" y="32" width="55" height="5" rx="2" fill="#EC4899"/><rect x="15" y="48" width="52" height="26" rx="4" fill="#F5F3FF" stroke="#DDD6FE"/><rect x="74" y="48" width="52" height="26" rx="4" fill="#FDF2F8" stroke="#FBCFE8"/><rect x="133" y="48" width="52" height="26" rx="4" fill="#EFF6FF" stroke="#BFDBFE"/><rect x="15" y="86" width="170" height="55" rx="4" fill="#F8FAFC"/><rect x="15" y="150" width="170" height="55" rx="4" fill="#F8FAFC"/><rect x="15" y="214" width="170" height="50" rx="4" fill="#F8FAFC"/></svg>`,
        isDefault: false
    }
];

const DEFAULT_SAMPLE_RESUME = {
    title: "Senior Full-Stack Engineer Resume",
    templateId: "obsidian-minimalist",
    personalInfo: {
        fullName: "Alex Rivera",
        jobTitle: "Senior Full-Stack & AI Engineer",
        email: "alex.rivera.dev@gmail.com",
        phone: "+1 (555) 234-8901",
        location: "San Francisco, CA (Remote)",
        website: "https://alexrivera.dev",
        linkedin: "linkedin.com/in/alexriveradev",
        github: "github.com/alexrivera-ai",
        avatar: ""
    },
    summary: "High-velocity Full-Stack Engineer with 7+ years architecting scalable cloud-native microservices, modern reactive frontends, and production GenAI pipelines. Specializes in Node.js, React, Next.js, Python, and MongoDB with a track record of cutting query latency by 45% and shipping products scaled to 2M+ monthly active users.",
    experience: [
        {
            position: "Staff Software Engineer",
            company: "HyperScale Cloud Systems",
            location: "San Francisco, CA",
            startDate: "2023",
            endDate: "Present",
            current: true,
            description: "Lead architect for real-time distributed analytics platform processing 45M events/day.",
            highlights: [
                "Architected reactive microservices reducing end-to-end telemetry pipeline latency from 850ms to 110ms.",
                "Engineered hybrid RAG vector search workflow incorporating Gemini and MongoDB Atlas Vector Search.",
                "Mentored a team of 9 engineers and instituted robust automated CI/CD reducing release cycle from weeks to daily deploys."
            ]
        },
        {
            position: "Senior Full-Stack Developer",
            company: "Vanguard Tech Labs",
            location: "Austin, TX",
            startDate: "2020",
            endDate: "2023",
            current: false,
            description: "Spearheaded frontend and backend development for enterprise workflow orchestration suite.",
            highlights: [
                "Built mission-critical React/TypeScript web apps with 99.9% uptime and zero-layout-shift performance.",
                "Migrated legacy monolithic database to optimized MongoDB sharded cluster handling 10,000+ req/sec.",
                "Championed design system unification reducing UI feature development time by 35%."
            ]
        },
        {
            position: "Software Engineer",
            company: "Apex Digital Solutions",
            location: "New York, NY",
            startDate: "2018",
            endDate: "2020",
            current: false,
            description: "Full-lifecycle REST API and dashboard engineering for fintech clients.",
            highlights: [
                "Developed secure OAuth2 and JWT-based authentication pipelines compliant with SOC-2 standards.",
                "Automated end-to-end test suites achieving 92% test coverage across primary financial settlement endpoints."
            ]
        }
    ],
    education: [
        {
            institution: "University of California, Berkeley",
            degree: "B.S. in Computer Science",
            fieldOfStudy: "Distributed Systems & Machine Intelligence",
            startDate: "2014",
            endDate: "2018",
            grade: "3.92 GPA, Magna Cum Laude",
            activities: "ACM Chapter Chair, Dean's Honors List (All Semesters)"
        }
    ],
    skills: [
        {
            category: "Languages & Frameworks",
            items: ["TypeScript", "JavaScript (ESNext)", "Python", "React", "Next.js", "Node.js", "Express", "Tailwind CSS", "GraphQL"]
        },
        {
            category: "Cloud, AI & Databases",
            items: ["MongoDB Atlas", "PostgreSQL", "Redis", "Docker", "Kubernetes", "AWS (ECS, Lambda, S3)", "Google Gemini API", "Vector Embeddings"]
        },
        {
            category: "Architecture & Methodologies",
            items: ["Microservices", "System Design", "CI/CD Pipelines", "Clean Architecture", "Test-Driven Development", "Agile Leadership"]
        }
    ],
    projects: [
        {
            name: "NeuralFlow // AI Workflow Engine",
            role: "Lead Creator",
            link: "https://neuralflow.io",
            github: "github.com/alexrivera-ai/neuralflow",
            techStack: ["React", "Node.js", "MongoDB", "GSAP", "Gemini 3"],
            description: "Real-time reactive visual node graph editor for orchestrating agentic AI workflows with 18k GitHub stars."
        },
        {
            name: "HyperResume 3D Studio",
            role: "Architect",
            link: "https://hyperresume.app",
            github: "github.com/alexrivera-ai/hyperresume",
            techStack: ["Next.js", "GSAP", "Puppeteer", "MongoDB"],
            description: "High-performance CV builder generating pixel-perfect PDFs with interactive live preview and multi-template support."
        }
    ],
    certifications: [
        {
            name: "AWS Certified Solutions Architect – Professional",
            issuer: "Amazon Web Services",
            issueDate: "2023",
            credentialUrl: "https://aws.amazon.com/verification"
        },
        {
            name: "MongoDB Certified Developer Associate",
            issuer: "MongoDB Inc.",
            issueDate: "2022",
            credentialUrl: "https://learn.mongodb.com"
        }
    ],
    customSections: [
        {
            title: "Open Source & Speaking",
            content: "Keynote speaker at JSConf Global 2024 ('Architecting for Sub-100ms Latency'). Core contributor to open-source developer tooling with 300k+ downloads."
        }
    ],
    customStyling: {
        primaryColor: "#10b981",
        fontFamily: "Inter",
        fontSize: "medium",
        spacing: "normal"
    }
};

module.exports = {
    INITIAL_TEMPLATES,
    DEFAULT_SAMPLE_RESUME
};
