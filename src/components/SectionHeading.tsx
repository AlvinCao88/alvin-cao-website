/** Plain heading for skimming; the League name for it sits quietly beside. */
export default function SectionHeading({ title, aside }: { title: string; aside: string }) {
  return (
    <div className="mb-12 flex items-baseline justify-between gap-6 border-b pb-4">
      <h2 className="font-title text-4xl md:text-5xl">{title}</h2>
      <p className="shrink-0 italic text-muted">{aside}</p>
    </div>
  );
}
