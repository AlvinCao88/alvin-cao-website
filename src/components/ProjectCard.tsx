import Image from "next/image";
import Link from "next/link";
import { FaExternalLinkAlt, FaGithub, FaTrophy } from "react-icons/fa";
import { SiDevpost } from "react-icons/si";
import type { Project } from "@/lib/content";

export function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { href: project.github, label: "GitHub", icon: FaGithub },
    { href: project.devpost, label: "Devpost", icon: SiDevpost },
    { href: project.demo, label: "Visit", icon: FaExternalLinkAlt },
  ].filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} on ${label}`}
          className="inline-flex items-center gap-2 font-bold underline-offset-4 hover:underline"
        >
          <Icon aria-hidden /> {label}
        </a>
      ))}
    </div>
  );
}

export function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-border px-3 py-0.5 text-[0.875rem]">
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function Award({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-2 text-primary">
      <FaTrophy aria-hidden className="shrink-0" /> {children}
    </p>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-border transition-colors duration-300 hover:border-accent">
      <div
        className={`relative aspect-video border-b-2 border-border ${
          project.imageFit === "contain" ? "bg-white" : ""
        }`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
            className={
              project.imageFit === "contain" ? "object-contain p-3" : "object-cover object-left-top"
            }
          />
        ) : (
          <div
            aria-hidden
            className="flex h-full items-center justify-center bg-gradient-to-br from-background to-border p-6 text-center font-title text-2xl text-primary"
          >
            &lt;{project.title}/&gt;
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-title text-xl">{project.title}</h3>
          <span>{project.year}</span>
        </div>
        {project.award && <Award>{project.award}</Award>}
        <p>{project.summary}</p>
        <TagList tags={project.tech} />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <ProjectLinks project={project} />
          {project.body && (
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Read more about ${project.title}`}
              className="font-bold underline-offset-4 hover:underline"
            >
              Read more →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
