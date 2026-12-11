import { notFound } from "next/navigation";
import { renderPageImage } from "@/lib/og/render";
import { getPageImageUrl } from "@/lib/shared";
import { source } from "@/lib/source";

export const revalidate = false;

export async function GET(
  _req: Request,
  { params }: RouteContext<"/og/docs/[...slug]">,
) {
  const { slug } = await params;
  const page = source.getPage(slug.slice(0, -1));
  if (!page) notFound();

  return renderPageImage({
    section: sectionTitle(page.slugs[0]),
    title: page.data.title,
    description: page.data.description,
  });
}

export function generateStaticParams() {
  return source.getPages().map((page) => ({
    lang: page.locale,
    slug: getPageImageUrl(page).segments,
  }));
}

/** The sidebar name of a page's section ("Foundations"), from meta.json. */
function sectionTitle(sectionSlug: string | undefined) {
  if (!sectionSlug) return undefined;
  const sectionUrl = `/docs/${sectionSlug}`;
  const folder = source
    .getPageTree()
    .children.find(
      (node) =>
        node.type === "folder" &&
        node.children.some(
          (child) => child.type === "page" && child.url === sectionUrl,
        ),
    );
  return typeof folder?.name === "string" ? folder.name : undefined;
}
