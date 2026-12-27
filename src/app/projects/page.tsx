import type { Metadata } from "next";
import ProjectFeature from "@/components/ProjectFeature";
import { ProjectLinks, Tags } from "@/components/ProjectParts";
import { getFeaturedProjects, getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software projects, hackathons and open source work by Alvin Cao.",
};

export default function ProjectsPage() {
  const others = getProjects().filter((project) => !project.featured);

  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12 md:pt-16">
      <h1 className="mb-14 font-title text-5xl md:text-6xl">Projects</h1>
      <div className="space-y-20 md:space-y-28">
        {getFeaturedProjects().map((project, i) => (
          <ProjectFeature key={project.slug} project={project} flip={i % 2 === 1} />
        ))}
      </div>

      <h2 className="mb-4 mt-28 font-title text-4xl">Also built, analyzed and competed in</h2>
      <ul>
        {others.map((project) => (
          <li key={project.slug} className="grid gap-x-8 gap-y-2 border-t py-7 md:grid-cols-12">
            <div className="md:col-span-4">
              <h3 className="font-title text-2xl">{project.title}</h3>
              {project.award && <p className="text-accent">{project.award}</p>}
            </div>
            <div className="md:col-span-6">
              <p>{project.summary}</p>
              <Tags tags={[String(project.year), ...project.tech]} />
            </div>
            <div className="flex gap-5 md:col-span-2 md:flex-col md:items-end md:gap-1">
              <ProjectLinks project={project} />
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
