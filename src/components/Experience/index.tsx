import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="Experience" className="mx-auto w-full max-w-5xl scroll-mt-16 px-6 py-12">
      <h2 className="mb-8 text-center font-title text-3xl md:text-5xl">Experience</h2>
      <div className="flex flex-col gap-6">
        {experience.map((job) => (
          <article key={job.company} className="rounded-lg border-b-4 border-border p-5">
            <div className="flex flex-col justify-between gap-1 md:flex-row md:items-baseline md:gap-6">
              <h3 className="font-title text-xl lg:text-2xl">
                {job.role} @{" "}
                <a
                  href={job.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline-offset-4 hover:underline"
                >
                  {job.company}
                </a>
              </h3>
              <p className="shrink-0">{job.dates}</p>
            </div>
            <p className="mt-1">{job.location}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-accent">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
