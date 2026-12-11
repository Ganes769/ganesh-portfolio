import Link from "next/link";
import RevealOnView from "./RevealOnView";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/data";

export default function WorkSection() {
  const featured = projects.filter(project => ["mcp-issue-tracker", "wikimasters", "devpilot", "image-processing-api"].includes(project.slug));

  return (
    <section id="work" className="home-section bg-cream">
      <div className="w-full">
        {/* Header row */}
        <div className="flex items-end justify-between gap-4 mb-12">
          <div>
            <h2
              className="text-dark font-semibold"
              style={{
                fontSize: "clamp(32px, 4.5vw, 56px)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
              }}
            >
              <RevealOnView>Selected projects.</RevealOnView>
            </h2>
          </div>
          <Link
            href="/projects"
            className="portfolio-link shrink-0 text-sm"
          >
            See all →
          </Link>
        </div>

        {/* Projects grid — 2 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[1.12vw] gap-y-[clamp(36px,2.5vw,90px)]">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
