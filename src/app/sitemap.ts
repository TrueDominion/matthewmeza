import type { MetadataRoute } from "next";
import { site, writing } from "@/content";
import { getArticles } from "@/lib/writing";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date().toISOString().split("T")[0];
  const articles = getArticles();
  const pages = ["/", "/about/", "/frameworks/value-creation/"].map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: today,
  }));
  if (!articles.length) return pages;
  return [
    ...pages,
    { url: `${site.url}${writing.href}`, lastModified: articles[0].date },
    ...articles.map((a) => ({ url: `${site.url}${a.href}`, lastModified: a.date })),
  ];
}
