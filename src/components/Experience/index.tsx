import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="Experience" className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading title="Experience" aside="Match history" />
      <div className="space-y-16">
        {experience.map((job) => (
          <article key={job.company} className="grid gap-6 md:grid-cols-[1fr_1.35fr] md:gap-16">
            <div>
              <h3 className="font-title text-3xl">
                <a href={job.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  {job.company}
                </a>
              </h3>
              <p className="mt-2">{job.role}</p>
              <p className="text-muted">{job.dates}</p>
              <p className="text-muted">{job.location}</p>
            </div>
            <div>
              <dl className="mb-7 grid grid-cols-3 gap-4 sm:gap-8">
                {job.stats.map(({ value, label }) => (
                  <div key={label} className="flex flex-col-reverse justify-end">
                    <dt className="leading-snug text-muted">{label}</dt>
                    <dd className="font-title text-4xl text-accent sm:text-5xl">{value}</dd>
                  </div>
                ))}
              </dl>
              <ul className="max-w-[62ch] space-y-3 leading-relaxed">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
