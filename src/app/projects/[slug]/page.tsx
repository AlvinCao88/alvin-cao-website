import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { Award, ProjectLinks, TagList } from "@/components/ProjectCard";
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
    <main className="mx-auto w-full max-w-3xl px-6 pb-16 pt-28">
      <Link href="/projects">← All projects</Link>
      <h1 className="mt-6 font-title text-3xl md:text-4xl">{project.title}</h1>
      <div className="mt-4 flex flex-col gap-4">
        <p>{project.year}</p>
        {project.award && <Award>{project.award}</Award>}
        <TagList tags={project.tech} />
        <ProjectLinks project={project} />
      </div>
      {project.image && (
        <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border-2 border-border">
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 768px) 720px, 100vw"
            className={project.imageFit === "contain" ? "bg-white object-contain" : "object-cover object-left-top"}
          />
        </div>
      )}
      <div className="mt-8">
        <Markdown>{project.body}</Markdown>
      </div>
    </main>
  );
}
