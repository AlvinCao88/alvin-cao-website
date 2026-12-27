import Link from "next/link";
import RubiksCube from "@/components/RubiksCube";
import SectionHeading from "@/components/SectionHeading";
import { hobbies } from "@/data/hobbies";
import { getAlbums } from "@/lib/content";

export default function Hobbies() {
  const hasPhotos = getAlbums().length > 0;

  return (
    <section id="Hobbies" className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading title="Hobbies" aside="Inventory" />
      <div className="grid items-center gap-14 md:grid-cols-2">
        <ul className="space-y-6">
          {hobbies.map(({ name, text, icon: Icon, href }) => (
            <li key={name} className="flex items-center gap-5">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center border border-accent bg-panel text-2xl text-accent">
                <Icon aria-hidden />
              </span>
              <div>
                <h3 className="font-title text-2xl">{name}</h3>
                <p className="text-muted">
                  {text}{" "}
                  {/* The album link appears once there is something to see. */}
                  {href && (href !== "/photos" || hasPhotos) && (
                    <Link href={href} className="link">
                      See the album
                    </Link>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <RubiksCube />
      </div>
    </section>
  );
}
