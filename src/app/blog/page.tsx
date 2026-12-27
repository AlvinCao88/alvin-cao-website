import type { Metadata } from "next";
import PostList from "@/components/PostList";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Opinions and writing by Alvin Cao.",
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export default function BlogPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-12 md:pt-16">
      <h1 className="mb-8 font-title text-5xl md:text-6xl">Blog</h1>
      <PostList posts={getPosts()} />
    </main>
  );
}
