import type { Metadata } from "next";
import PhotoGrid from "@/components/PhotoGrid";
import { formatDate, getAlbums } from "@/lib/content";

export const metadata: Metadata = { title: "Photos", description: "Photo albums by Alvin Cao." };

export default function PhotosPage() {
  const albums = getAlbums();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12 md:pt-16">
      <h1 className="mb-12 font-title text-5xl md:text-6xl">Photos</h1>
      {albums.length === 0 && <p className="text-xl text-muted">First album coming soon.</p>}
      {albums.map((album) => (
        <section key={album.slug} id={album.slug} className="mb-14 scroll-mt-24">
          <h2 className="font-title text-3xl">{album.title}</h2>
          <p className="mb-5 text-muted">{formatDate(album.date)}</p>
          <PhotoGrid photos={album.photos} />
        </section>
      ))}
    </main>
  );
}
