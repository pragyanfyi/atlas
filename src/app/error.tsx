"use client";

import { HomeLayout } from "fumadocs-ui/layouts/home";
import { ErrorEmpty } from "@/components/error-empty";
import { SiteHeader } from "@/components/home/site-header";
import { baseOptions } from "@/lib/layout.shared";

/**
 * Crash page for anything below the root layout. Mirrors not-found.tsx and
 * keeps the home header, so search and the toggles still work. Errors in the
 * root layout itself skip this and land in global-error.tsx.
 */
export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const options = baseOptions();
  return (
    <HomeLayout {...options} slots={{ ...options.slots, header: SiteHeader }}>
      <main className="flex flex-1 items-center justify-center px-6 py-24">
        <ErrorEmpty error={error} retry={retry} />
      </main>
    </HomeLayout>
  );
}
