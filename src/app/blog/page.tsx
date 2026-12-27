import type { Metadata } from "next";
import Link from "next/link";
import { Tags } from "@/components/ProjectParts";
import { formatDate, getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing by Alvin Cao.",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export default function BlogPage() {
  const posts = getPosts();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-24 pt-12 md:pt-16">
      <h1 className="mb-12 font-title text-5xl md:text-6xl">Blog</h1>
      {posts.length === 0 && <p className="text-xl text-muted">First post coming soon.</p>}
      <div>
        {posts.map((post) => (
          <article key={post.slug} className="flex flex-col gap-2 border-t py-8">
            <h2 className="font-title text-3xl">
              <Link href={`/blog/${post.slug}`} className="hover:text-primary">{post.title}</Link>
            </h2>
            <p className="text-muted">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.draft && " · Draft"}
            </p>
            <p>{post.summary}</p>
            <Tags tags={post.tags} />
          </article>
        ))}
      </div>
    </main>
  );
}
