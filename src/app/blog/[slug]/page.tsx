import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { TagList } from "@/components/ProjectCard";
import { formatDate, getPosts } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((item) => item.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: { type: "article", publishedTime: post.date },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPosts().find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 pb-16 pt-28">
      <Link href="/blog">← All posts</Link>
      <h1 className="mb-4 mt-6 font-title text-3xl md:text-4xl">{post.title}</h1>
      <p className="mb-4">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.draft && " · Draft"}
      </p>
      <TagList tags={post.tags} />
      <article className="mt-8">
        <Markdown>{post.body}</Markdown>
      </article>
    </main>
  );
}
