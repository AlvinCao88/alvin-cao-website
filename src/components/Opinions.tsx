import Link from "next/link";
import PostList from "@/components/PostList";
import SectionHeading from "@/components/SectionHeading";
import { getPosts } from "@/lib/content";

export default function Opinions() {
  // Same view as visitors get, even in local development.
  const posts = getPosts().filter((post) => !post.draft);

  return (
    <section id="Blog" className="mx-auto w-full max-w-6xl px-6 py-16 md:py-24">
      <SectionHeading title="Check out my opinions" aside="All chat" />
      <PostList posts={posts.slice(0, 3)} />
      {posts.length > 3 && (
        <div className="mt-12 text-center">
          <Link href="/blog" className="button">
            Read all posts
          </Link>
        </div>
      )}
    </section>
  );
}
