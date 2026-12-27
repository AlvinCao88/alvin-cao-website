import SectionHeading from "@/components/SectionHeading";
import { skills } from "@/data/skills";

const colors = {
  accent: { text: "text-accent", ring: "border-accent", line: "bg-accent" },
  primary: { text: "text-primary", ring: "border-primary", line: "bg-primary" },
  ember: { text: "text-ember", ring: "border-ember", line: "bg-ember" },
};

export default function Skills() {
  return (
    <section id="Skills" className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading title="Skills" aside="Rune page" />
      <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        {skills.map(({ group, color, items }) => {
          const { text, ring, line } = colors[color];
          return (
            <div key={group}>
              <h3 className={`mb-6 font-title text-2xl ${text}`}>{group}</h3>
              {/* Nodes strung along a path, like a rune tree */}
              <ul className="relative grid grid-cols-2 gap-3 sm:grid-cols-1">
                <span aria-hidden className={`absolute bottom-6 left-[23px] top-6 hidden w-px opacity-40 sm:block ${line}`} />
                {items.map(({ name, icon: Icon }) => (
                  <li key={name} className="group relative flex items-center gap-3 leading-tight sm:gap-4">
                    <span
                      className={`relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border bg-background text-xl ${ring} ${text}`}
                    >
                      {/* Colour grows from the centre to fill the node on hover */}
                      <span
                        className={`absolute inset-0 scale-0 rounded-full transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none ${line}`}
                      />
                      <Icon
                        aria-hidden
                        className="relative transition-colors duration-300 group-hover:text-background"
                      />
                    </span>
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
