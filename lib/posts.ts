import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const dir = path.join(process.cwd(), "content/yazilar");

export type PostMeta = { slug: string; title: string; summary: string; date: string };

const read = (slug: string) => {
  const { data, content } = matter(fs.readFileSync(path.join(dir, `${slug}.md`), "utf8"));
  const meta: PostMeta = {
    slug,
    title: String(data.title),
    summary: String(data.summary),
    date: String(data.date),
  };
  return { meta, content };
};

export const getSlugs = () =>
  fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3));

export const getPosts = (): PostMeta[] =>
  getSlugs()
    .map((s) => read(s).meta)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, "tr"));

export function getPost(slug: string) {
  const { meta, content } = read(slug);
  return { ...meta, html: marked.parse(content, { async: false }) };
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
