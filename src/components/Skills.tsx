import { TagList } from "@/components/ProjectCard";
import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section id="Skills" className="mx-auto w-full max-w-5xl scroll-mt-16 px-6 py-12">
      <h2 className="mb-8 text-center font-title text-3xl md:text-5xl">Skills</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map(({ group, items }) => (
          <div key={group} className="rounded-2xl border-2 border-border p-5">
            <h3 className="mb-4 font-title text-xl text-primary">{group}</h3>
            <TagList tags={items} />
          </div>
        ))}
      </div>
    </section>
  );
}
