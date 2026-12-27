import Link from "next/link";
import RubiksCube from "@/components/RubiksCube";
import SectionHeading from "@/components/SectionHeading";
import { hobbies, type Hobby } from "@/data/hobbies";
import { getAlbums } from "@/lib/content";

// On wide screens the hobbies sit either side of the cube and face it.
function HobbyList({ items, side, hasPhotos }: { items: Hobby[]; side: "left" | "right"; hasPhotos: boolean }) {
  const left = side === "left";
  return (
    <ul className={`space-y-12 lg:space-y-20 ${left ? "lg:text-right" : "lg:order-last"}`}>
      {items.map(({ name, text, icon: Icon, href }) => (
        <li key={name} className={`flex items-center gap-6 ${left ? "lg:flex-row-reverse" : ""}`}>
          <Icon aria-hidden className="shrink-0 text-5xl text-accent" />
          <div>
            <h3 className="font-title text-2xl lg:text-3xl">{name}</h3>
            <p className="mt-1 text-muted">{text}</p>
            {/* The album link appears once there is something to see. */}
            {href && (href !== "/photos" || hasPhotos) && (
              <Link href={href} className="link">
                See the album
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Hobbies() {
  const hasPhotos = getAlbums().length > 0;
  const half = Math.ceil(hobbies.length / 2);

  return (
    <section id="Hobbies" className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading title="Hobbies" aside="Inventory" />
      <div className="grid items-center gap-12 sm:grid-cols-2 lg:grid-cols-[1fr_360px_1fr]">
        <HobbyList items={hobbies.slice(0, half)} side="left" hasPhotos={hasPhotos} />
        <HobbyList items={hobbies.slice(half)} side="right" hasPhotos={hasPhotos} />
        <div className="sm:col-span-2 lg:col-span-1">
          <RubiksCube />
        </div>
      </div>
    </section>
  );
}
