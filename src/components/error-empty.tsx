"use client";

import { RotateCw, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { appName } from "@/lib/shared";

/**
 * The crash message shared by error.tsx and global-error.tsx: same Empty
 * block and pill buttons as the 404. Logs the error once, and shows the
 * server digest (if any) so it can be matched against server logs.
 */
export function ErrorEmpty({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest = getDigest(error);

  return (
    <Empty>
      <title>{`Something went wrong · React Native Internals · ${appName}`}</title>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <TriangleAlert />
        </EmptyMedia>
        <EmptyTitle>Something went wrong</EmptyTitle>
        <EmptyDescription>
          This page hit an error while loading. Try again, and if it keeps
          happening, start over from the home page.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
          >
            Try again
            <RotateCw className="size-4 transition-transform group-hover:rotate-45" />
          </button>
          <Link
            href="/"
            className="inline-flex h-10 items-center rounded-full border px-5 text-sm font-medium transition-colors hover:bg-fd-accent"
          >
            Go home
          </Link>
        </div>
        {digest && (
          <p className="font-mono text-xs text-fd-muted-foreground">
            Error ID: {digest}
          </p>
        )}
      </EmptyContent>
    </Empty>
  );
}

function getDigest(error: unknown): string | undefined {
  if (!(error instanceof Error) || !("digest" in error)) return undefined;
  return typeof error.digest === "string" ? error.digest : undefined;
}
