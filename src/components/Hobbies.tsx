import Link from "next/link";
import { hobbies } from "@/data/hobbies";
import { getAlbums } from "@/lib/content";

export default function Hobbies() {
  const hasPhotos = getAlbums().length > 0;

  return (
    <section id="Hobbies" className="mx-auto w-full max-w-5xl scroll-mt-16 px-6 py-12">
      <h2 className="mb-8 text-center font-title text-3xl md:text-5xl">Hobbies</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {hobbies.map(({ name, text, icon: Icon, href }) => (
          <div
            key={name}
            className="flex flex-col items-center gap-3 rounded-2xl border-2 border-border p-6 text-center"
          >
            <Icon aria-hidden className="text-3xl text-primary" />
            <h3 className="font-title text-xl">{name}</h3>
            <p>{text}</p>
            {/* The album link appears once there is something to see. */}
            {href && (href !== "/photos" || hasPhotos) && (
              <Link href={href} className="font-bold underline-offset-4 hover:underline">
                Take a look →
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
