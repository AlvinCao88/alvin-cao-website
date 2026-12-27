import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { ProjectLinks, ProjectVisual, Tags } from "@/components/ProjectParts";
import { getProjects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// Only projects with a write-up below their front matter get a page.
const getWriteUps = () => getProjects().filter((project) => project.body);

export function generateStaticParams() {
  return getWriteUps().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getWriteUps().find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getWriteUps().find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-24 pt-12">
      <Link href="/projects" className="link">
        All projects
      </Link>
      <h1 className="mt-8 font-title text-4xl md:text-6xl">{project.title}</h1>
      {project.award && <p className="mt-3 text-xl text-accent">{project.award}</p>}
      <div className="mb-10 mt-4 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <Tags tags={[String(project.year), ...project.tech]} />
        <ProjectLinks project={project} />
      </div>
      <ProjectVisual project={project} />
      <div className="mt-10">
        <Markdown>{project.body}</Markdown>
      </div>
    </main>
  );
}
