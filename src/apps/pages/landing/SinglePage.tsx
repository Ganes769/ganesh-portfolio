import Container from "@components/container";
import GridContainer from "@components/grid-container";
import TimeLine from "@components/timeline";
import { SocialLink } from "@components/social-links";
import ScrollFadeInUp from "@components/scroll-fade-in-up";
import HeroBackground from "@components/hero-background";
import SpiderManHero from "@components/spider-man-hero";
import ComicHeading from "@components/comic-heading";
import WebCorners from "@components/web-corners";
import { DewWebOverlay } from "@components/realistic-webs";
import {
  aiSkills,
  dataBase,
  otherTools,
  skills,
  versionControl,
  socialLinks,
  contactDetails,
} from "@constants/content";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { trackCVDownload } from "../../../utils/analytics";

const SECTION_IDS = {
  intro: "intro",
  about: "about",
  skills: "skills",
  experience: "experience",
  education: "education",
  projects: "projects",
  contact: "contact",
} as const;

const PROFESSIONAL_SUMMARY =
  "MSc Computer Science graduate building with React, TypeScript, and AI tooling — RAG systems, MCP servers, and LLM-powered workflows. Seeking junior Software Engineering / AI roles in the UK (right to work).";

const workExperience = [
  {
    company: {
      name: "Skillrank.io",
      duration: "Dec 2024 – Dec 2025",
      role: "Software Engineer",
    },
    contribute: [
      "Developed a comprehensive web application for SkillRank, streamlining recruitment with automated candidate assessments using React and TypeScript.",
      "Contributed to the Redline Firewatch mobile application using React Native, delivering a seamless experience across iOS and Android.",
      "Designed and implemented RESTful APIs for user interactions and data processing, ensuring performance and scalability.",
      "Collaborated with cross-functional teams using Agile methodologies, daily stand-ups and sprint planning.",
      "Implemented testing strategies to ensure code quality and reliability.",
    ],
  },
  {
    company: {
      name: "LogicaBeans Pvt. Ltd.",
      duration: "May 2024 – Sept 2024",
      role: "Frontend Developer Intern",
    },
    contribute: [
      "Developed a Time Management System with a full-featured rich text editor using React and TypeScript.",
      "Built a multi-functional text editor with formatting, auto-save and content tagging.",
      "Gained hands-on experience with component-based architecture and state management.",
      "Worked with senior developers on code structure, documentation and Git version control.",
    ],
  },
];

const education = [
  {
    company: {
      name: "University of East London",
      duration: "May 2025 – May 2026",
      role: "Masters of Science in Computer Science",
    },
    contribute: ["London, United Kingdom"],
  },
  {
    company: {
      name: "Tribhuvan University",
      duration: "Jan 2019 – Jan 2025",
      role: "Bachelor in Computer Science",
    },
    contribute: ["Butwal, Nepal"],
  },
];

type Project = {
  title: string;
  tagline: string;
  description: string;
  type: "Web App" | "Mobile App" | "Full-stack" | "Portfolio";
  technologies: string[];
  highlights: string[];
  metric?: string;
  githubUrl?: string;
  liveUrl?: string;
  accent: "indigo" | "emerald" | "amber" | "rose" | "sky" | "violet";
};

const projects: Project[] = [
  {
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
    accent: "violet",
  },
  {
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
    accent: "sky",
  },
  {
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
    accent: "emerald",
  },
  {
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
    accent: "indigo",
  },
  {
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
    accent: "amber",
  },
  {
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
      "RESTful APIs",
    ],
    highlights: [
      "End-to-end automated candidate assessment workflows",
      "RESTful APIs for secure data processing and integrations",
      "Responsive UI with modern design patterns and accessibility",
      "Agile delivery with Scrum & Kanban; timely collaboration",
    ],
    accent: "indigo",
  },
  {
    title: "Firefighter Operations Mobile App",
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
    accent: "rose",
  },
  {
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
    accent: "violet",
  },

  {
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
    metric: "10% CTR ↑",
    accent: "amber",
  },
];

export default function SinglePage() {
  const handleDownloadCV = () => {
    trackCVDownload("hero_button");
    const link = document.createElement("a");
    link.href = "/ganesh-gnawali.pdf";
    link.download = "Ganesh-Gnawali-CV.pdf";
    link.click();
  };

  return (
    <main className="flex flex-col bg-spidey-navy">
      {/* Intro */}
      <section
        id={SECTION_IDS.intro}
        className="relative overflow-hidden min-h-[calc(100dvh-3.5rem)] flex items-end lg:items-center px-4 pt-6 pb-10 sm:pt-8 sm:pb-12"
      >
        <HeroBackground />
        <Container className="relative z-10 !m-0 !p-0 sm:!p-4 md:!mx-auto max-w-6xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 lg:gap-8 items-end lg:items-center">
            <ScrollFadeInUp duration={0.7} offsetY={20}>
              <div className="text-center lg:text-left pb-4 lg:pb-16">
                <p className="font-display text-spidey-red text-xl sm:text-2xl tracking-widest drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                  Friendly neighborhood
                </p>
                <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[0.95] text-spidey-cream drop-shadow-[0_8px_24px_rgba(0,0,0,0.75)]">
                  Ganesh Gnawali
                </h1>
                <span className="font-display text-spidey-gold text-2xl sm:text-4xl mt-2 block drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
                  Software Engineer
                </span>
                <p className="mt-5 text-spidey-cream/90 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {PROFESSIONAL_SUMMARY}
                </p>
                <div className="mt-5 mb-5">
                    <SocialLink
                      SocialData={socialLinks}
                      className="lg:justify-start"
                    />
                </div>
                <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 sm:gap-4">
                  <a
                    href={`#${SECTION_IDS.contact}`}
                    className="shrink-0 px-6 py-3 rounded-md border border-spidey-gold/80 bg-spidey-red font-display tracking-wide text-white text-lg hover:bg-spidey-red-dark focus:outline-none focus:ring-2 focus:ring-spidey-gold shadow-[0_12px_30px_rgba(225,29,46,0.45)]"
                  >
                    Send a signal
                  </a>
                  <button
                    onClick={handleDownloadCV}
                    className="shrink-0 px-6 py-3 rounded-md border border-white/40 text-spidey-cream bg-black/35 backdrop-blur-sm font-display tracking-wide text-lg hover:bg-spidey-blue/50 focus:outline-none focus:ring-2 focus:ring-spidey-gold"
                  >
                    Download CV
                  </button>
                </div>
              </div>
            </ScrollFadeInUp>
            <ScrollFadeInUp delay={0.12} duration={0.8} offsetY={24}>
              <SpiderManHero />
            </ScrollFadeInUp>
          </div>
        </Container>
      </section>

      {/* About */}

      {/* Skills */}
      <section
        id={SECTION_IDS.skills}
        className="relative py-12 sm:py-16 bg-spidey-navy border-t-2 border-spidey-red overflow-hidden"
      >
        <WebCorners />
        <DewWebOverlay className="absolute right-[-10%] top-[-8%] w-[520px] rotate-12" />
        <DewWebOverlay className="absolute -left-20 bottom-[-12%] w-[400px] -rotate-12 opacity-40" />
        <Container>
          <ScrollFadeInUp>
            <ComicHeading
              kicker="Spider-Sense"
              title="Technical skills"
              subtitle="React and TypeScript on the frontend, plus AI/MCP experience — RAG pipelines, LLM workflows, and agent tooling — across the stack. Relevant for UK junior and AI engineering roles."
            />
          </ScrollFadeInUp>
          <ScrollFadeInUp delay={0.05}>
            <h3 className="font-display text-xl text-spidey-gold mb-3">AI &amp; MCP</h3>
            <div className="px-0 mb-8">
              <GridContainer GridData={aiSkills} />
            </div>
          </ScrollFadeInUp>
          <ScrollFadeInUp delay={0.08}>
            <h3 className="font-display text-xl text-spidey-gold mb-3">
              Core technologies
            </h3>
            <div className="px-0 mb-8">
              <GridContainer GridData={skills} />
            </div>
          </ScrollFadeInUp>
          <ScrollFadeInUp delay={0.1}>
            <h3 className="font-display text-xl text-spidey-gold mb-3">
              Version control
            </h3>
            <div className="px-0 mb-8">
              <GridContainer GridData={versionControl} />
            </div>
          </ScrollFadeInUp>
          <ScrollFadeInUp delay={0.1}>
            <h3 className="font-display text-xl text-spidey-gold mb-3">Database</h3>
            <div className="px-0 mb-8">
              <GridContainer GridData={dataBase} />
            </div>
          </ScrollFadeInUp>
          <ScrollFadeInUp delay={0.15}>
            <h3 className="font-display text-xl text-spidey-gold mb-3">
              Tools &amp; cloud
            </h3>
            <div className="px-0 mb-8">
              <GridContainer GridData={otherTools} />
            </div>
          </ScrollFadeInUp>
          <ScrollFadeInUp delay={0.2}>
            <h3 className="font-display text-2xl text-spidey-cream mt-8 mb-4">
              Professional skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Problem solving",
                  desc: "Analytical debugging and performance optimisation.",
                },
                {
                  title: "Team collaboration",
                  desc: "Agile teams, code reviews and pair programming.",
                },
                {
                  title: "Continuous learning",
                  desc: "Keeping up with industry trends and best practices.",
                },
                {
                  title: "Attention to detail",
                  desc: "Code quality, testing and documentation.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-spidey-ink/70 p-4 rounded-md border-2 border-spidey-red/50 comic-panel hover:border-spidey-gold transition-colors"
                >
                  <h4 className="font-display text-lg text-spidey-gold mb-1">
                    {item.title}
                  </h4>
                  <p className="text-sm text-spidey-cream/80">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollFadeInUp>
        </Container>
      </section>

      {/* Experience & Education */}
      <section
        id={SECTION_IDS.experience}
        className="relative py-12 sm:py-16 bg-[#0a0f1e] border-t-2 border-spidey-blue overflow-hidden"
      >
        <WebCorners />
        <img
          src="https://images.unsplash.com/photo-1505925456693-124134d66749?auto=format&fit=crop&w=1400&q=70"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14] mix-blend-lighten"
        />
        <DewWebOverlay className="absolute -left-24 bottom-0 w-[460px] -rotate-6" />
        <DewWebOverlay className="absolute right-[-8%] top-8 w-[380px] rotate-12 opacity-40" />
        <Container>
          <ScrollFadeInUp>
            <ComicHeading
              kicker="Patrol log"
              title="Experience"
              subtitle="Professional experience building scalable web and mobile applications."
            />
          </ScrollFadeInUp>
          <div className="space-y-0">
            {workExperience.map((it, index) => (
              <ScrollFadeInUp key={index} delay={index * 0.06}>
                <TimeLine company={it.company} contribute={it.contribute} />
              </ScrollFadeInUp>
            ))}
          </div>

          <ScrollFadeInUp delay={0.12}>
            <div id={SECTION_IDS.education} className="mt-12">
              <ComicHeading
                kicker="Training academy"
                title="Education"
                subtitle="Academic background in computer science and software development."
              />
            </div>
          </ScrollFadeInUp>
          <div className="space-y-0">
            {education.map((it, index) => (
              <ScrollFadeInUp key={index} delay={0.12 + index * 0.06}>
                <TimeLine company={it.company} contribute={it.contribute} />
              </ScrollFadeInUp>
            ))}
          </div>
        </Container>
      </section>

      {/* Projects */}
      <section
        id={SECTION_IDS.projects}
        className="relative py-14 sm:py-20 bg-spidey-navy border-t-2 border-spidey-red overflow-hidden"
      >
        <WebCorners />
        <DewWebOverlay className="absolute -right-16 top-10 w-[420px] rotate-6" />
        <DewWebOverlay className="absolute -left-10 bottom-[-10%] w-[360px] -rotate-8 opacity-40" />
        <Container className="max-w-5xl">
          <ScrollFadeInUp>
            <ComicHeading
              kicker="Comic panels"
              title="Projects"
              subtitle="Hands-on work across web, mobile, and full-stack."
            />
          </ScrollFadeInUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {projects.map((project, index) => (
              <ScrollFadeInUp key={index} delay={index * 0.06}>
                <article className="group h-full flex flex-col bg-spidey-ink/80 rounded-md border-2 border-spidey-red/70 comic-panel hover:border-spidey-gold hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div className="flex flex-col h-full p-5 sm:p-6 border-l-4 border-l-spidey-red group-hover:border-l-spidey-gold">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span className="text-[10px] sm:text-xs font-display tracking-wider text-spidey-gold border border-spidey-gold/40 rounded px-2 py-1">
                        {project.type}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {project.metric && (
                          <span className="text-xs font-bold text-spidey-navy bg-spidey-gold px-2 py-1 rounded">
                            {project.metric}
                          </span>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-spidey-cream hover:text-spidey-gold hover:bg-spidey-red/40 transition-colors"
                            aria-label="GitHub"
                          >
                            <FaGithub size={16} />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-spidey-cream hover:text-spidey-gold hover:bg-spidey-red/40 transition-colors"
                            aria-label="Live site"
                          >
                            <FaExternalLinkAlt size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                    <h3 className="font-display text-2xl text-spidey-cream leading-snug mb-1 group-hover:text-spidey-gold transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-spidey-red text-xs sm:text-sm font-medium mb-3">
                      {project.tagline}
                    </p>
                    <p className="text-spidey-cream/80 text-sm leading-relaxed mb-4 flex-grow">
                      {project.description}
                    </p>
                    {project.highlights.length > 0 && (
                      <ul className="space-y-1.5 mb-4">
                        {project.highlights.slice(0, 2).map((h, i) => (
                          <li
                            key={i}
                            className="flex gap-2 text-xs sm:text-sm text-spidey-cream/80"
                          >
                            <span className="text-spidey-gold shrink-0 mt-0.5" aria-hidden>
                              ✓
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="flex flex-wrap gap-2 pt-3 border-t border-spidey-red/30">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 text-xs font-medium rounded-md bg-spidey-blue/30 text-spidey-cream border border-spidey-blue/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollFadeInUp>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact */}
      <section
        id={SECTION_IDS.contact}
        className="relative py-12 sm:py-16 bg-[#0a0f1e] border-t-2 border-spidey-gold overflow-hidden"
      >
        <WebCorners />
        <DewWebOverlay className="absolute right-[-12%] top-[-10%] w-[440px] rotate-6" />
        <Container>
          <ScrollFadeInUp>
            <ComicHeading
              kicker="Daily Bugle hotline"
              title="Get in touch"
              subtitle="I'm open to early-career and graduate software engineering roles in the UK. Reach out via email or LinkedIn."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {contactDetails.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target={
                    item.href.startsWith("mailto") ||
                    item.href.startsWith("tel")
                      ? "_self"
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 p-4 sm:p-5 bg-spidey-ink/80 rounded-md border-2 border-spidey-red/50 comic-panel hover:border-spidey-gold transition-all duration-300 group"
                >
                  <span className="shrink-0 p-2 rounded-lg bg-spidey-red text-white group-hover:bg-spidey-gold group-hover:text-spidey-navy transition-colors">
                    {item.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-display tracking-wider text-spidey-gold mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-spidey-cream break-all">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <SocialLink SocialData={socialLinks} />
            </div>
            <div className="mt-8 pt-8 border-t border-spidey-red/40">
              <p className="text-spidey-cream/80 text-sm">
                UK-based · Right to work in the UK · Available for remote and
                hybrid roles
              </p>
            </div>
          </ScrollFadeInUp>
        </Container>
      </section>
    </main>
  );
}

export { SECTION_IDS };
