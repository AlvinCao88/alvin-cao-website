import Link from "next/link";
import PhotoGrid from "@/components/PhotoGrid";
import SectionHeading from "@/components/SectionHeading";
import { getAlbums } from "@/lib/content";

/** Homepage preview of the newest album. */
export default function Photos() {
  const albums = getAlbums();
  if (albums.length === 0) return null;
  const photos = albums[0].photos;

  return (
    <section id="Photos" className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading title="Photos" aside="Vision score" />
      <PhotoGrid photos={photos.slice(0, 6)} />
      {(albums.length > 1 || photos.length > 6) && (
        <div className="mt-12 text-center">
          <Link href="/photos" className="button">
            See all photos
          </Link>
        </div>
      )}
    </section>
  );
}
