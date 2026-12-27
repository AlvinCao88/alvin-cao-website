import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import ProjectCard from "@/components/ProjectCard";
import { getFeaturedProjects } from "@/lib/content";

export default function Projects() {
  return (
    <section id="Projects" className="mx-auto w-full max-w-5xl scroll-mt-16 px-6 py-12">
      <h2 className="mb-8 text-center font-title text-3xl md:text-5xl">Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {getFeaturedProjects().map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <Link
        href="/projects"
        className="group relative mx-auto mt-10 flex w-fit items-center gap-4 overflow-hidden rounded-full border-4 border-border px-8 py-3 font-title text-lg hover:text-text"
      >
        <span className="absolute inset-0 origin-left scale-x-0 bg-border transition-transform duration-300 ease-in-out group-hover:scale-x-100" />
        <span className="relative">More Projects</span>
        <FaArrowRight aria-hidden className="relative" />
      </Link>
    </section>
  );
}
