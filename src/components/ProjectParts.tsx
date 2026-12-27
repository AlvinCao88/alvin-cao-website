import Image from "next/image";
import type { Project } from "@/lib/content";

export function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { href: project.github, label: project.github?.includes("/pull/") ? "Pull request" : "GitHub" },
    { href: project.devpost, label: "Devpost" },
    { href: project.demo, label: "Visit" },
  ].filter((link) => link.href);

  return links.map(({ href, label }) => (
    <a
      key={label}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${project.title}`}
      className="link"
    >
      {label}
    </a>
  ));
}

export function Tags({ tags }: { tags: string[] }) {
  return tags.length > 0 ? <p className="text-muted">{tags.join(", ")}</p> : null;
}

// Drawn for the Superset fix, which was about matching CCA2 and CCA3 codes.
function CountryCodes() {
  const codes = [["CA", "CAN"], ["ES", "ESP"], ["KR", "KOR"], ["BR", "BRA"], ["JP", "JPN"], ["VN", "VNM"]];
  return (
    <div aria-hidden className="grid h-full grid-cols-2 content-center gap-x-8 gap-y-3 p-6 font-title text-2xl sm:gap-x-14 sm:gap-y-5 sm:p-10 sm:text-3xl">
      {codes.map(([two, three], i) => (
        <p key={two} className={`flex items-center gap-3 ${i === 0 ? "text-accent" : "text-muted opacity-50"}`}>
          {two}
          <span className="h-px flex-1 bg-current" />
          {three}
        </p>
      ))}
    </div>
  );
}

export function ProjectVisual({ project }: { project: Project }) {
  const alt = `${project.title} screenshot`;
  let visual;

  if (project.slug === "apache-superset") {
    visual = <CountryCodes />;
  } else if (!project.image) {
    visual = (
      <p aria-hidden className="flex h-full items-center justify-center p-8 text-center font-title text-4xl text-accent">
        {project.title}
      </p>
    );
  } else if (project.imageFit === "phone") {
    visual = (
      <div className="absolute inset-x-0 bottom-0 top-8 mx-auto w-[52%] max-w-[300px] overflow-hidden rounded-t-3xl border-x-4 border-t-4 border-[#21404c] bg-white">
        <Image src={project.image} alt={alt} fill sizes="300px" className="object-cover object-top" />
      </div>
    );
  } else {
    visual = (
      <Image
        src={project.image}
        alt={alt}
        fill
        sizes="(min-width: 1152px) 640px, (min-width: 768px) 58vw, 100vw"
        className={project.imageFit === "contain" ? "bg-white object-contain p-6" : "object-cover object-left-top"}
      />
    );
  }

  return (
    <div className="frame">
      <div className="frame-inner relative aspect-[16/10] bg-panel">{visual}</div>
    </div>
  );
}
