import { useEffect, useRef, useState } from "react";
import { VscCheck, VscClose, VscCode, VscRocket, VscSparkle } from "react-icons/vsc";

const ROLES = [
  "Software Engineer",
  "Full-Stack Builder",
  "AI Tooling Developer",
  "Product-Minded Engineer",
];

export function BootSplash({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [label, setLabel] = useState("Initializing workspace…");

  useEffect(() => {
    const steps = [
      { at: 18, label: "Loading extensions…" },
      { at: 42, label: "Indexing portfolio files…" },
      { at: 68, label: "Connecting to remote · London…" },
      { at: 88, label: "Warming TypeScript server…" },
      { at: 100, label: "Ready" },
    ];

    const timer = window.setInterval(() => {
      setProgress((value) => {
        const next = Math.min(100, value + 4 + Math.floor(Math.random() * 7));
        const step = [...steps].reverse().find((item) => next >= item.at);
        if (step) setLabel(step.label);
        if (next >= 100) {
          window.clearInterval(timer);
          window.setTimeout(onDone, 320);
        }
        return next;
      });
    }, 55);

    return () => window.clearInterval(timer);
  }, [onDone]);

  return (
    <div className="boot-splash" role="status" aria-live="polite">
      <div className="boot-splash-inner">
        <VscCode className="boot-logo" />
        <h1>ganesh-portfolio</h1>
        <p>{label}</p>
        <div className="boot-track">
          <span style={{ width: `${progress}%` }} />
        </div>
        <small>{progress}%</small>
      </div>
    </div>
  );
}

export function TypewriterRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[roleIndex];
    const delay = deleting ? 36 : 72;
    const pause = text === full && !deleting ? 1600 : text === "" && deleting ? 280 : delay;

    const timer = window.setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((index) => (index + 1) % ROLES.length);
        return;
      }
      setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, pause);

    return () => window.clearTimeout(timer);
  }, [deleting, roleIndex, text]);

  return (
    <p className="readme-role">
      <span className="syntax-keyword">const</span>{" "}
      <span className="syntax-variable">role</span>{" "}
      <span className="syntax-operator">=</span>{" "}
      <span className="syntax-string">
        "{text}
        <span className="type-caret" aria-hidden>
          |
        </span>
        "
      </span>
      ;
    </p>
  );
}

export function EditorSpotlight({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const onMove = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    };

    node.addEventListener("mousemove", onMove);
    return () => node.removeEventListener("mousemove", onMove);
  }, [containerRef]);

  return <div className="editor-spotlight" aria-hidden />;
}

export function LiveClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  return <span title="London time">{time} GMT</span>;
}

type Notice = {
  id: string;
  title: string;
  body: string;
  time: string;
  unread?: boolean;
};

const DEFAULT_NOTICES: Notice[] = [
  {
    id: "1",
    title: "Open to work",
    body: "Junior / graduate software engineering roles in the UK.",
    time: "now",
    unread: true,
  },
  {
    id: "2",
    title: "New build shipped",
    body: "MCP Issue Tracker is live with agent + human auth.",
    time: "2h",
    unread: true,
  },
  {
    id: "3",
    title: "Tip",
    body: "Press ⌘P to open the command palette.",
    time: "1d",
  },
];

export function NotificationCenter({
  open,
  onClose,
  onAction,
}: {
  open: boolean;
  onClose: () => void;
  onAction: (id: string) => void;
}) {
  if (!open) return null;

  return (
    <div className="notice-panel" role="dialog" aria-label="Notifications">
      <div className="notice-head">
        <strong>Notifications</strong>
        <button type="button" onClick={onClose} aria-label="Close notifications">
          <VscClose />
        </button>
      </div>
      <div className="notice-list">
        {DEFAULT_NOTICES.map((notice) => (
          <button
            key={notice.id}
            type="button"
            className={notice.unread ? "notice-unread" : ""}
            onClick={() => onAction(notice.id)}
          >
            <span className="notice-icon">
              {notice.id === "2" ? <VscRocket /> : notice.id === "3" ? <VscSparkle /> : <VscCheck />}
            </span>
            <span>
              <strong>{notice.title}</strong>
              <small>{notice.body}</small>
            </span>
            <em>{notice.time}</em>
          </button>
        ))}
      </div>
    </div>
  );
}

export function useVisitedAchievements(
  activeFile: string,
  onUnlock: (label: string) => void,
) {
  const visited = useRef(new Set<string>());
  const unlocked = useRef(false);

  useEffect(() => {
    visited.current.add(activeFile);
    if (!unlocked.current && visited.current.size >= 5) {
      unlocked.current = true;
      onUnlock("Achievement unlocked · Portfolio explorer");
    }
  }, [activeFile, onUnlock]);
}

export function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (event: React.MouseEvent<HTMLElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 10;
    const rotateX = (0.5 - y) * 8;
    node.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    node.style.setProperty("--tilt-x", `${x * 100}%`);
    node.style.setProperty("--tilt-y", `${y * 100}%`);
  };

  const onLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.transform = "";
  };

  return (
    <article
      ref={ref}
      className={`tilt-card ${className ?? ""}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </article>
  );
}

export function PresencePill() {
  return (
    <div className="presence-pill" aria-live="polite">
      <span className="presence-wave" />
      <span>Ganesh is coding · London</span>
    </div>
  );
}
