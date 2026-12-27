import type { Metadata } from "next";
import PhotoGrid from "@/components/PhotoGrid";
import { formatDate, getAlbums } from "@/lib/content";

export const metadata: Metadata = { title: "Photos", description: "Photo albums by Alvin Cao." };

export default function PhotosPage() {
  const albums = getAlbums();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-28">
      <h1 className="mb-10 text-center font-title text-3xl md:text-5xl">Photos</h1>
      {albums.length === 0 && <p className="text-center">First album coming soon.</p>}
      {albums.map((album) => (
        <section key={album.slug} id={album.slug} className="mb-14 scroll-mt-24">
          <h2 className="font-title text-2xl">{album.title}</h2>
          <p className="mb-5">{formatDate(album.date)}</p>
          <PhotoGrid photos={album.photos} />
        </section>
      ))}
    </main>
  );
}
