import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { Tags } from "@/components/ProjectParts";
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
    <main className="mx-auto w-full max-w-3xl px-6 pb-24 pt-12 md:pt-16">
      <Link href="/blog" className="link">
        All posts
      </Link>
      <h1 className="mb-4 mt-8 font-title text-4xl md:text-6xl">{post.title}</h1>
      <p className="text-muted">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.draft && " · Draft"}
      </p>
      <Tags tags={post.tags} />
      <article className="mt-8">
        <Markdown>{post.body}</Markdown>
      </article>
    </main>
  );
}
