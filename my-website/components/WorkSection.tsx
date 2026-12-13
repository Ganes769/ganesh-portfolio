import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
            <h2 className="section-title">
              <RevealOnView>Selected projects</RevealOnView>
            </h2>
          </div>
          <Link
            href="/projects"
            className="portfolio-link icon-link shrink-0"
          >
            See all <ArrowRight className="icon" />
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
