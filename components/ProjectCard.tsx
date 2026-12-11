import Link from "next/link";
import type { Project } from "@/lib/data";
import TagList from "./TagList";
import RevealOnView from "./RevealOnView";

const covers = [
  "bg-[#342f26] text-[#fff2de]",
  "bg-[#d8e3df] text-[#1b423b]",
  "bg-[#fbd3bd] text-[#773114]",
  "bg-[#dee1ee] text-[#303556]",
];

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link href={`/projects/${project.slug}`} className="project-card group block min-w-0 self-start">
      <div className={`project-cover flex w-full min-h-44 flex-col justify-between gap-8 p-[clamp(24px,3vw,70px)] aspect-[1.7] ${covers[index % covers.length]}`}>
        <div className="flex items-center justify-between gap-3 text-sm font-medium">
          {project.type}
          <span aria-hidden="true" className="text-2xl motion-safe:transition-transform group-hover:translate-x-1">↗</span>
        </div>
        <h3 className="break-words text-[clamp(28px,4vw,76px)] font-semibold leading-none tracking-[-.056em]">
          {project.title}
        </h3>
      </div>
      <div className="pt-4">
        <p className="max-w-[40ch] font-medium leading-snug"><RevealOnView>{project.tagline}</RevealOnView></p>
        <TagList items={project.technologies.slice(0, 4)} label={`${project.title} technologies`} className="mt-3" />
      </div>
    </Link>
  );
}
