import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import ProjectDetail from "@/components/ProjectDetail";

export const dynamicParams = false;

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return project ? { title: project.title, description: project.tagline } : {};
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
