import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import photosJson from "../../content/photos.json";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type ImageFit = "cover" | "contain" | "phone";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: number;
  tech: string[];
  image?: string;
  /** cover: screenshot, contain: logo, phone: phone screenshot */
  imageFit: ImageFit;
  github?: string;
  demo?: string;
  devpost?: string;
  award?: string;
  featured: boolean;
  order: number;
  body: string;
};

export type Post = {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  summary: string;
  tags: string[];
  draft: boolean;
  body: string;
};

export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type Album = { slug: string; title: string; date: string; photos: Photo[] };

type Entry = { slug: string; file: string; data: Record<string, unknown>; body: string };

function readEntries(folder: string): Entry[] {
  return fs
    .readdirSync(path.join(CONTENT_DIR, folder))
    .filter((name) => name.endsWith(".md"))
    .map((name) => {
      const file = `content/${folder}/${name}`;
      const raw = fs.readFileSync(path.join(CONTENT_DIR, folder, name), "utf8");
      const { data, content } = matter(raw);
      return { slug: name.replace(/\.md$/, ""), file, data, body: content.trim() };
    });
}

// Missing or mistyped fields stop the build and name the file to fix.
function required<T extends "string" | "number">(entry: Entry, key: string, type: T) {
  const value = entry.data[key];
  if (typeof value !== type || value === "") {
    throw new Error(`${entry.file}: "${key}" is required and must be a ${type}`);
  }
  return value as T extends "string" ? string : number;
}

function optionalString(entry: Entry, key: string) {
  const value = entry.data[key];
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string") throw new Error(`${entry.file}: "${key}" must be text`);
  return value;
}

function stringList(entry: Entry, key: string): string[] {
  const value = entry.data[key] ?? [];
  if (!Array.isArray(value)) throw new Error(`${entry.file}: "${key}" must be a list, like [a, b]`);
  return value.map(String);
}

function imageFit(entry: Entry): ImageFit {
  const value = entry.data.imageFit ?? "cover";
  if (value !== "cover" && value !== "contain" && value !== "phone") {
    throw new Error(`${entry.file}: "imageFit" must be cover, contain or phone`);
  }
  return value;
}

function isoDate(entry: Entry, key: string): string {
  const value = entry.data[key];
  const date = value instanceof Date ? value : new Date(typeof value === "string" ? value : NaN);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`${entry.file}: "${key}" is required and must look like 2026-12-31`);
  }
  return date.toISOString().slice(0, 10);
}

/** All projects, newest first. */
export function getProjects(): Project[] {
  return readEntries("projects")
    .map((entry) => ({
      slug: entry.slug,
      title: required(entry, "title", "string"),
      summary: required(entry, "summary", "string"),
      year: required(entry, "year", "number"),
      tech: stringList(entry, "tech"),
      image: optionalString(entry, "image"),
      imageFit: imageFit(entry),
      github: optionalString(entry, "github"),
      demo: optionalString(entry, "demo"),
      devpost: optionalString(entry, "devpost"),
      award: optionalString(entry, "award"),
      featured: entry.data.featured === true,
      order: typeof entry.data.order === "number" ? entry.data.order : 100,
      body: entry.body,
    }))
    .sort((a, b) => b.year - a.year || a.order - b.order || a.title.localeCompare(b.title));
}

export function getFeaturedProjects(): Project[] {
  return getProjects()
    .filter((project) => project.featured)
    .sort((a, b) => a.order - b.order);
}

/** Blog posts, newest first. Drafts only appear under `npm run dev`. */
export function getPosts(): Post[] {
  return readEntries("blog")
    .map((entry) => ({
      slug: entry.slug,
      title: required(entry, "title", "string"),
      date: isoDate(entry, "date"),
      summary: required(entry, "summary", "string"),
      tags: stringList(entry, "tags"),
      draft: entry.data.draft === true,
      body: entry.body,
    }))
    .filter((post) => !post.draft || process.env.NODE_ENV !== "production")
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Photo albums, newest first. */
export function getAlbums(): Album[] {
  return [...(photosJson.albums as Album[])]
    .filter((album) => album.photos.length > 0)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
