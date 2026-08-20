import { useMemo, useState } from "react";
import Profile from "@assets/profile.jpg";
import {
  VscAccount,
  VscBell,
  VscCheck,
  VscChevronDown,
  VscChevronRight,
  VscClose,
  VscCode,
  VscError,
  VscExtensions,
  VscFiles,
  VscJson,
  VscKey,
  VscLock,
  VscMarkdown,
  VscRemote,
  VscSearch,
  VscSettingsGear,
  VscSourceControl,
  VscSplitHorizontal,
  VscSymbolClass,
  VscWarning,
} from "react-icons/vsc";
import { FaExternalLinkAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { trackCVDownload } from "../../../utils/analytics";
import "./vscode-portfolio.css";

type FileId =
  | "readme"
  | "about"
  | "skills"
  | "experience"
  | "education"
  | "projects"
  | "environment"
  | "contact";

type PortfolioFile = {
  id: FileId;
  name: string;
  icon: React.ReactNode;
  language: string;
  breadcrumb: string;
};

const files: PortfolioFile[] = [
  {
    id: "readme",
    name: "README.md",
    icon: <VscMarkdown />,
    language: "Markdown",
    breadcrumb: "portfolio",
  },
  {
    id: "about",
    name: "about.ts",
    icon: <span className="file-type file-type-ts">TS</span>,
    language: "TypeScript",
    breadcrumb: "src",
  },
  {
    id: "skills",
    name: "skills.json",
    icon: <VscJson />,
    language: "JSON",
    breadcrumb: "src/data",
  },
  {
    id: "experience",
    name: "experience.ts",
    icon: <span className="file-type file-type-ts">TS</span>,
    language: "TypeScript",
    breadcrumb: "src/data",
  },
  {
    id: "education",
    name: "education.md",
    icon: <VscMarkdown />,
    language: "Markdown",
    breadcrumb: "docs",
  },
  {
    id: "projects",
    name: "projects.tsx",
    icon: <span className="file-type file-type-react">⚛</span>,
    language: "TypeScript React",
    breadcrumb: "src/components",
  },
  {
    id: "environment",
    name: ".env",
    icon: <VscKey />,
    language: "Environment Variables",
    breadcrumb: "",
  },
  {
    id: "contact",
    name: "contact.ts",
    icon: <span className="file-type file-type-ts">TS</span>,
    language: "TypeScript",
    breadcrumb: "src",
  },
];

const workExperience = [
  {
    role: "Software Engineer",
    company: "Skillrank.io",
    date: "Dec 2024 — Dec 2025",
    bullets: [
      "Built recruitment workflows and automated candidate assessments with React and TypeScript.",
      "Contributed to a cross-platform React Native application for firefighter operations.",
      "Designed REST APIs for secure data processing, scalability, and integrations.",
      "Worked with cross-functional Agile teams through planning, reviews, and delivery.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "LogicaBeans Pvt. Ltd.",
    date: "May 2024 — Sept 2024",
    bullets: [
      "Developed a time-management platform with a rich text editing experience.",
      "Implemented formatting, auto-save, and content-tagging workflows.",
      "Worked on component architecture, documentation, and Git-based delivery.",
    ],
  },
];

const projects = [
  {
    title: "MCP Issue Tracker",
    type: "Full-stack",
    description:
      "Issue tracker with a remote MCP server so AI agents and people operate against the same authenticated production API.",
    stack: ["React", "Fastify", "Turso", "MCP", "Cloudflare Workers"],
    github: "https://github.com/Ganes769/mcp-monorepo",
    live: "https://mcp-monorepo.vercel.app",
  },
  {
    title: "WikiMasters",
    type: "Full-stack",
    description:
      "Knowledge-sharing platform with Markdown authoring, authentication, uploads, discovery, and article tracking.",
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    github: "https://github.com/Ganes769/wikimasters",
    live: "https://wikimasters-eight.vercel.app",
  },
  {
    title: "DevPilot",
    type: "AI / RAG",
    description:
      "Codebase Q&A tool that indexes source, stores embeddings, retrieves context, and answers questions using a local LLM.",
    stack: ["Python", "FastAPI", "Qdrant", "Ollama", "RAG"],
    github: "https://github.com/Ganes769/dev-pilot",
  },
  {
    title: "Image Processing API",
    type: "Backend",
    description:
      "Production-focused API for secure image upload, storage, transformation, and retrieval.",
    stack: ["Node.js", "Express", "Sharp", "Cloudinary", "PostgreSQL"],
    github: "https://github.com/Ganes769/image-processing",
    live: "https://image-processing-pink.vercel.app",
  },
  {
    title: "Website Template",
    type: "Frontend",
    description:
      "Responsive conversion-focused marketing template for technology and creative agencies.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    live: "https://website-template-chi-one.vercel.app/",
  },
];

const skillGroups = [
  {
    key: "frontend",
    values: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind"],
  },
  {
    key: "backend",
    values: ["Node.js", "FastAPI", "REST APIs", "GraphQL", "Python", "PostgreSQL"],
  },
  {
    key: "ai_and_agents",
    values: ["MCP", "RAG", "Qdrant", "Ollama", "LLM workflows", "Agent tooling"],
  },
  {
    key: "cloud_and_tools",
    values: ["AWS", "Cloudflare Workers", "Docker", "Git", "Postman", "Jira"],
  },
];

export default function VscodePortfolio() {
  const initialFile = useMemo(() => {
    const id = window.location.hash.slice(1) as FileId;
    return files.some((file) => file.id === id) ? id : "readme";
  }, []);
  const [activeFile, setActiveFile] = useState<FileId>(initialFile);
  const [explorerOpen, setExplorerOpen] = useState(true);
  const [portfolioOpen, setPortfolioOpen] = useState(true);

  const active = files.find((file) => file.id === activeFile) ?? files[0];

  const openFile = (id: FileId) => {
    setActiveFile(id);
    window.history.replaceState(null, "", `#${id}`);
    if (window.innerWidth < 760) setExplorerOpen(false);
  };

  const handleDownloadCV = () => {
    trackCVDownload("vscode_readme");
    const link = document.createElement("a");
    link.href = "/ganesh-gnawali.pdf";
    link.download = "Ganesh-Gnawali-CV.pdf";
    link.click();
  };

  return (
    <div className="vscode-window">
      <TitleBar fileName={active.name} />

      <div className="workbench">
        <ActivityBar
          explorerOpen={explorerOpen}
          onToggleExplorer={() => setExplorerOpen((open) => !open)}
        />

        <Explorer
          activeFile={activeFile}
          isOpen={explorerOpen}
          portfolioOpen={portfolioOpen}
          onTogglePortfolio={() => setPortfolioOpen((open) => !open)}
          onOpenFile={openFile}
          onClose={() => setExplorerOpen(false)}
        />

        <main className="editor" aria-live="polite">
          <EditorTabs activeFile={activeFile} onOpenFile={openFile} />
          <QuickNavigation activeFile={activeFile} onOpenFile={openFile} />
          <div className="breadcrumbs">
            <span>portfolio</span>
            {active.breadcrumb && (
              <>
                <VscChevronRight />
                <span>{active.breadcrumb}</span>
              </>
            )}
            <VscChevronRight />
            <span className="breadcrumbs-current">{active.name}</span>
            <VscSplitHorizontal className="breadcrumbs-action" />
          </div>

          <div className="editor-scroll">
            <LineNumbers />
            <div className="editor-content">
              {activeFile === "readme" && (
                <ReadmeFile onDownloadCV={handleDownloadCV} onOpenFile={openFile} />
              )}
              {activeFile === "about" && <AboutFile />}
              {activeFile === "skills" && <SkillsFile />}
              {activeFile === "experience" && <ExperienceFile />}
              {activeFile === "education" && <EducationFile />}
              {activeFile === "projects" && <ProjectsFile />}
              {activeFile === "environment" && <EnvironmentFile />}
              {activeFile === "contact" && <ContactFile />}
            </div>
            <MiniMap activeFile={activeFile} />
          </div>
        </main>

        {explorerOpen && (
          <button
            className="mobile-scrim"
            aria-label="Close Explorer"
            onClick={() => setExplorerOpen(false)}
          />
        )}
      </div>

      <StatusBar language={active.language} />
    </div>
  );
}

function TitleBar({ fileName }: { fileName: string }) {
  return (
    <header className="title-bar">
      <div className="window-controls" aria-hidden>
        <span className="control control-close" />
        <span className="control control-minimise" />
        <span className="control control-maximise" />
      </div>
      <div className="app-menu">
        <VscCode className="vscode-logo" />
        <span>File</span>
        <span>Edit</span>
        <span>Selection</span>
        <span>View</span>
        <span>Go</span>
        <span>Run</span>
        <span>Terminal</span>
        <span>Help</span>
      </div>
      <div className="command-center">
        <VscSearch />
        <span>ganesh-portfolio — {fileName}</span>
      </div>
      <div className="layout-controls" aria-hidden>
        <span>◫</span>
        <span>▣</span>
        <span>◧</span>
      </div>
    </header>
  );
}

function ActivityBar({
  explorerOpen,
  onToggleExplorer,
}: {
  explorerOpen: boolean;
  onToggleExplorer: () => void;
}) {
  return (
    <aside className="activity-bar" aria-label="Activity bar">
      <div>
        <button
          className={`activity-item ${explorerOpen ? "activity-item-active" : ""}`}
          onClick={onToggleExplorer}
          aria-label="Explorer"
          title="Explorer"
        >
          <VscFiles />
        </button>
        <button className="activity-item" aria-label="Search" title="Search">
          <VscSearch />
        </button>
        <button
          className="activity-item activity-with-badge"
          aria-label="Source Control"
          title="Source Control"
        >
          <VscSourceControl />
          <span className="activity-badge">3</span>
        </button>
        <button className="activity-item" aria-label="Run and Debug" title="Run and Debug">
          <VscSymbolClass />
        </button>
        <button className="activity-item" aria-label="Extensions" title="Extensions">
          <VscExtensions />
        </button>
      </div>
      <div className="activity-bottom">
        <a
          className="activity-item"
          href="https://github.com/Ganes769"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          title="GitHub profile"
        >
          <VscAccount />
        </a>
        <button className="activity-item" aria-label="Settings" title="Settings">
          <VscSettingsGear />
        </button>
      </div>
    </aside>
  );
}

function Explorer({
  activeFile,
  isOpen,
  portfolioOpen,
  onTogglePortfolio,
  onOpenFile,
  onClose,
}: {
  activeFile: FileId;
  isOpen: boolean;
  portfolioOpen: boolean;
  onTogglePortfolio: () => void;
  onOpenFile: (id: FileId) => void;
  onClose: () => void;
}) {
  return (
    <aside className={`explorer ${isOpen ? "explorer-open" : ""}`}>
      <div className="explorer-title">
        <span>EXPLORER</span>
        <button aria-label="More Explorer actions">•••</button>
        <button className="explorer-mobile-close" onClick={onClose} aria-label="Close Explorer">
          <VscClose />
        </button>
      </div>
      <button className="folder-heading" onClick={onTogglePortfolio}>
        {portfolioOpen ? <VscChevronDown /> : <VscChevronRight />}
        <span>GANESH-PORTFOLIO</span>
      </button>
      {portfolioOpen && (
        <div className="file-tree">
          {files
            .filter((file) => file.id === "environment")
            .map((file) => (
              <button
                key={file.id}
                className={`file-row file-row-root ${
                  activeFile === file.id ? "file-row-active" : ""
                }`}
                onClick={() => onOpenFile(file.id)}
              >
                <span className="file-icon file-icon-env">{file.icon}</span>
                <span>{file.name}</span>
                <VscLock className="env-file-lock" />
              </button>
            ))}
          <div className="tree-folder">
            <VscChevronDown />
            <span className="folder-icon">src</span>
          </div>
          {files.filter((file) => file.id !== "environment").map((file) => (
            <button
              key={file.id}
              className={`file-row ${activeFile === file.id ? "file-row-active" : ""}`}
              onClick={() => onOpenFile(file.id)}
            >
              <span className="file-icon">{file.icon}</span>
              <span>{file.name}</span>
              {file.id === "projects" && <span className="file-modified">M</span>}
            </button>
          ))}
          <div className="tree-folder tree-folder-closed">
            <VscChevronRight />
            <span>public</span>
          </div>
          <div className="tree-folder tree-folder-closed">
            <VscChevronRight />
            <span>node_modules</span>
          </div>
          <div className="file-row file-row-static">
            <VscJson className="file-json" />
            <span>package.json</span>
          </div>
          <div className="file-row file-row-static">
            <span className="file-type file-type-git">◆</span>
            <span>.gitignore</span>
          </div>
        </div>
      )}
      <div className="explorer-section">
        <VscChevronRight />
        <span>OUTLINE</span>
      </div>
      <div className="explorer-section">
        <VscChevronRight />
        <span>TIMELINE</span>
      </div>
    </aside>
  );
}

function EditorTabs({
  activeFile,
  onOpenFile,
}: {
  activeFile: FileId;
  onOpenFile: (id: FileId) => void;
}) {
  const visibleTabs = files.filter(
    (file) => file.id === "readme" || file.id === "projects" || file.id === activeFile,
  );

  return (
    <div className="editor-tabs" role="tablist" aria-label="Open files">
      {visibleTabs.map((file) => (
        <button
          key={file.id}
          role="tab"
          aria-selected={activeFile === file.id}
          className={`editor-tab ${activeFile === file.id ? "editor-tab-active" : ""}`}
          onClick={() => onOpenFile(file.id)}
        >
          <span className="file-icon">{file.icon}</span>
          <span>{file.name}</span>
          {file.id === "projects" ? <span className="tab-dot">●</span> : <VscClose />}
        </button>
      ))}
      <div className="editor-tabs-fill" />
    </div>
  );
}

function QuickNavigation({
  activeFile,
  onOpenFile,
}: {
  activeFile: FileId;
  onOpenFile: (id: FileId) => void;
}) {
  const navigationItems: { id: FileId; label: string }[] = [
    { id: "readme", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "projects", label: "Projects" },
  ];

  return (
    <nav className="quick-navigation" aria-label="Portfolio navigation">
      <div className="quick-navigation-scroll">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            className={activeFile === item.id ? "quick-nav-active" : ""}
            onClick={() => onOpenFile(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <button
        className={`quick-contact ${activeFile === "contact" ? "quick-contact-active" : ""}`}
        onClick={() => onOpenFile("contact")}
      >
        <span className="quick-contact-dot" />
        Contact me
        <span className="quick-contact-arrow">↗</span>
      </button>
    </nav>
  );
}

function LineNumbers() {
  return (
    <div className="line-numbers" aria-hidden>
      {Array.from({ length: 80 }, (_, index) => (
        <span key={index}>{index + 1}</span>
      ))}
    </div>
  );
}

function MiniMap({ activeFile }: { activeFile: FileId }) {
  const lines = activeFile === "projects" ? 22 : activeFile === "readme" ? 14 : 18;
  return (
    <div className="minimap" aria-hidden>
      {Array.from({ length: lines }, (_, index) => (
        <span
          key={index}
          style={{
            width: `${36 + ((index * 31) % 58)}%`,
            marginLeft: `${(index * 13) % 12}%`,
          }}
        />
      ))}
    </div>
  );
}

function ReadmeFile({
  onDownloadCV,
  onOpenFile,
}: {
  onDownloadCV: () => void;
  onOpenFile: (id: FileId) => void;
}) {
  return (
    <article className="document readme-document">
      <div className="readme-grid">
        <div className="readme-copy">
          <p className="code-comment">// Welcome to my workspace</p>
          <div className="availability">
            <span className="availability-dot" />
            Available for junior software engineering roles
          </div>
          <h1>
            Ganesh
            <br />
            <span>Gnawali.</span>
          </h1>
          <p className="readme-role">
            <span className="syntax-keyword">const</span>{" "}
            <span className="syntax-variable">role</span>{" "}
            <span className="syntax-operator">=</span>{" "}
            <span className="syntax-string">"Software Engineer"</span>;
          </p>
          <p className="readme-summary">
            MSc Computer Science graduate building polished web products, APIs,
            AI tooling, MCP servers, and RAG workflows. Based in the UK with the
            right to work.
          </p>
          <div className="editor-actions">
            <button className="primary-editor-button" onClick={() => onOpenFile("projects")}>
              <VscCode /> View projects
            </button>
            <button className="secondary-editor-button" onClick={onDownloadCV}>
              Download CV
            </button>
          </div>
          <div className="quick-open">
            <span>⌘</span>
            <span>P</span>
            <p>Use Explorer to open a portfolio file</p>
          </div>
        </div>
        <div className="profile-pane">
          <div className="profile-glow" />
          <div className="profile-frame">
            <div className="profile-frame-title">
              <span>profile.jpg</span>
              <span>×</span>
            </div>
            <img src={Profile} alt="Ganesh Gnawali" />
            <div className="profile-frame-meta">
              <span>London, UK</span>
              <span>Open to work</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function AboutFile() {
  return (
    <article className="document">
      <FileHeading
        comment="// about.ts"
        title="The developer behind the code."
        description="I turn ideas into reliable, accessible products and enjoy working where frontend craft meets backend systems."
      />
      <pre className="code-block" aria-label="Developer profile object">
        <code>
          <span className="syntax-keyword">export const</span>{" "}
          <span className="syntax-variable">developer</span>{" "}
          <span className="syntax-operator">=</span> {"{"}
          {"\n"}  <span className="syntax-property">name</span>:{" "}
          <span className="syntax-string">"Ganesh Gnawali"</span>,
          {"\n"}  <span className="syntax-property">location</span>:{" "}
          <span className="syntax-string">"London, United Kingdom"</span>,
          {"\n"}  <span className="syntax-property">focus</span>: [
          {"\n"}    <span className="syntax-string">"Product-minded engineering"</span>,
          {"\n"}    <span className="syntax-string">"Frontend architecture"</span>,
          {"\n"}    <span className="syntax-string">"AI-assisted developer tools"</span>
          {"\n"}  ],
          {"\n"}  <span className="syntax-property">rightToWork</span>:{" "}
          <span className="syntax-boolean">true</span>,
          {"\n"}{"}"};
        </code>
      </pre>
      <div className="info-grid">
        <InfoCard
          label="01"
          title="Product thinking"
          text="I care about the user journey, not only the implementation."
        />
        <InfoCard
          label="02"
          title="Engineering quality"
          text="Readable code, dependable APIs, testing, and deliberate trade-offs."
        />
        <InfoCard
          label="03"
          title="Continuous learning"
          text="I actively explore modern web architecture, LLMs, agents, and MCP."
        />
      </div>
    </article>
  );
}

function SkillsFile() {
  return (
    <article className="document">
      <FileHeading
        comment="// skills.json"
        title="Tools I ship with."
        description="A practical toolkit covering product interfaces, backend services, cloud infrastructure, and AI workflows."
      />
      <div className="json-card">
        <div className="json-brace">{"{"}</div>
        {skillGroups.map((group, index) => (
          <div className="skill-group" key={group.key}>
            <div className="skill-key">
              <span className="syntax-string">"{group.key}"</span>
              <span className="syntax-operator">:</span> [
            </div>
            <div className="skill-values">
              {group.values.map((skill) => (
                <span key={skill}>"{skill}"</span>
              ))}
            </div>
            <div className="skill-close">]{index < skillGroups.length - 1 ? "," : ""}</div>
          </div>
        ))}
        <div className="json-brace">{"}"}</div>
      </div>
    </article>
  );
}

function ExperienceFile() {
  return (
    <article className="document">
      <FileHeading
        comment="// experience.ts"
        title="Professional timeline."
        description="Hands-on experience delivering web, mobile, and API features with cross-functional teams."
      />
      <div className="timeline">
        {workExperience.map((job) => (
          <section className="timeline-entry" key={job.company}>
            <div className="timeline-marker">
              <span />
            </div>
            <div className="timeline-card">
              <div className="timeline-top">
                <div>
                  <p className="syntax-keyword">class {job.company.replace(/\W/g, "")}</p>
                  <h2>{job.role}</h2>
                  <p>{job.company}</p>
                </div>
                <span className="timeline-date">{job.date}</span>
              </div>
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>
                    <VscCheck /> <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

function EducationFile() {
  return (
    <article className="document">
      <FileHeading
        comment="<!-- education.md -->"
        title="Education"
        description="A computer science foundation developed across postgraduate and undergraduate study."
      />
      <div className="education-list">
        <EducationCard
          level="MSc"
          course="Computer Science"
          school="University of East London"
          date="May 2025 — May 2026"
          place="London, United Kingdom"
        />
        <EducationCard
          level="BSc"
          course="Computer Science"
          school="Tribhuvan University"
          date="Jan 2019 — Jan 2025"
          place="Butwal, Nepal"
        />
      </div>
      <blockquote className="markdown-quote">
        Learning is a permanent branch: always open, always improving.
      </blockquote>
    </article>
  );
}

function ProjectsFile() {
  return (
    <article className="document projects-document">
      <FileHeading
        comment="// projects.tsx"
        title="Selected builds."
        description="Products and experiments spanning full-stack systems, developer tooling, APIs, and frontend experiences."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className="project-card-head">
              <span className="project-index">0{index + 1}</span>
              <span className="project-type">{project.type}</span>
              <div className="project-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <FaGithub />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live website`}
                  >
                    <FaExternalLinkAlt />
                  </a>
                )}
              </div>
            </div>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="project-stack">
              {project.stack.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </article>
  );
}

function EnvironmentFile() {
  const variables = [
    { key: "PORTFOLIO_OWNER", value: "GANESH_GNAWALI", tone: "blue" },
    { key: "CURRENT_LOCATION", value: "LONDON_UK", tone: "purple" },
    { key: "ROLE", value: "SOFTWARE_ENGINEER", tone: "yellow" },
    { key: "AVAILABILITY", value: "OPEN_TO_OPPORTUNITIES", tone: "green" },
    { key: "WORK_MODE", value: "REMOTE_HYBRID_ONSITE", tone: "blue" },
    { key: "PRIMARY_STACK", value: "REACT_TYPESCRIPT_NODE", tone: "purple" },
  ];

  return (
    <article className="document env-document">
      <FileHeading
        comment="# .env — public portfolio configuration"
        title="My environment."
        description="The variables that shape how I work, what I build, and what I am looking for next."
      />

      <div className="env-security-banner">
        <span className="env-security-icon">
          <VscLock />
        </span>
        <span>
          <strong>Safe preview</strong>
          Real secrets never reach the browser.
        </span>
        <span className="env-security-status">ENCRYPTED</span>
      </div>

      <div className="env-terminal">
        <div className="env-terminal-bar">
          <div className="env-terminal-dots" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <span>portfolio/.env</span>
          <span className="env-terminal-mode">UTF-8</span>
        </div>
        <div className="env-lines">
          <p className="env-comment"># Runtime identity</p>
          {variables.slice(0, 3).map((variable) => (
            <p className="env-line" key={variable.key}>
              <span className="env-key">{variable.key}</span>
              <span className="env-equals">=</span>
              <span className={`env-value env-value-${variable.tone}`}>{variable.value}</span>
            </p>
          ))}
          <p className="env-comment env-comment-spaced"># Opportunity settings</p>
          {variables.slice(3).map((variable) => (
            <p className="env-line" key={variable.key}>
              <span className="env-key">{variable.key}</span>
              <span className="env-equals">=</span>
              <span className={`env-value env-value-${variable.tone}`}>{variable.value}</span>
            </p>
          ))}
          <p className="env-comment env-comment-spaced"># Protected credentials</p>
          <p className="env-line env-secret">
            <span className="env-key">API_SECRET</span>
            <span className="env-equals">=</span>
            <span className="env-secret-value">••••••••••••••••</span>
            <span className="env-secret-badge"><VscLock /> hidden</span>
          </p>
        </div>
        <div className="env-terminal-footer">
          <span><span className="env-prompt">❯</span> source .env</span>
          <span className="env-loaded"><VscCheck /> Environment loaded successfully</span>
        </div>
      </div>
    </article>
  );
}

function ContactFile() {
  return (
    <article className="document">
      <FileHeading
        comment="// contact.ts"
        title="Let's build something."
        description="I'm open to junior and graduate software engineering opportunities across the UK."
      />
      <div className="contact-layout">
        <div className="contact-code">
          <p>
            <span className="syntax-keyword">async function</span>{" "}
            <span className="syntax-function">startConversation</span>() {"{"}
          </p>
          <p className="code-indent">
            <span className="syntax-keyword">return</span>{" "}
            <span className="syntax-function">sendMessage</span>(
            <span className="syntax-string">"Hello Ganesh!"</span>);
          </p>
          <p>{"}"}</p>
          <a className="run-contact" href="mailto:ganeshsnawali@gmail.com">
            <span>▶</span> Run startConversation()
          </a>
        </div>
        <div className="contact-links">
          <a href="mailto:ganeshsnawali@gmail.com">
            <MdEmail />
            <span>
              <small>Email</small>
              ganeshsnawali@gmail.com
            </span>
          </a>
          <a
            href="https://www.linkedin.com/in/ganesh-gnawali-5638181a0/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
            <span>
              <small>LinkedIn</small>
              Connect professionally
            </span>
          </a>
          <a
            href="https://github.com/Ganes769"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
            <span>
              <small>GitHub</small>
              Explore my repositories
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

function FileHeading({
  comment,
  title,
  description,
}: {
  comment: string;
  title: string;
  description: string;
}) {
  return (
    <header className="file-heading">
      <p className="code-comment">{comment}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

function InfoCard({
  label,
  title,
  text,
}: {
  label: string;
  title: string;
  text: string;
}) {
  return (
    <article className="info-card">
      <span>{label}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </article>
  );
}

function EducationCard({
  level,
  course,
  school,
  date,
  place,
}: {
  level: string;
  course: string;
  school: string;
  date: string;
  place: string;
}) {
  return (
    <article className="education-card">
      <span className="education-level">{level}</span>
      <div>
        <h2>{course}</h2>
        <p className="education-school">{school}</p>
        <p className="education-meta">
          {date} · {place}
        </p>
      </div>
    </article>
  );
}

function StatusBar({ language }: { language: string }) {
  return (
    <footer className="status-bar">
      <div className="status-left">
        <span className="remote-status">
          <VscRemote />
        </span>
        <span>
          <VscSourceControl /> main*
        </span>
        <span>
          <VscError /> 0
        </span>
        <span>
          <VscWarning /> 0
        </span>
      </div>
      <div className="status-right">
        <span>Ln 1, Col 1</span>
        <span>Spaces: 2</span>
        <span>UTF-8</span>
        <span>{language}</span>
        <span>
          <VscCheck /> Prettier
        </span>
        <VscBell />
      </div>
    </footer>
  );
}
