import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ProjectSize = "large" | "wide" | "small";

export type Project = {
  slug: string;
  title: string;
  hook: string;
  role: string;
  when: string;
  status: string;
  tags: string[];
  cover: string;
  coverAlt: string;
  size: ProjectSize;
  order: number;
  links: { label: string; href: string }[];
  gallery: { src: string; alt: string; caption?: string; w?: number; h?: number }[];
  body: string;
};

const DIR = path.join(process.cwd(), "content", "projects");

export function getProjects(): Project[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: data.title,
        hook: data.hook,
        role: data.role ?? "",
        when: String(data.when ?? ""),
        status: data.status ?? "",
        tags: data.tags ?? [],
        cover: data.cover ?? "",
        coverAlt: data.coverAlt ?? "",
        size: (data.size ?? "small") as ProjectSize,
        order: data.order ?? 99,
        links: data.links ?? [],
        gallery: data.gallery ?? [],
        body: content,
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}
