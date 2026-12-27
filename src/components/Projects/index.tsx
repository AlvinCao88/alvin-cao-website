import Link from "next/link";
import ProjectFeature from "@/components/ProjectFeature";
import SectionHeading from "@/components/SectionHeading";
import { getFeaturedProjects } from "@/lib/content";

export default function Projects() {
  return (
    <section id="Projects" className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading title="Projects" aside="Highlights" />
      <div className="space-y-20 md:space-y-28">
        {getFeaturedProjects().map((project, i) => (
          <ProjectFeature key={project.slug} project={project} flip={i % 2 === 1} />
        ))}
      </div>
      <div className="mt-20 text-center">
        <Link href="/projects" className="button">
          See all projects
        </Link>
      </div>
    </section>
  );
}
