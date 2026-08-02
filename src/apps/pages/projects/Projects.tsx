import Container from "@components/container";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  highlights: string[];
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: "MCP Issue Tracker",
      description:
        "Full-stack issue tracker plus a remote MCP server so Cursor and Claude can create, update, and triage issues against a live production API — human UI and agent tools on the same backend.",
      technologies: [
        "React",
        "Fastify",
        "Better Auth",
        "Turso",
        "MCP",
        "Cloudflare Workers",
        "Vercel",
      ],
      githubUrl: "https://github.com/Ganes769/mcp-monorepo",
      liveUrl: "https://mcp-monorepo.vercel.app",
      highlights: [
        "MCP tools so AI agents can create, update, and triage issues",
        "Live production API with authentication",
        "Remote MCP server on Cloudflare Workers",
        "Shared backend for human UI and agent tooling",
      ],
    },
    {
      title: "Website Template",
      description:
        "Responsive website template for tech and entertainment agencies — hero storytelling, services, startup support, client testimonials, and partner sections designed for conversion-focused business presence.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
      liveUrl: "https://website-template-chi-one.vercel.app/",
      highlights: [
        "Full marketing layout: hero, about, services, and testimonials",
        "Audience segments for startups, SMEs, corporations, and government",
        "Startup support and partnership call-to-action sections",
        "Deployed live on Vercel as a reusable agency template",
      ],
    },
    {
      title: "WikiMasters",
      description:
        "Full-stack knowledge-sharing platform to create, share, and discover articles with a rich Markdown editor, file uploads, user auth, and real-time tracking.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Markdown",
        "PostgreSQL",
      ],
      githubUrl: "https://github.com/Ganes769/wikimasters",
      liveUrl: "https://wikimasters-eight.vercel.app",
      highlights: [
        "Rich Markdown editor for creating and publishing articles",
        "User authentication and file upload support",
        "Real-time article tracking and discovery",
        "Built with Next.js 16 and React 19 full-stack architecture",
      ],
    },
    {
      title: "DevPilot",
      description:
        "AI-powered dev tool (MVP) that indexes a codebase, stores embeddings in Qdrant, and answers natural-language questions about your code using a local LLM via RAG.",
      technologies: [
        "Python",
        "FastAPI",
        "Qdrant",
        "Ollama",
        "RAG",
        "CLI",
      ],
      githubUrl: "https://github.com/Ganes769/dev-pilot",
      highlights: [
        "End-to-end indexing: scan, chunk, embed, and store vectors in Qdrant",
        "Semantic retrieval with contextual answers from Ollama",
        "CLI to index repositories and ask questions from the terminal",
        "Source-aware answers with relevant file references",
      ],
    },
    {
      title: "Image Processing API",
      description:
        "Production-ready REST API for uploading, transforming, and managing images with secure JWT auth, Cloudinary storage, and real-time transforms.",
      technologies: [
        "Node.js",
        "Express",
        "Sharp",
        "Cloudinary",
        "PostgreSQL",
        "Drizzle ORM",
        "JWT",
      ],
      githubUrl: "https://github.com/Ganes769/image-processing",
      liveUrl: "https://image-processing-pink.vercel.app",
      highlights: [
        "Secure user registration and login with JWT-protected endpoints",
        "Image upload, metadata storage, and paginated retrieval APIs",
        "On-demand transforms: resize, crop, rotate, filters, and format conversion",
        "PostgreSQL persistence with Drizzle ORM and Cloudinary cloud storage",
      ],
    },
    {
      title: "SkillRank Recruitment Platform",
      description:
        "Comprehensive web application designed to streamline the recruitment process by automating candidate assessments and evaluations.",
      technologies: ["React", "TypeScript", "REST API", "Node.js"],
      highlights: [
        "Implemented automated candidate assessment workflows",
        "Designed and integrated RESTful APIs for efficient data processing",
        "Built responsive UI components following modern design patterns",
        "Collaborated with cross-functional teams using Agile methodologies",
      ],
    },
    {
      title: "Redline Firewatch Mobile App",
      description:
        "React Native application for fire monitoring and alert systems, delivering seamless experience across iOS and Android platforms.",
      technologies: ["React Native", "TypeScript", "Mobile Development"],
      highlights: [
        "Developed cross-platform mobile application using React Native",
        "Implemented real-time alert and notification systems",
        "Ensured responsive design across various device sizes",
        "Optimised performance for smooth user experience",
      ],
    },
  ];

  return (
    <Container>
      <div>
        <p className="text-2xl leading-1 mb-3 capitalize ml-1">Projects</p>
        <p className="mb-6 text-black">
          A collection of projects I've worked on, demonstrating my technical
          skills and problem-solving abilities.
        </p>

        <div className="space-y-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-black">
                  {project.title}
                </h3>
                <div className="flex gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black hover:text-blue-600 transition-colors"
                      aria-label="GitHub Repository"
                    >
                      <FaGithub size={20} />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-black hover:text-blue-600 transition-colors"
                      aria-label="Live Demo"
                    >
                      <FaExternalLinkAlt size={18} />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-black mb-3">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-3">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-3">
                <p className="font-semibold text-black mb-2">
                  Key Highlights:
                </p>
                <ul className="list-disc list-inside space-y-1 text-black">
                  {project.highlights.map((highlight, highlightIndex) => (
                    <li key={highlightIndex} className="text-sm">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
