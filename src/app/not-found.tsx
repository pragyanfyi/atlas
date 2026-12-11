import { HomeLayout } from "fumadocs-ui/layouts/home";
import { ArrowRight, Compass } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/home/site-header";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { baseOptions } from "@/lib/layout.shared";

export const metadata: Metadata = {
  title: "Page not found",
};

/**
 * One 404 for the whole site: unknown URLs and docs slugs that call
 * notFound(). Uses the home header so search still works from here.
 */
export default function NotFound() {
  const options = baseOptions();
  return (
    <HomeLayout {...options} slots={{ ...options.slots, header: SiteHeader }}>
      <main className="flex flex-1 items-center justify-center px-6 py-24">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Compass />
            </EmptyMedia>
            <EmptyTitle>Page not found</EmptyTitle>
            <EmptyDescription>
              This page doesn't exist, or it moved. Search the docs, or start
              from one of the links below.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/docs"
                className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
              >
                Read the docs
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/"
                className="inline-flex h-10 items-center rounded-full border px-5 text-sm font-medium transition-colors hover:bg-fd-accent"
              >
                Go home
              </Link>
            </div>
          </EmptyContent>
        </Empty>
      </main>
    </HomeLayout>
  );
}
