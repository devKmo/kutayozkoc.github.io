import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/kariyer", "/projeler", "/hakkimda", "/yazilar"].map((p) => ({ url: `${site.url}${p}/` })),
    ...projects.map((p) => ({ url: `${site.url}/projeler/${p.slug}/` })),
    ...getPosts().map((p) => ({ url: `${site.url}/yazilar/${p.slug}/`, lastModified: p.date })),
  ];
}
