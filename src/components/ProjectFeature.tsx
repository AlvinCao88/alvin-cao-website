import Link from "next/link";
import { ProjectLinks, ProjectVisual, Tags } from "@/components/ProjectParts";
import type { Project } from "@/lib/content";

export default function ProjectFeature({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
      <div className={`md:col-span-7 ${flip ? "md:order-last" : ""}`}>
        <ProjectVisual project={project} />
      </div>
      <div className="md:col-span-5">
        <h3 className="font-title text-3xl lg:text-4xl">{project.title}</h3>
        {project.award && <p className="mt-2 text-accent">{project.award}</p>}
        <p className="mt-5 leading-relaxed">{project.summary}</p>
        <div className="mt-4">
          <Tags tags={[String(project.year), ...project.tech]} />
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {project.body && (
            <Link href={`/projects/${project.slug}`} aria-label={`Read more: ${project.title}`} className="link">
              Read more
            </Link>
          )}
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
