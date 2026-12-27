import Link from "next/link";
import { Tags } from "@/components/ProjectParts";
import { formatDate, type Post } from "@/lib/content";

/** Each row is one big link to the full post. */
export default function PostList({ posts }: { posts: Post[] }) {
  // Drafts are only ever passed in during local development.
  const comingSoon = posts.every((post) => post.draft);

  return (
    <>
      {comingSoon && (
        <div className="py-10 text-center">
          <p className="font-title text-4xl text-accent md:text-5xl">Coming soon</p>
          <p className="mt-4 text-muted">I have opinions. I&apos;m just still typing them.</p>
        </div>
      )}
      {posts.length > 0 && (
        <ul className="border-b">
          {posts.map((post) => (
            <li key={post.slug} className="border-t first:border-t-0">
              <Link href={`/blog/${post.slug}`} className="group grid gap-x-10 gap-y-2 py-8 md:grid-cols-[1fr_3fr]">
                <p className="text-muted">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  {post.draft && <span className="block text-ember">Draft, only you can see this</span>}
                </p>
                <div>
                  <h3 className="font-title text-3xl transition-colors group-hover:text-primary">{post.title}</h3>
                  <p className="mt-2">{post.summary}</p>
                  <Tags tags={post.tags} />
                  <span className="mt-3 inline-block font-bold text-primary underline-offset-4 group-hover:underline">
                    Read the post
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
