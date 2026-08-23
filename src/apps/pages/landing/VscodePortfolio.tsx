import { useEffect, useMemo, useRef, useState } from "react";
import Profile from "@assets/profile.jpg";
import {
  VscAccount,
  VscBell,
  VscBellDot,
  VscCheck,
  VscChevronDown,
  VscChevronRight,
  VscClose,
  VscCode,
  VscCopy,
  VscDebugAlt,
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
  VscTerminal,
  VscWarning,
} from "react-icons/vsc";
import { FaExternalLinkAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { trackCVDownload } from "../../../utils/analytics";
import {
  BootSplash,
  EditorSpotlight,
  LiveClock,
  NotificationCenter,
  PresencePill,
  TiltCard,
  TypewriterRole,
  useVisitedAchievements,
} from "./vscode-effects";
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

type SidebarView = "explorer" | "search" | "scm" | "extensions";
type BottomTab = "terminal" | "problems" | "output";

type PortfolioFile = {
  id: FileId;
  name: string;
  icon: React.ReactNode;
  language: string;
  breadcrumb: string;
  keywords: string[];
};

const files: PortfolioFile[] = [
  {
    id: "readme",
    name: "README.md",
    icon: <VscMarkdown />,
    language: "Markdown",
    breadcrumb: "portfolio",
    keywords: ["home", "intro", "ganesh", "cv"],
  },
  {
    id: "about",
    name: "about.ts",
    icon: <span className="file-type file-type-ts">TS</span>,
    language: "TypeScript",
    breadcrumb: "src",
    keywords: ["profile", "developer", "bio"],
  },
  {
    id: "skills",
    name: "skills.json",
    icon: <VscJson />,
    language: "JSON",
    breadcrumb: "src/data",
    keywords: ["stack", "react", "typescript", "tools"],
  },
  {
    id: "experience",
    name: "experience.ts",
    icon: <span className="file-type file-type-ts">TS</span>,
    language: "TypeScript",
    breadcrumb: "src/data",
    keywords: ["work", "jobs", "career"],
  },
  {
    id: "education",
    name: "education.md",
    icon: <VscMarkdown />,
    language: "Markdown",
    breadcrumb: "docs",
    keywords: ["degree", "msc", "university"],
  },
  {
    id: "projects",
    name: "projects.tsx",
    icon: <span className="file-type file-type-react">⚛</span>,
    language: "TypeScript React",
    breadcrumb: "src/components",
    keywords: ["builds", "portfolio", "apps"],
  },
  {
    id: "environment",
    name: ".env",
    icon: <VscKey />,
    language: "Environment Variables",
    breadcrumb: "",
    keywords: ["config", "availability", "secrets"],
  },
  {
    id: "contact",
    name: "contact.ts",
    icon: <span className="file-type file-type-ts">TS</span>,
    language: "TypeScript",
    breadcrumb: "src",
    keywords: ["email", "linkedin", "hire", "reach"],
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
    values: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 82 },
      { name: "TypeScript", level: 88 },
      { name: "JavaScript", level: 92 },
      { name: "HTML / CSS", level: 90 },
      { name: "Tailwind", level: 85 },
    ],
  },
  {
    key: "backend",
    values: [
      { name: "Node.js", level: 80 },
      { name: "FastAPI", level: 72 },
      { name: "REST APIs", level: 86 },
      { name: "GraphQL", level: 65 },
      { name: "Python", level: 74 },
      { name: "PostgreSQL", level: 78 },
    ],
  },
  {
    key: "ai_and_agents",
    values: [
      { name: "MCP", level: 80 },
      { name: "RAG", level: 76 },
      { name: "Qdrant", level: 70 },
      { name: "Ollama", level: 68 },
      { name: "LLM workflows", level: 74 },
      { name: "Agent tooling", level: 72 },
    ],
  },
  {
    key: "cloud_and_tools",
    values: [
      { name: "AWS", level: 62 },
      { name: "Cloudflare Workers", level: 75 },
      { name: "Docker", level: 70 },
      { name: "Git", level: 90 },
      { name: "Vite", level: 84 },
      { name: "Jira", level: 78 },
    ],
  },
];

const extensions = [
  { name: "One Dark Pro", publisher: "zhuangtongfa", installs: "8.2M", active: true },
  { name: "Prettier", publisher: "esbenp", installs: "37M", active: true },
  { name: "ESLint", publisher: "dbaeumer", installs: "34M", active: true },
  { name: "GitLens", publisher: "eamodio", installs: "24M", active: false },
  { name: "Tailwind CSS IntelliSense", publisher: "bradlc", installs: "12M", active: true },
];

const gitChanges = [
  { path: "src/components/projects.tsx", status: "M" as const, fileId: "projects" as FileId },
  { path: ".env", status: "A" as const, fileId: "environment" as FileId },
  {
    path: "src/apps/pages/landing/vscode-portfolio.css",
    status: "M" as const,
    fileId: "readme" as FileId,
  },
];

const problemItems = [
  {
    severity: "info" as const,
    file: "contact.ts",
    message: "Opportunity detected: junior / graduate software engineer roles",
  },
  {
    severity: "warning" as const,
    file: "readme.md",
    message: "CV download is available — recruiters often miss the button",
  },
];

const isMac =
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

export default function VscodePortfolio() {
  const initialFile = useMemo(() => {
    const id = window.location.hash.slice(1) as FileId;
    return files.some((file) => file.id === id) ? id : "readme";
  }, []);

  const [activeFile, setActiveFile] = useState<FileId>(initialFile);
  const [openTabs, setOpenTabs] = useState<FileId[]>(() =>
    Array.from(new Set<FileId>(["readme", "projects", initialFile])),
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarView, setSidebarView] = useState<SidebarView>("explorer");
  const [portfolioOpen, setPortfolioOpen] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [bottomOpen, setBottomOpen] = useState(false);
  const [bottomTab, setBottomTab] = useState<BottomTab>("terminal");
  const [toast, setToast] = useState<string | null>(null);
  const [cursorLine, setCursorLine] = useState(1);
  const [booting, setBooting] = useState(
    () => !sessionStorage.getItem("portfolio-booted"),
  );
  const [noticesOpen, setNoticesOpen] = useState(false);
  const [unreadNotices, setUnreadNotices] = useState(2);
  const editorRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number | null>(null);
  const activeFileRef = useRef(activeFile);
  const commandOpenRef = useRef(commandOpen);
  const bottomOpenRef = useRef(bottomOpen);
  const noticesOpenRef = useRef(noticesOpen);

  activeFileRef.current = activeFile;
  commandOpenRef.current = commandOpen;
  bottomOpenRef.current = bottomOpen;
  noticesOpenRef.current = noticesOpen;

  const active = files.find((file) => file.id === activeFile) ?? files[0];

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  };

  const finishBoot = () => {
    sessionStorage.setItem("portfolio-booted", "1");
    setBooting(false);
  };

  useVisitedAchievements(activeFile, showToast);

  const openFile = (id: FileId) => {
    setActiveFile(id);
    setOpenTabs((tabs) => (tabs.includes(id) ? tabs : [...tabs, id]));
    window.history.replaceState(null, "", `#${id}`);
    if (window.innerWidth < 760) setSidebarOpen(false);
    setCommandOpen(false);
    setCursorLine(1 + (files.findIndex((file) => file.id === id) % 12));
    editorRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeTab = (id: FileId) => {
    setOpenTabs((tabs) => {
      const next = tabs.filter((tab) => tab !== id);
      if (id === activeFile) {
        const fallback = next[next.length - 1] ?? "readme";
        setActiveFile(fallback);
        window.history.replaceState(null, "", `#${fallback}`);
      }
      return next.length ? next : ["readme"];
    });
  };

  const handleDownloadCV = () => {
    trackCVDownload("vscode_readme");
    const link = document.createElement("a");
    link.href = "/ganesh-gnawali.pdf";
    link.download = "Ganesh-Gnawali-CV.pdf";
    link.click();
    showToast("CV download started");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ganeshsnawali@gmail.com");
      showToast("Email copied to clipboard");
    } catch {
      showToast("Could not copy email");
    }
  };

  const setActivity = (view: SidebarView) => {
    if (sidebarView === view && sidebarOpen) {
      setSidebarOpen(false);
      return;
    }
    setSidebarView(view);
    setSidebarOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const meta = event.metaKey || event.ctrlKey;
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (meta && (event.key.toLowerCase() === "p" || event.key.toLowerCase() === "k")) {
        event.preventDefault();
        setCommandOpen((open) => !open);
        return;
      }

      if (meta && event.key.toLowerCase() === "j") {
        event.preventDefault();
        setBottomOpen((open) => !open);
        setBottomTab("terminal");
        return;
      }

      if (meta && event.key.toLowerCase() === "b") {
        event.preventDefault();
        setSidebarOpen((open) => !open);
        return;
      }

      if (event.key === "Escape") {
        if (commandOpenRef.current) setCommandOpen(false);
        else if (noticesOpenRef.current) setNoticesOpen(false);
        else if (bottomOpenRef.current) setBottomOpen(false);
        return;
      }

      if (typing || commandOpenRef.current) return;

      const index = files.findIndex((file) => file.id === activeFileRef.current);
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        openFile(files[(index + 1) % files.length].id);
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        openFile(files[(index - 1 + files.length) % files.length].id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // openFile closes over stable setters; intentional mount-only listener
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  return (
    <div className="vscode-window">
      {booting && <BootSplash onDone={finishBoot} />}
      <PresencePill />
      <TitleBar
        fileName={active.name}
        onOpenCommand={() => setCommandOpen(true)}
        onToggleTerminal={() => {
          setBottomOpen((open) => !open);
          setBottomTab("terminal");
        }}
      />

      <div className={`workbench ${sidebarOpen ? "" : "workbench-sidebar-collapsed"}`}>
        <ActivityBar
          sidebarOpen={sidebarOpen}
          sidebarView={sidebarView}
          onSelect={setActivity}
        />

        {sidebarOpen && (
          <SidebarPanel
            view={sidebarView}
            activeFile={activeFile}
            portfolioOpen={portfolioOpen}
            onTogglePortfolio={() => setPortfolioOpen((open) => !open)}
            onOpenFile={openFile}
            onClose={() => setSidebarOpen(false)}
            onOpenContact={() => openFile("contact")}
            onDownloadCV={handleDownloadCV}
          />
        )}

        <div className={`editor-stack ${bottomOpen ? "editor-stack-split" : ""}`}>
          <main className="editor" aria-live="polite">
            <EditorTabs
              openTabs={openTabs}
              activeFile={activeFile}
              onOpenFile={openFile}
              onCloseTab={closeTab}
            />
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
              <button
                className="breadcrumbs-action"
                onClick={() => {
                  setBottomOpen(true);
                  setBottomTab("terminal");
                }}
                aria-label="Toggle terminal"
                title="Toggle terminal"
              >
                <VscTerminal />
              </button>
              <VscSplitHorizontal className="breadcrumbs-split" />
            </div>

            <div className="editor-scroll" ref={editorRef} key={activeFile}>
              <EditorSpotlight containerRef={editorRef} />
              <LineNumbers highlight={cursorLine} />
              <div className="editor-content">
                {activeFile === "readme" && (
                  <ReadmeFile
                    onDownloadCV={handleDownloadCV}
                    onOpenFile={openFile}
                    onOpenCommand={() => setCommandOpen(true)}
                    onToggleTerminal={() => {
                      setBottomOpen(true);
                      setBottomTab("terminal");
                    }}
                  />
                )}
                {activeFile === "about" && <AboutFile />}
                {activeFile === "skills" && <SkillsFile />}
                {activeFile === "experience" && <ExperienceFile />}
                {activeFile === "education" && <EducationFile />}
                {activeFile === "projects" && <ProjectsFile />}
                {activeFile === "environment" && <EnvironmentFile />}
                {activeFile === "contact" && (
                  <ContactFile onCopyEmail={copyEmail} />
                )}
              </div>
              <MiniMap activeFile={activeFile} />
            </div>
          </main>

          {bottomOpen && (
            <BottomPanel
              tab={bottomTab}
              onTabChange={setBottomTab}
              onClose={() => setBottomOpen(false)}
              onOpenFile={openFile}
              onDownloadCV={handleDownloadCV}
              onCopyEmail={copyEmail}
            />
          )}
        </div>

        {sidebarOpen && (
          <button
            className="mobile-scrim"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </div>

      <StatusBar
        language={active.language}
        line={cursorLine}
        bottomOpen={bottomOpen}
        unreadNotices={unreadNotices}
        onToggleProblems={() => {
          setBottomOpen(true);
          setBottomTab("problems");
        }}
        onToggleTerminal={() => {
          setBottomOpen((open) => !open);
          setBottomTab("terminal");
        }}
        onToggleNotices={() => {
          setNoticesOpen((open) => !open);
          setUnreadNotices(0);
        }}
      />

      <NotificationCenter
        open={noticesOpen}
        onClose={() => setNoticesOpen(false)}
        onAction={(id) => {
          setNoticesOpen(false);
          if (id === "1") openFile("contact");
          else if (id === "2") openFile("projects");
          else setCommandOpen(true);
        }}
      />

      {commandOpen && (
        <CommandPalette
          onClose={() => setCommandOpen(false)}
          onOpenFile={openFile}
          onDownloadCV={handleDownloadCV}
          onCopyEmail={copyEmail}
          onToggleTerminal={() => {
            setBottomOpen(true);
            setBottomTab("terminal");
            setCommandOpen(false);
          }}
        />
      )}

      {toast && (
        <div className={`vscode-toast ${toast.includes("Achievement") ? "vscode-toast-achievement" : ""}`} role="status">
          <VscCheck /> {toast}
        </div>
      )}
    </div>
  );
}

function TitleBar({
  fileName,
  onOpenCommand,
  onToggleTerminal,
}: {
  fileName: string;
  onOpenCommand: () => void;
  onToggleTerminal: () => void;
}) {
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
        <button type="button" onClick={onToggleTerminal}>
          Terminal
        </button>
        <span>Help</span>
      </div>
      <button className="command-center" onClick={onOpenCommand} type="button">
        <VscSearch />
        <span>ganesh-portfolio — {fileName}</span>
        <kbd>{isMac ? "⌘P" : "Ctrl+P"}</kbd>
      </button>
      <div className="layout-controls" aria-hidden>
        <span>◫</span>
        <span>▣</span>
        <span>◧</span>
      </div>
    </header>
  );
}

function ActivityBar({
  sidebarOpen,
  sidebarView,
  onSelect,
}: {
  sidebarOpen: boolean;
  sidebarView: SidebarView;
  onSelect: (view: SidebarView) => void;
}) {
  const items: { id: SidebarView; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: "explorer", label: "Explorer", icon: <VscFiles /> },
    { id: "search", label: "Search", icon: <VscSearch /> },
    { id: "scm", label: "Source Control", icon: <VscSourceControl />, badge: "3" },
    { id: "extensions", label: "Extensions", icon: <VscExtensions /> },
  ];

  return (
    <aside className="activity-bar" aria-label="Activity bar">
      <div>
        {items.map((item) => (
          <button
            key={item.id}
            className={`activity-item ${
              sidebarOpen && sidebarView === item.id ? "activity-item-active" : ""
            } ${item.badge ? "activity-with-badge" : ""}`}
            onClick={() => onSelect(item.id)}
            aria-label={item.label}
            title={item.label}
          >
            {item.icon}
            {item.badge && <span className="activity-badge">{item.badge}</span>}
          </button>
        ))}
        <button className="activity-item" aria-label="Run and Debug" title="Run and Debug">
          <VscDebugAlt />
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

function SidebarPanel({
  view,
  activeFile,
  portfolioOpen,
  onTogglePortfolio,
  onOpenFile,
  onClose,
  onOpenContact,
  onDownloadCV,
}: {
  view: SidebarView;
  activeFile: FileId;
  portfolioOpen: boolean;
  onTogglePortfolio: () => void;
  onOpenFile: (id: FileId) => void;
  onClose: () => void;
  onOpenContact: () => void;
  onDownloadCV: () => void;
}) {
  return (
    <aside className="explorer explorer-open">
      <div className="explorer-title">
        <span>
          {view === "explorer" && "EXPLORER"}
          {view === "search" && "SEARCH"}
          {view === "scm" && "SOURCE CONTROL"}
          {view === "extensions" && "EXTENSIONS"}
        </span>
        <button aria-label="More sidebar actions">•••</button>
        <button className="explorer-mobile-close" onClick={onClose} aria-label="Close sidebar">
          <VscClose />
        </button>
      </div>

      {view === "explorer" && (
        <ExplorerTree
          activeFile={activeFile}
          portfolioOpen={portfolioOpen}
          onTogglePortfolio={onTogglePortfolio}
          onOpenFile={onOpenFile}
        />
      )}
      {view === "search" && <SearchPanel onOpenFile={onOpenFile} />}
      {view === "scm" && <SourceControlPanel onOpenFile={onOpenFile} />}
      {view === "extensions" && (
        <ExtensionsPanel onOpenContact={onOpenContact} onDownloadCV={onDownloadCV} />
      )}
    </aside>
  );
}

function ExplorerTree({
  activeFile,
  portfolioOpen,
  onTogglePortfolio,
  onOpenFile,
}: {
  activeFile: FileId;
  portfolioOpen: boolean;
  onTogglePortfolio: () => void;
  onOpenFile: (id: FileId) => void;
}) {
  return (
    <>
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
          {files
            .filter((file) => file.id !== "environment")
            .map((file) => (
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
    </>
  );
}

function SearchPanel({ onOpenFile }: { onOpenFile: (id: FileId) => void }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return files;
    return files.filter(
      (file) =>
        file.name.toLowerCase().includes(q) ||
        file.keywords.some((keyword) => keyword.includes(q)) ||
        file.language.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="side-panel">
      <label className="side-search">
        <VscSearch />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search files, skills, contact…"
          autoFocus
        />
      </label>
      <p className="side-meta">{results.length} results in workspace</p>
      <div className="side-list">
        {results.map((file) => (
          <button key={file.id} className="side-result" onClick={() => onOpenFile(file.id)}>
            <span className="file-icon">{file.icon}</span>
            <span>
              <strong>{file.name}</strong>
              <small>{file.breadcrumb || "root"} · {file.keywords.slice(0, 2).join(", ")}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SourceControlPanel({ onOpenFile }: { onOpenFile: (id: FileId) => void }) {
  return (
    <div className="side-panel">
      <div className="scm-commit">
        <input defaultValue="feat: polish vscode portfolio experience" />
        <button type="button">Commit</button>
      </div>
      <p className="side-meta">Changes · {gitChanges.length}</p>
      <div className="side-list">
        {gitChanges.map((change) => (
            <button
              key={change.path}
              className="side-result scm-change"
              onClick={() => onOpenFile(change.fileId)}
            >
              <span className={`scm-status scm-status-${change.status}`}>{change.status}</span>
              <span>
                <strong>{change.path.split("/").pop()}</strong>
                <small>{change.path}</small>
              </span>
            </button>
          ))}
      </div>
    </div>
  );
}

function ExtensionsPanel({
  onOpenContact,
  onDownloadCV,
}: {
  onOpenContact: () => void;
  onDownloadCV: () => void;
}) {
  return (
    <div className="side-panel">
      <p className="side-meta">Installed · {extensions.length}</p>
      <div className="side-list">
        {extensions.map((extension) => (
          <div className="extension-card" key={extension.name}>
            <div>
              <strong>{extension.name}</strong>
              <small>
                {extension.publisher} · {extension.installs}
              </small>
            </div>
            <span className={extension.active ? "ext-on" : "ext-off"}>
              {extension.active ? "Enabled" : "Disabled"}
            </span>
          </div>
        ))}
      </div>
      <div className="extension-actions">
        <button type="button" onClick={onDownloadCV}>
          Install CV
        </button>
        <button type="button" onClick={onOpenContact}>
          Hire extension
        </button>
      </div>
    </div>
  );
}

function EditorTabs({
  openTabs,
  activeFile,
  onOpenFile,
  onCloseTab,
}: {
  openTabs: FileId[];
  activeFile: FileId;
  onOpenFile: (id: FileId) => void;
  onCloseTab: (id: FileId) => void;
}) {
  const visibleTabs = files.filter((file) => openTabs.includes(file.id));

  return (
    <div className="editor-tabs" role="tablist" aria-label="Open files">
      {visibleTabs.map((file) => (
        <div
          key={file.id}
          role="tab"
          aria-selected={activeFile === file.id}
          className={`editor-tab ${activeFile === file.id ? "editor-tab-active" : ""}`}
          onClick={() => onOpenFile(file.id)}
        >
          <span className="file-icon">{file.icon}</span>
          <span>{file.name}</span>
          <button
            className="tab-close"
            aria-label={`Close ${file.name}`}
            onClick={(event) => {
              event.stopPropagation();
              onCloseTab(file.id);
            }}
          >
            {file.id === "projects" ? <span className="tab-dot">●</span> : <VscClose />}
          </button>
        </div>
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
    { id: "environment", label: ".env" },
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

function LineNumbers({ highlight }: { highlight: number }) {
  return (
    <div className="line-numbers" aria-hidden>
      {Array.from({ length: 80 }, (_, index) => (
        <span key={index} className={index + 1 === highlight ? "line-active" : ""}>
          {index + 1}
        </span>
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

function CommandPalette({
  onClose,
  onOpenFile,
  onDownloadCV,
  onCopyEmail,
  onToggleTerminal,
}: {
  onClose: () => void;
  onOpenFile: (id: FileId) => void;
  onDownloadCV: () => void;
  onCopyEmail: () => void;
  onToggleTerminal: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo(() => {
    const fileCommands = files.map((file) => ({
      id: `file-${file.id}`,
      label: file.name,
      detail: `Open ${file.breadcrumb ? `${file.breadcrumb}/` : ""}${file.name}`,
      run: () => onOpenFile(file.id),
      icon: file.icon,
    }));

    const actions = [
      {
        id: "download-cv",
        label: "Download CV",
        detail: "Save Ganesh-Gnawali-CV.pdf",
        run: onDownloadCV,
        icon: <VscCheck />,
      },
      {
        id: "copy-email",
        label: "Copy email address",
        detail: "ganeshsnawali@gmail.com",
        run: onCopyEmail,
        icon: <VscCopy />,
      },
      {
        id: "terminal",
        label: "Toggle Terminal",
        detail: isMac ? "⌘J" : "Ctrl+J",
        run: onToggleTerminal,
        icon: <VscTerminal />,
      },
    ];

    const all = [...fileCommands, ...actions];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.detail.toLowerCase().includes(q),
    );
  }, [onCopyEmail, onDownloadCV, onOpenFile, onToggleTerminal, query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  const runSelected = () => {
    const command = commands[selected];
    if (!command) return;
    command.run();
    onClose();
  };

  return (
    <div className="command-overlay" onClick={onClose}>
      <div
        className="command-palette"
        role="dialog"
        aria-label="Command palette"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setSelected((value) => Math.min(value + 1, commands.length - 1));
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            setSelected((value) => Math.max(value - 1, 0));
          }
          if (event.key === "Enter") {
            event.preventDefault();
            runSelected();
          }
        }}
      >
        <div className="command-input">
          <VscSearch />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Type a command or search files…"
            aria-label="Command search"
          />
          <kbd>esc</kbd>
        </div>
        <div className="command-results">
          {commands.length === 0 && <p className="command-empty">No matching commands</p>}
          {commands.map((command, index) => (
            <button
              key={command.id}
              className={index === selected ? "command-item-active" : ""}
              onMouseEnter={() => setSelected(index)}
              onClick={() => {
                command.run();
                onClose();
              }}
            >
              <span className="file-icon">{command.icon}</span>
              <span>
                <strong>{command.label}</strong>
                <small>{command.detail}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function BottomPanel({
  tab,
  onTabChange,
  onClose,
  onOpenFile,
  onDownloadCV,
  onCopyEmail,
}: {
  tab: BottomTab;
  onTabChange: (tab: BottomTab) => void;
  onClose: () => void;
  onOpenFile: (id: FileId) => void;
  onDownloadCV: () => void;
  onCopyEmail: () => void;
}) {
  const [history, setHistory] = useState<string[]>([
    "Welcome to ganesh-portfolio terminal.",
    "Try: help | about | skills | projects | contact | cv | clear",
  ]);
  const [input, setInput] = useState("");

  const runCommand = (raw: string) => {
    const command = raw.trim().toLowerCase();
    const next = [...history, `❯ ${raw}`];

    if (!command || command === "help") {
      next.push("Commands: about, skills, projects, contact, cv, clear, whoami");
    } else if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    } else if (command === "whoami") {
      next.push("Ganesh Gnawali — Software Engineer · London, UK");
    } else if (command === "about") {
      onOpenFile("about");
      next.push("Opened about.ts");
    } else if (command === "skills") {
      onOpenFile("skills");
      next.push("Opened skills.json");
    } else if (command === "projects") {
      onOpenFile("projects");
      next.push("Opened projects.tsx");
    } else if (command === "contact") {
      onOpenFile("contact");
      next.push("Opened contact.ts");
    } else if (command === "cv") {
      onDownloadCV();
      next.push("Downloading CV…");
    } else if (command === "email") {
      onCopyEmail();
      next.push("Email copied");
    } else {
      next.push(`command not found: ${command}`);
    }

    setHistory(next);
    setInput("");
  };

  return (
    <section className="bottom-panel" aria-label="Panel">
      <div className="bottom-tabs">
        {(["problems", "output", "terminal"] as BottomTab[]).map((item) => (
          <button
            key={item}
            className={tab === item ? "bottom-tab-active" : ""}
            onClick={() => onTabChange(item)}
          >
            {item.toUpperCase()}
            {item === "problems" && <span className="bottom-count">2</span>}
          </button>
        ))}
        <button className="bottom-close" onClick={onClose} aria-label="Close panel">
          <VscClose />
        </button>
      </div>

      {tab === "terminal" && (
        <div className="terminal-body">
          <div className="terminal-log">
            {history.map((line, index) => (
              <p key={`${line}-${index}`}>{line}</p>
            ))}
          </div>
          <form
            className="terminal-input"
            onSubmit={(event) => {
              event.preventDefault();
              runCommand(input);
            }}
          >
            <span>❯</span>
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type a command…"
              aria-label="Terminal input"
              autoFocus
            />
          </form>
        </div>
      )}

      {tab === "problems" && (
        <div className="problems-body">
          {problemItems.map((problem) => (
            <button
              key={problem.message}
              className="problem-row"
              onClick={() =>
                onOpenFile(problem.file.startsWith("contact") ? "contact" : "readme")
              }
            >
              {problem.severity === "warning" ? <VscWarning /> : <VscBell />}
              <span>
                <strong>{problem.message}</strong>
                <small>{problem.file}</small>
              </span>
            </button>
          ))}
        </div>
      )}

      {tab === "output" && (
        <div className="output-body">
          <p>[portfolio] Vite ready in 312ms</p>
          <p>[portfolio] Watching for file changes…</p>
          <p>[analytics] page_view tracked</p>
          <p>[prettier] formatted 8 files</p>
        </div>
      )}
    </section>
  );
}

function ReadmeFile({
  onDownloadCV,
  onOpenFile,
  onOpenCommand,
  onToggleTerminal,
}: {
  onDownloadCV: () => void;
  onOpenFile: (id: FileId) => void;
  onOpenCommand: () => void;
  onToggleTerminal: () => void;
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
          <TypewriterRole />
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
          <div className="shortcut-row">
            <button type="button" onClick={onOpenCommand}>
              <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
              <kbd>P</kbd>
              <span>Command palette</span>
            </button>
            <button type="button" onClick={onToggleTerminal}>
              <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
              <kbd>J</kbd>
              <span>Terminal</span>
            </button>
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
  const [mode, setMode] = useState<"json" | "bars">("bars");

  return (
    <article className="document">
      <FileHeading
        comment="// skills.json"
        title="Tools I ship with."
        description="A practical toolkit covering product interfaces, backend services, cloud infrastructure, and AI workflows."
      />
      <div className="skills-toolbar">
        <button
          type="button"
          className={mode === "bars" ? "skills-mode-active" : ""}
          onClick={() => setMode("bars")}
        >
          Proficiency
        </button>
        <button
          type="button"
          className={mode === "json" ? "skills-mode-active" : ""}
          onClick={() => setMode("json")}
        >
          JSON view
        </button>
      </div>

      {mode === "bars" ? (
        <div className="skills-bars">
          {skillGroups.map((group) => (
            <section key={group.key} className="skill-bar-group">
              <h2>
                <span className="syntax-string">"{group.key}"</span>
              </h2>
              {group.values.map((skill) => (
                <div className="skill-bar-row" key={skill.name}>
                  <div className="skill-bar-label">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <span style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </section>
          ))}
        </div>
      ) : (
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
                  <span key={skill.name}>"{skill.name}"</span>
                ))}
              </div>
              <div className="skill-close">]{index < skillGroups.length - 1 ? "," : ""}</div>
            </div>
          ))}
          <div className="json-brace">{"}"}</div>
        </div>
      )}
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
          <TiltCard className="project-card" key={project.title}>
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
          </TiltCard>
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
            <span className="env-secret-badge">
              <VscLock /> hidden
            </span>
          </p>
        </div>
        <div className="env-terminal-footer">
          <span>
            <span className="env-prompt">❯</span> source .env
          </span>
          <span className="env-loaded">
            <VscCheck /> Environment loaded successfully
          </span>
        </div>
      </div>
    </article>
  );
}

function ContactFile({ onCopyEmail }: { onCopyEmail: () => void }) {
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
          <div className="contact-actions">
            <a className="run-contact" href="mailto:ganeshsnawali@gmail.com">
              <span>▶</span> Run startConversation()
            </a>
            <button type="button" className="copy-email" onClick={onCopyEmail}>
              <VscCopy /> Copy email
            </button>
          </div>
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

function StatusBar({
  language,
  line,
  bottomOpen,
  unreadNotices,
  onToggleProblems,
  onToggleTerminal,
  onToggleNotices,
}: {
  language: string;
  line: number;
  bottomOpen: boolean;
  unreadNotices: number;
  onToggleProblems: () => void;
  onToggleTerminal: () => void;
  onToggleNotices: () => void;
}) {
  return (
    <footer className="status-bar">
      <div className="status-left">
        <span className="remote-status">
          <VscRemote />
        </span>
        <span>
          <VscSourceControl /> main*
        </span>
        <button type="button" onClick={onToggleProblems}>
          <VscError /> 0
        </button>
        <button type="button" onClick={onToggleProblems}>
          <VscWarning /> 2
        </button>
      </div>
      <div className="status-right">
        <LiveClock />
        <span>
          Ln {line}, Col 1
        </span>
        <span>Spaces: 2</span>
        <span>UTF-8</span>
        <span>{language}</span>
        <span>
          <VscCheck /> Prettier
        </span>
        <button
          type="button"
          className={bottomOpen ? "status-active" : ""}
          onClick={onToggleTerminal}
          aria-label="Toggle terminal"
        >
          <VscTerminal />
        </button>
        <button
          type="button"
          className="status-bell"
          onClick={onToggleNotices}
          aria-label="Notifications"
        >
          {unreadNotices > 0 ? <VscBellDot /> : <VscBell />}
          {unreadNotices > 0 && <span className="status-bell-count">{unreadNotices}</span>}
        </button>
      </div>
    </footer>
  );
}
