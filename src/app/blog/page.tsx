import type { Metadata } from "next";
import Link from "next/link";
import { TagList } from "@/components/ProjectCard";
import { formatDate, getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing by Alvin Cao.",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export default function BlogPage() {
  const posts = getPosts();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-16 pt-28">
      <h1 className="mb-10 text-center font-title text-3xl md:text-5xl">Blog</h1>
      {posts.length === 0 && <p className="text-center">First post coming soon.</p>}
      <div className="flex flex-col gap-6">
        {posts.map((post) => (
          <article key={post.slug} className="flex flex-col gap-3 rounded-lg border-b-4 border-border p-5">
            <h2 className="font-title text-2xl">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.draft && " · Draft"}
            </p>
            <p>{post.summary}</p>
            <TagList tags={post.tags} />
          </article>
        ))}
      </div>
    </main>
  );
}
