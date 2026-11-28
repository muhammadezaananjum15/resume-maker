export const SAMPLE_RESUME = {
    title: "Senior Full-Stack & AI Systems Engineer",
    templateId: "obsidian-minimalist",
    personalInfo: {
        fullName: "Alex Rivera",
        jobTitle: "Senior Full-Stack & AI Engineer",
        email: "alex.rivera.dev@gmail.com",
        phone: "+1 (555) 234-8901",
        location: "San Francisco, CA (Remote)",
        website: "https://alexrivera.dev",
        linkedin: "linkedin.com/in/alexriveradev",
        github: "github.com/alexrivera-ai"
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
            grade: "3.92 GPA, Magna Cum Laude"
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
            techStack: ["React", "Node.js", "MongoDB", "GSAP", "Gemini 3"],
            description: "Real-time reactive visual node graph editor for orchestrating agentic AI workflows with 18k GitHub stars."
        },
        {
            name: "HyperResume 3D Studio",
            role: "Architect",
            link: "https://hyperresume.app",
            techStack: ["Next.js", "GSAP", "Puppeteer", "MongoDB"],
            description: "High-performance CV builder generating pixel-perfect PDFs with interactive live preview and multi-template support."
        }
    ],
    certifications: [
        {
            name: "AWS Certified Solutions Architect – Professional",
            issuer: "Amazon Web Services",
            issueDate: "2023"
        },
        {
            name: "MongoDB Certified Developer Associate",
            issuer: "MongoDB Inc.",
            issueDate: "2022"
        }
    ],
    customSections: [
        {
            title: "Honors & Open Source",
            content: "Keynote speaker at JSConf Global 2024 ('Architecting for Sub-100ms Latency'). Core contributor to open-source developer tooling with 300k+ downloads."
        }
    ]
};
