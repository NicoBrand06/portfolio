import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Game = {
  slug: string;
  title: string;
  hook: string;
  order: number;
  status: string;
  cover: string;
  coverAlt: string;
  play: string;
  repo: string;
  body: string;
};

const DIR = path.join(process.cwd(), "content", "games");

export function getGames(): Game[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: data.title,
        hook: data.hook,
        order: data.order ?? 99,
        status: data.status ?? "",
        cover: data.cover ?? "",
        coverAlt: data.coverAlt ?? "",
        play: data.play ?? "",
        repo: data.repo ?? "",
        body: content,
      };
    })
    .sort((a, b) => a.order - b.order);
}
