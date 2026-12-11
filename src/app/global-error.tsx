"use client";

import "./global.css";
import { RootProvider } from "fumadocs-ui/provider/next";
import { Inter } from "next/font/google";
import { ErrorEmpty } from "@/components/error-empty";

const inter = Inter({
  subsets: ["latin"],
});

/**
 * Last-resort crash page for errors in the root layout, which error.tsx
 * can't catch. It replaces the whole document, so it brings its own
 * <html>/<body>, styles and font. RootProvider is kept for the saved theme;
 * the site header is left out on purpose.
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider search={{ enabled: false }}>
          <main className="flex flex-1 items-center justify-center px-6 py-24">
            <ErrorEmpty error={error} retry={retry} />
          </main>
        </RootProvider>
      </body>
    </html>
  );
}
