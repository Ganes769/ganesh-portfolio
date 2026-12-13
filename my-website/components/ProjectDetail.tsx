import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CodeXml } from "lucide-react";
import type { Project } from "@/lib/data";
import TagList from "./TagList";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="portfolio-page">
        <Link href="/projects" className="portfolio-link icon-link"><ArrowLeft className="icon" /> All projects</Link>
        <p className="mt-14 mb-3 text-muted">{project.type}</p>
        <h1 className="portfolio-title">{project.title}</h1>
        <p className="mt-7 max-w-[54ch] text-xl leading-relaxed">{project.description}</p>
        <div className="mt-12 grid gap-10 border-t border-dark/20 pt-8 md:grid-cols-[2fr_1fr]">
          <section>
            <h2 className="text-2xl font-semibold">Project highlights</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5">{project.highlights.map(text => <li key={text}>{text}</li>)}</ul>
          </section>
          <section>
            <h2 className="text-2xl font-semibold">Built with</h2>
            <TagList items={project.technologies} label="Project technologies" className="mt-4" />
          </section>
        </div>
        <div className="mt-12 flex flex-wrap gap-6">
          {project.githubUrl && <a className="portfolio-link icon-link" href={project.githubUrl}><CodeXml className="icon" /> View source on GitHub</a>}
          {project.liveUrl && <a className="portfolio-link icon-link" href={project.liveUrl}>Open live project <ArrowUpRight className="icon" /></a>}
        </div>
      </main>
      <Footer />
    </>
  );
}
