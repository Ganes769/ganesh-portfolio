import { useState } from "react";
import { SECTION_IDS } from "@pages/landing/SinglePage";

const navItems = [
  { label: "Skills", href: `#${SECTION_IDS.skills}` },
  { label: "Experience", href: `#${SECTION_IDS.experience}` },
  { label: "Education", href: `#${SECTION_IDS.education}` },
  { label: "Projects", href: `#${SECTION_IDS.projects}` },
  { label: "Contact", href: `#${SECTION_IDS.contact}` },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-spidey-ink/90 backdrop-blur-md border-b-2 border-spidey-red shadow-[0_4px_0_#9b0d1a]">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <a
            href={`#${SECTION_IDS.intro}`}
            className="flex items-center gap-2 text-spidey-cream hover:text-spidey-gold transition-colors duration-200"
            onClick={handleNavClick}
          >
            <SpiderEmblem />
            <span className="font-display text-xl sm:text-2xl tracking-wide">
              Ganesh Gnawali
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-md font-display tracking-wide text-spidey-cream hover:bg-spidey-red hover:text-white text-sm transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-spidey-cream hover:bg-spidey-red/80 active:scale-95 transition-all duration-200"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`absolute left-0 right-0 top-14 sm:top-16 z-50 md:hidden overflow-hidden bg-spidey-navy border-b-2 border-spidey-red shadow-lg transition-all duration-300 ease-out ${
          mobileOpen
            ? "max-h-80 opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
          {navItems.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="px-4 py-3 rounded-lg font-display tracking-wide text-spidey-cream hover:bg-spidey-red transition-all duration-200"
              style={{
                transitionDelay: mobileOpen ? `${i * 40}ms` : "0ms",
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? "translateY(0)" : "translateY(-8px)",
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function SpiderEmblem() {
  return (
    <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden>
      <circle cx="32" cy="32" r="30" fill="#e11d2e" />
      <ellipse cx="32" cy="34" rx="8" ry="11" fill="#0a0a0a" />
      <path
        d="M24 30 L10 18 M24 36 L8 36 M24 42 L12 54 M40 30 L54 18 M40 36 L56 36 M40 42 L52 54"
        stroke="#0a0a0a"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
