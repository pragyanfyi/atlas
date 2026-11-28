import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import {
  Callout,
  CalloutContainer,
  CalloutTitle,
} from "fumadocs-ui/components/callout";
import { BookOpen, Hourglass } from "lucide-react";
import type { ReactNode } from "react";

/**
 * The one rule a page hangs on, in a single sentence. Sits right after the
 * opening paragraphs. Body text is full-contrast and larger than other
 * callouts so it reads as the page's thesis, not a side note.
 */
export function Rule({ children }: { children: ReactNode }) {
  return (
    <CalloutContainer type="idea">
      <CalloutTitle>The rule</CalloutTitle>
      <div className="prose-no-margin text-base font-medium text-fd-foreground">
        {children}
      </div>
    </CalloutContainer>
  );
}

/** Pages worth reading first. Links, not a required order. */
export function HelpsToKnow({ children }: { children: ReactNode }) {
  return (
    <Callout title="Helps to know" icon={<BookOpen className="size-5" />}>
      {children}
    </Callout>
  );
}

/** On pages about the modern architecture: the older piece, linked to History. */
export function WhatThisReplaced({ children }: { children: ReactNode }) {
  return (
    <Callout title="What this replaced" icon={<Hourglass className="size-5" />}>
      {children}
    </Callout>
  );
}

/** Deeper detail, collapsed by default so readers can skip it. */
export function UnderTheHood({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Accordions>
      <Accordion title={`Under the hood: ${title}`}>{children}</Accordion>
    </Accordions>
  );
}
