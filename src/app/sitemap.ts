import type { MetadataRoute } from "next";
import { getAlbums, getPosts, getProjects } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const paths = [
    "",
    "/projects",
    ...getProjects()
      .filter((project) => project.body)
      .map((project) => `/projects/${project.slug}`),
    ...(posts.length > 0 ? ["/blog"] : []),
    ...(getAlbums().length > 0 ? ["/photos"] : []),
  ];

  return [
    ...paths.map((path) => ({ url: `${site.url}${path}` })),
    ...posts.map((post) => ({ url: `${site.url}/blog/${post.slug}`, lastModified: post.date })),
  ];
}
