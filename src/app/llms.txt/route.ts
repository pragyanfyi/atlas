import { appName, siteDescription, siteUrl } from "@/lib/shared";
import { docsLlms } from "@/lib/source";

export const revalidate = false;

/**
 * The llms.txt index (https://llmstxt.org): the site name as the H1, a
 * one-line summary, then every page's Markdown version. Links are absolute
 * because the file is usually read away from the site.
 */
export async function GET() {
  const generated = (await (await docsLlms.serve("/llms.txt"))?.text()) ?? "";
  const list = generated
    .replace(/^# .*\n+/, "")
    .replace(
      /\]\((\/[^)]*)\)/g,
      (_match, path: string) => `](${new URL(path, siteUrl).href})`,
    );

  const body = [
    `# ${appName}`,
    "",
    `> React Native, taken apart. ${siteDescription}`,
    "",
    "Each page explains one concept, from the threads and the JavaScript engine to Fabric, Expo and shipping. Every link below is the page as Markdown. Add `.md` to any docs URL to get the same thing.",
    "",
    `- [All pages in one file](${new URL("/llms-full.txt", siteUrl).href})`,
    "",
    "## Docs",
    "",
    list.trim(),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
