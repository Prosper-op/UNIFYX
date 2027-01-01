import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";
import { listProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url.replace(/\/$/, "");
  const now = new Date();
  const statics = ["", "/services", "/industries", "/work", "/about", "/contact", "/privacy", "/terms"].map((p) => ({
    url: `${base}${p}`, lastModified: now, changeFrequency: p === "" ? "weekly" as const : "monthly" as const,
    priority: p === "" ? 1 : p === "/contact" ? 0.9 : 0.7,
  }));
  let projects: MetadataRoute.Sitemap = [];
  try {
    projects = (await listProjects(true)).map((p) => ({
      url: `${base}/work/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8,
    }));
  } catch { /* DB unavailable at build — static routes still ship */ }
  return [...statics, ...projects];
}
