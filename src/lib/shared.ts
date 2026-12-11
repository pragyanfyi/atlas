import { createGetUrl } from "fumadocs-core/source";

export const appName = "Atlas";
export const docsRoute = "/docs";
export const docsImageRoute = "/og/docs";

/**
 * The site's public origin, for absolute URLs (sitemap, robots, social
 * images). Set NEXT_PUBLIC_SITE_URL once the domain is live; until then
 * Vercel's production URL is used, then localhost for local builds.
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
);

export const gitConfig = {
  user: "pragyanfyi",
  repo: "atlas",
  branch: "main",
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.png"];

  return { segments, url: getImageUrl(segments, page.locale) };
}
