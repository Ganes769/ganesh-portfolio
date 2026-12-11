export const profile = {
  name: "Ganesh Gnawali",
  role: "Software Engineer",
  location: "London, UK",
  email: "ganeshsnawali@gmail.com",
  phone: "+44 7350 142084",
  phoneHref: "tel:+447350142084",
  cv: "/ganesh-gnawali.pdf",
  github: "https://github.com/Ganes769",
  linkedin: "https://www.linkedin.com/in/ganesh-gnawali-5638181a0/",
  photography: "https://www.pexels.com/@lostsoul16/",
};

export const heroPortrait = {
  src: "/33fc552b-3915-40b9-80b0-373b2e916306.png",
  width: 1274,
  height: 1235,
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/#resume", label: "Experience" },
  { href: "/#education", label: "Education" },
  { href: "/#skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

export const socialLinks = [
  { href: profile.github, label: "GitHub" },
  { href: profile.linkedin, label: "LinkedIn" },
  { href: profile.photography, label: "Pexels" },
];

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  type: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    slug: "mcp-issue-tracker",
    title: "MCP Issue Tracker",
    tagline: "Full-stack issue tracker with remote MCP for AI agents",
    description:
      "Full-stack issue tracker plus a remote MCP server so Cursor and Claude can create, update, and triage issues against a live production API — human UI and agent tools on the same backend.",
    type: "Full-stack",
    technologies: [
      "React",
      "Fastify",
      "Better Auth",
      "Turso",
      "MCP",
      "Cloudflare Workers",
      "Vercel",
    ],
    highlights: [
      "MCP tools so AI agents can create, update, and triage issues",
      "Live production API with authentication",
      "Remote MCP server on Cloudflare Workers",
      "Shared backend for human UI and agent tooling",
    ],
    githubUrl: "https://github.com/Ganes769/mcp-monorepo",
    liveUrl: "https://mcp-monorepo.vercel.app",
  },
  {
    slug: "website-template",
    title: "Website Template",
    tagline: "Modern marketing site for digital agencies",
    description:
      "Responsive website template for tech and entertainment agencies — hero storytelling, services, startup support, client testimonials, and partner sections designed for conversion-focused business presence.",
    type: "Web App",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
    highlights: [
      "Full marketing layout: hero, about, services, and testimonials",
      "Audience segments for startups, SMEs, corporations, and government",
      "Startup support and partnership call-to-action sections",
      "Deployed live on Vercel as a reusable agency template",
    ],
    liveUrl: "https://website-template-chi-one.vercel.app/",
  },
  {
    slug: "wikimasters",
    title: "WikiMasters",
    tagline: "Knowledge-sharing platform with rich Markdown editing",
    description:
      "Full-stack platform to create, share, and discover articles with a beautiful Markdown editor, file uploads, user auth, and real-time tracking — built to make knowledge sharing simple and accessible.",
    type: "Full-stack",
    technologies: ["Next.js", "React", "TypeScript", "Markdown", "PostgreSQL"],
    highlights: [
      "Rich Markdown editor for creating and publishing articles",
      "User authentication and file upload support",
      "Real-time article tracking and discovery",
      "Built with Next.js 16 and React 19 full-stack architecture",
    ],
    githubUrl: "https://github.com/Ganes769/wikimasters",
    liveUrl: "https://wikimasters-eight.vercel.app",
  },
  {
    slug: "devpilot",
    title: "DevPilot",
    tagline: "AI-powered codebase Q&A with RAG",
    description:
      "MVP dev tool inspired by Copilot and Cursor: index a codebase, store embeddings in Qdrant, and ask natural-language questions — e.g. “Where is bubble sort implemented?” — answered with your own source code.",
    type: "Full-stack",
    technologies: ["Python", "FastAPI", "Qdrant", "Ollama", "RAG", "CLI"],
    highlights: [
      "End-to-end indexing: scan, chunk, embed, and store vectors in Qdrant",
      "Semantic retrieval with contextual answers from a local LLM (Ollama)",
      "CLI to index repositories and ask questions from the terminal",
      "Deep learning on RAG, backend design, and AI systems architecture",
    ],
    githubUrl: "https://github.com/Ganes769/dev-pilot",
  },
  {
    slug: "image-processing-api",
    title: "Image Processing API",
    tagline: "Cloudinary-style upload, transform, and retrieval",
    description:
      "Production-ready REST API for uploading, transforming, and managing images with secure JWT auth, Cloudinary storage, and real-time transforms — resize, crop, rotate, filters, and format conversion.",
    type: "Full-stack",
    technologies: [
      "Node.js",
      "Express",
      "Sharp",
      "Cloudinary",
      "PostgreSQL",
      "Drizzle ORM",
      "JWT",
    ],
    highlights: [
      "Secure user registration and login with JWT-protected endpoints",
      "Image upload, metadata storage, and paginated retrieval APIs",
      "On-demand transforms: resize, crop, rotate, filters, and format conversion",
      "PostgreSQL persistence with Drizzle ORM and Cloudinary cloud storage",
    ],
    githubUrl: "https://github.com/Ganes769/image-processing",
    liveUrl: "https://image-processing-pink.vercel.app",
  },
  {
    slug: "skillrank-recruitment-platform",
    title: "SkillRank Recruitment Platform",
    tagline: "Automating hiring from assessment to shortlist",
    description:
      "Comprehensive web application that streamlines the recruitment process by automating candidate assessments and evaluations. Built for cross-functional teams using Agile (Scrum, Kanban).",
    type: "Web App",
    technologies: [
      "React",
      "TypeScript",
      "REST API",
      "Node.js",
    ],
    highlights: [
      "End-to-end automated candidate assessment workflows",
      "RESTful APIs for secure data processing and integrations",
      "Responsive UI with modern design patterns and accessibility",
      "Agile delivery with Scrum & Kanban; timely collaboration",
    ],
  },
  {
    slug: "redline-firewatch",
    title: "Redline Firewatch",
    tagline: "Real-time job tracking & shift management",
    description:
      "Cross-platform mobile application for firefighter operations: real-time job tracking, automated shift management, and reliable offline functionality for iOS and Android.",
    type: "Mobile App",
    technologies: [
      "React Native",
      "TypeScript",
      "Offline-first",
      "iOS",
      "Android",
    ],
    highlights: [
      "Real-time job tracking and automated shift management",
      "Offline functionality for field use on iOS and Android",
      "Cross-platform codebase for faster feature parity",
      "Participated in Agile (Scrum/Kanban) with cross-functional teams",
    ],
  },
  {
    slug: "ai-gift-recommendation-app",
    title: "AI Gift Recommendation App",
    tagline: "Personalised suggestions via AI chatbot",
    description:
      "Intelligent gift recommendation mobile app integrating an AI chatbot for personalised suggestions. Implements a smart recommendation system to improve user discovery and conversion.",
    type: "Mobile App",
    technologies: [
      "React Native",
      "AI/LLM",
      "TypeScript",
      "Recommendation APIs",
    ],
    highlights: [
      "AI chatbot integration for personalised gift suggestions",
      "Smart recommendation system with ranking and filtering",
      "Mobile-first UX for discovery and checkout flows",
      "Collaborative development in an Agile team",
    ],
  },

  {
    slug: "job-recommendation-system",
    title: "Job Recommendation System",
    tagline: "Next.js + Reed API · 10% CTR improvement",
    description:
      "Personalised job recommendation system built with Next.js and the Reed API. Implements filtering, search, and ranking algorithms to deliver tailored job suggestions and boost engagement.",
    type: "Full-stack",
    technologies: ["Next.js", "Reed API", "JavaScript", "Search & Ranking"],
    highlights: [
      "Filtering, search, and ranking algorithms for tailored suggestions",
      "Integration with Reed API for UK job listings",
      "Improved user engagement with 10% increase in click-through rate (CTR)",
      "Academic project (BSc CS) demonstrating full-stack and API skills",
    ],
  },
];

export const services = [
  {
    title: "Web & mobile",
    description: "I build accessible React interfaces, from a Markdown editor for writers to offline shift tracking for firefighters.",
    tags: ["React", "TypeScript", "Next.js", "React Native"],
  },
  {
    title: "APIs & data",
    description: "I design authenticated APIs for recruitment, image processing, and tools that people and agents can use together.",
    tags: ["Node.js", "Fastify", "FastAPI", "PostgreSQL"],
  },
  {
    title: "AI engineering",
    description: "I connect language models to codebases and live tools using retrieval, local inference, and remote MCP servers.",
    tags: ["RAG", "MCP", "Qdrant", "Ollama"],
  },
];

export const experience = [
  {
    role: "Software Engineer", company: "Skillrank.io", place: "Delaware, USA", period: "Dec 2019 – Oct 2026",
    details: [
      "Built recruitment workflows and automated candidate assessments with React and TypeScript. Contributed to the Redline Firewatch app for iOS and Android using React Native.",
      "Integrated REST APIs and backend services. Debugging and workflow improvements increased application performance by 15%.",
      "Worked across engineering teams on requirements, testing, documentation, and deployment. Project execution efficiency improved by 12% and delivery consistency by 10%.",
    ],
  },
  {
    role: "Frontend Developer Intern", company: "LogicaBeans Pvt. Ltd.", place: "Kathmandu, Nepal", period: "May 2017 – Sep 2018",
    details: [
      "Built a rich text editor for a time-management platform, including formatting, auto-save, and content tagging.",
      "Created responsive React components with Tailwind CSS, improving usability by 20%. JavaScript A/B tests raised conversion rates by 15%.",
      "Worked with senior developers on component architecture, state management, documentation, and Git. Team process efficiency improved by 13%.",
    ],
  },
  {
    role: "Founding Member", company: "CSIT Association", place: "Butwal, Nepal", period: "Mar 2017 – Apr 2024",
    details: [
      "Organised webinars and hackathons, increasing participation by 15%.",
      "Developed career programmes that increased student engagement by 12%.",
    ],
  },
];

export const education = [
  {
    degree: "MSc Computer Science", university: "University of East London", place: "London, UK", period: "2025 – 2026",
    detail: "Distinction. Advanced Software Engineering (92%), Cloud Computing (91%), and Artificial Intelligence (91%).",
    dissertation: "Autonomous trading agent using news and market data fusion. Awarded a distinction.",
  },
  {
    degree: "BSc Computer Science", university: "Tribhuvan University", place: "Butwal, Nepal", period: "2019 – 2024",
    detail: "Distinction. Studied data structures and algorithms, database systems, operating systems, software engineering, and artificial intelligence.",
  },
];

export const skillGroups = [
  { title: "Frontend & mobile", skills: ["React", "Next.js", "React Native", "TypeScript", "JavaScript", "HTML & CSS", "Sass", "Tailwind CSS", "Vite"] },
  { title: "Backend & data", skills: ["Python", "Java", "Node.js", "Express", "Fastify", "FastAPI", "REST APIs", "GraphQL", "Microservices", "Asynchronous programming", "SQL", "PostgreSQL", "MySQL", "Transact-SQL", "MongoDB", "Redis", "Celery", "Drizzle ORM", "Turso"] },
  { title: "AI & agents", skills: ["MCP", "RAG", "Qdrant", "Ollama", "LangChain", "LangGraph", "LLM integration", "Agent tooling"] },
  { title: "Cloud & infrastructure", skills: ["AWS", "Lambda", "S3", "Cognito", "Step Functions", "EC2", "RDS", "DynamoDB", "CloudWatch", "API Gateway", "Serverless", "Cloudflare Workers", "Docker", "Vercel", "CI/CD"] },
  { title: "Tools & collaboration", skills: ["Git", "GitHub", "GitLab", "Bitbucket", "Sourcetree", "Postman", "Jira", "Confluence", "ClickUp", "Zoho", "Agile", "Scrum", "Kanban", "Code review", "Pair programming", "Testing", "Technical documentation"] },
];
