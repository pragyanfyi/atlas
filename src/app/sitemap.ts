import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/shared";
import { source } from "@/lib/source";

/** Home page plus every docs page, dated from git history. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = source.getPages();
  const dates = pages
    .map((page) => page.data.lastModified)
    .filter((date): date is Date => date instanceof Date);
  const newest =
    dates.length > 0
      ? new Date(Math.max(...dates.map((date) => date.getTime())))
      : undefined;

  return [
    { url: new URL("/", siteUrl).href, lastModified: newest, priority: 1 },
    ...pages.map((page) => ({
      url: new URL(page.url, siteUrl).href,
      lastModified: page.data.lastModified,
      priority: page.slugs.length <= 1 ? 0.8 : 0.6,
    })),
  ];
}
