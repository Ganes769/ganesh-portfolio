import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="portfolio-page">
        <h1 className="portfolio-title">Projects</h1>
        <p className="my-6 max-w-xl text-muted">Software I’ve built independently, at university, and with engineering teams.</p>
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2">
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
        </div>
      </main>
      <Footer />
    </>
  );
}
