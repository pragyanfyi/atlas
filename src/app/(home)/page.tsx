import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Database,
  Heart,
  Hourglass,
  Layers,
  type LucideIcon,
  Package,
  RefreshCw,
  Rocket,
  Smartphone,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ExplodedPhone } from "@/components/home/exploded-phone";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/cn";
import { gitConfig } from "@/lib/shared";
import { source } from "@/lib/source";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

type Section = {
  slug: string;
  title: string;
  body: string;
  icon: LucideIcon;
};

const sections = {
  foundations: {
    slug: "foundations",
    title: "Foundations",
    body: "Threads, the JS engine, host components and layout. The whole stack, traced through one tap.",
    icon: Layers,
  },
  history: {
    slug: "history",
    title: "History",
    body: "The bridge, Paper and legacy modules: how it worked in 2015, and why it was rebuilt.",
    icon: Hourglass,
  },
  newArchitecture: {
    slug: "new-architecture",
    title: "New Architecture",
    body: "JSI, Fabric, TurboModules and Codegen, and how the pieces connect.",
    icon: Cpu,
  },
  expo: {
    slug: "expo",
    title: "Expo",
    body: "Why React Native recommends a framework, and what Expo changed.",
    icon: Package,
  },
  rendering: {
    slug: "rendering-and-state",
    title: "Rendering & State",
    body: "What a render costs on a phone. Lists, animations, gestures, the keyboard.",
    icon: RefreshCw,
  },
  data: {
    slug: "data",
    title: "Data",
    body: "Where data lives in a mobile app, and how it moves, offline included.",
    icon: Database,
  },
  nativeUi: {
    slug: "native-ui",
    title: "Native UI",
    body: "Navigation, sheets, SwiftUI and Compose. What makes an app feel native.",
    icon: Smartphone,
  },
  shipping: {
    slug: "shipping",
    title: "Shipping",
    body: "Measuring, debugging, startup and upgrades. Getting it into users' hands.",
    icon: Rocket,
  },
} satisfies Record<string, Section>;

// The tap the hero animates, step by step. Each step lights up in sync with
// the layer doing the work (timings in src/styles/home.css, .tap-step-*).
const tapSteps = [
  { title: "Touch", sub: "finger on Like" },
  { title: "Fabric", sub: "finds the target" },
  { title: "JSI", sub: "C++ calls onPress" },
  { title: "Hermes", sub: "runs the bytecode" },
  { title: "React", sub: "setLiked(true)" },
  { title: "JSI", sub: "cloneNode()" },
  { title: "Commit", sub: "Yoga lays it out" },
  { title: "Pixels", sub: "the next frame" },
] as const;

const repoUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

function pagesIn(slug: string) {
  return source.getPages().filter((page) => page.slugs[0] === slug);
}

// A section's pages after its overview, in sidebar order.
function chaptersOf(slug: string) {
  const overview = `/docs/${slug}`;
  for (const node of source.getPageTree().children) {
    if (node.type !== "folder") continue;
    const pages = node.children.flatMap((child) =>
      child.type === "page" ? [{ url: child.url, title: child.name }] : [],
    );
    if (pages.some((p) => p.url === overview)) {
      return pages.filter((p) => p.url !== overview);
    }
  }
  return [];
}

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <Hero />
      <SectionMap />
      <Approach />
      <Footer />
    </div>
  );
}

/* Hero ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative -mt-14 overflow-hidden pt-14">
      <div aria-hidden className="home-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="home-glow absolute top-[45%] left-[60%] -z-10 h-[640px] w-[1100px] -translate-1/2"
      />

      <div className="mx-auto grid w-full max-w-[104rem] items-center gap-x-12 gap-y-10 px-6 pt-14 md:px-10 md:pt-20 xl:grid-cols-[26rem_minmax(0,1fr)] xl:pt-16">
        <div className="flex flex-col items-start">
          <span className="inline-flex items-center gap-2 rounded-full border bg-fd-background/60 py-1 pr-3 pl-1 text-xs text-fd-muted-foreground backdrop-blur">
            <span className="rounded-full bg-fd-primary/12 px-2 py-0.5 font-medium text-fd-primary">
              Field guide
            </span>
            React Native internals
          </span>
          <h1 className="mt-6 text-5xl font-semibold tracking-tighter text-balance md:text-6xl xl:text-[4.25rem] xl:leading-[1.02]">
            React Native,{" "}
            <span className="text-fd-muted-foreground">taken apart.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg/relaxed text-fd-muted-foreground text-pretty">
            What happens between your components and the pixels on screen.
            Hermes, JSI, Fabric, Expo and the rest, one concept at a time.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/docs"
              className="group inline-flex h-11 items-center gap-1.5 rounded-full bg-fd-primary px-5 text-sm font-medium text-fd-primary-foreground shadow-[0_8px_24px_-8px_var(--color-fd-primary)] transition-[filter,transform] hover:brightness-110 active:scale-[0.98]"
            >
              Start reading
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-11 items-center gap-1.5 rounded-full border bg-fd-background/60 px-5 text-sm font-medium backdrop-blur transition-colors hover:bg-fd-accent"
            >
              GitHub
              <ArrowUpRight className="size-4 text-fd-muted-foreground" />
            </a>
          </div>
        </div>

        <div className="-mx-6 flex justify-center md:mx-0 xl:justify-end">
          <ExplodedPhone />
        </div>
      </div>

      <TapSteps />
    </section>
  );
}

function TapSteps() {
  return (
    <div className="mx-auto w-full max-w-[104rem] px-6 pt-8 pb-16 md:px-10 md:pb-24">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="text-sm font-medium">One tap, through every layer</p>
        <Link
          href="/docs/foundations"
          className="group inline-flex items-center gap-1 text-sm text-fd-muted-foreground transition-colors hover:text-fd-primary"
        >
          Read The Life of a Tap
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {tapSteps.map((s, i) => (
          <li
            key={`${s.title}-${s.sub}`}
            className={cn(
              "tap-step relative overflow-hidden rounded-xl border bg-fd-card/60 px-3.5 py-3 backdrop-blur",
              i >= 5 && "tap-step-out",
            )}
            data-step={i + 1}
          >
            <span aria-hidden className="tap-step-lit" />
            <span className="relative flex items-center gap-2 text-sm font-medium">
              <span className="font-mono text-[11px] text-fd-muted-foreground tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.title}
            </span>
            <span className="relative mt-1 block truncate font-mono text-[11px] text-fd-muted-foreground">
              {s.sub}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* The map --------------------------------------------------------------- */

const groups: { title: string; sections: Section[] }[] = [
  {
    title: "How it works",
    sections: [
      sections.foundations,
      sections.history,
      sections.newArchitecture,
    ],
  },
  {
    title: "How you build",
    sections: [
      sections.expo,
      sections.rendering,
      sections.data,
      sections.nativeUi,
    ],
  },
  { title: "How you ship", sections: [sections.shipping] },
];

function SectionMap() {
  return (
    <section className="border-t bg-fd-card/30">
      <div className="mx-auto w-full max-w-7xl px-6 pt-20 pb-16 md:px-10 md:pt-28 md:pb-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-fd-primary">The map</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-5xl">
              Eight sections, one stack.
            </h2>
          </div>
          <p className="max-w-sm text-fd-muted-foreground text-pretty">
            Each page stands alone. Read in order for the full picture, or jump
            to the layer you're debugging.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-12">
          {groups.map((group) => (
            <div key={group.title}>
              <div className="mb-4 flex items-center gap-4">
                <h3 className="shrink-0 text-xs font-medium tracking-wide text-fd-muted-foreground uppercase">
                  {group.title}
                </h3>
                <span aria-hidden className="h-px flex-1 bg-fd-border" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {group.sections.map((s) =>
                  s === sections.foundations ? (
                    <FeaturedCard key={s.slug} section={s} />
                  ) : s === sections.shipping ? (
                    <WideCard key={s.slug} section={s} />
                  ) : (
                    <SectionCard key={s.slug} section={s} />
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const card =
  "group relative flex flex-col rounded-2xl border bg-fd-card p-6 transition-[border-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-fd-primary/40 hover:shadow-[0_12px_32px_-16px_color-mix(in_oklab,var(--color-fd-primary)_45%,transparent)]";

function SectionIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-10 items-center justify-center rounded-xl bg-fd-primary/10 text-fd-primary ring-1 ring-fd-primary/15 ring-inset">
      <Icon className="size-5" strokeWidth={1.75} />
    </span>
  );
}

function CardArrow() {
  return (
    <ArrowUpRight className="absolute top-6 right-6 size-4 text-fd-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fd-primary" />
  );
}

function PageCount({ slug }: { slug: string }) {
  const n = pagesIn(slug).length;
  return (
    <span className="font-mono text-xs text-fd-muted-foreground tabular-nums">
      {n} {n === 1 ? "page" : "pages"}
    </span>
  );
}

function SectionCard({ section: s }: { section: Section }) {
  return (
    <Link href={`/docs/${s.slug}`} className={cn(card, "sm:min-h-56")}>
      <SectionIcon icon={s.icon} />
      <CardArrow />
      <h4 className="mt-auto pt-5 text-lg sm:pt-8 font-semibold tracking-tight">
        {s.title}
      </h4>
      <p className="mt-1.5 text-sm text-fd-muted-foreground text-pretty">
        {s.body}
      </p>
      <div className="mt-4">
        <PageCount slug={s.slug} />
      </div>
    </Link>
  );
}

function FeaturedCard({ section: s }: { section: Section }) {
  const pages = chaptersOf(s.slug);
  return (
    <div className={cn(card, "overflow-hidden sm:col-span-2")}>
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-fd-primary/15 blur-3xl"
      />
      <div className="relative flex items-center gap-3">
        <SectionIcon icon={s.icon} />
        <span className="rounded-full bg-fd-primary px-2.5 py-1 text-xs font-medium text-fd-primary-foreground">
          Start here
        </span>
      </div>
      <h4 className="relative mt-8 text-2xl font-semibold tracking-tight">
        <Link
          href={`/docs/${s.slug}`}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {s.title}
        </Link>
      </h4>
      <p className="relative mt-1.5 max-w-md text-fd-muted-foreground text-pretty">
        {s.body}
      </p>
      <ul className="relative mt-6 flex flex-wrap gap-1.5">
        {pages.map((p) => (
          <li key={p.url}>
            <Link
              href={p.url}
              className="relative z-10 inline-flex rounded-full border bg-fd-background px-2.5 py-1 text-xs text-fd-muted-foreground transition-colors hover:border-fd-primary/40 hover:text-fd-foreground"
            >
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative mt-auto flex items-center justify-between pt-6">
        <PageCount slug={s.slug} />
        <span className="inline-flex items-center gap-1 text-sm font-medium text-fd-primary">
          The Life of a Tap
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  );
}

function WideCard({ section: s }: { section: Section }) {
  const pages = chaptersOf(s.slug);
  return (
    <div
      className={cn(
        card,
        "gap-6 sm:col-span-2 md:flex-row md:items-center lg:col-span-4",
      )}
    >
      <div className="flex items-start gap-4 md:w-1/2">
        <SectionIcon icon={s.icon} />
        <div>
          <h4 className="text-lg font-semibold tracking-tight">
            <Link
              href={`/docs/${s.slug}`}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {s.title}
            </Link>
          </h4>
          <p className="mt-1.5 text-sm text-fd-muted-foreground text-pretty">
            {s.body}
          </p>
        </div>
      </div>
      <ul className="flex flex-wrap gap-1.5 md:flex-1 md:justify-end md:pr-8">
        {pages.map((p) => (
          <li key={p.url}>
            <Link
              href={p.url}
              className="relative z-10 inline-flex rounded-full border bg-fd-background px-2.5 py-1 text-xs text-fd-muted-foreground transition-colors hover:border-fd-primary/40 hover:text-fd-foreground"
            >
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
      <CardArrow />
    </div>
  );
}

/* How pages are written ------------------------------------------------ */

function Approach() {
  return (
    <section className="border-t">
      <div className="mx-auto w-full max-w-7xl px-6 pt-20 pb-16 md:px-10 md:pt-28 md:pb-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-fd-primary">The approach</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-5xl">
            Every page, the same shape.
          </h2>
          <p className="mt-4 text-fd-muted-foreground text-pretty">
            A rule you can say in one sentence, a picture of the mechanism, then
            the details. Enough to predict what your app will do.
          </p>
        </div>

        <div className="mt-14 grid gap-3 md:grid-cols-2">
          <ApproachCard
            title="One rule per page"
            body="Each page hangs on a single rule, stated up front. The rest of the page explains why it holds."
          >
            <RuleArt />
          </ApproachCard>
          <ApproachCard
            title="Diagrams before code"
            body="Every mechanism gets a picture first. Code shows up when it earns its place, small and titled."
          >
            <DiagramArt />
          </ApproachCard>
          <ApproachCard
            title="Concepts, not libraries"
            body="Libraries come and go. Pages explain the idea, and name the tools that build on it."
          >
            <ConceptArt />
          </ApproachCard>
          <ApproachCard
            title="Checked against sources"
            body="Claims and dates are verified against the React Native and Expo docs, and listed at the end of each page."
          >
            <SourcesArt />
          </ApproachCard>
        </div>
      </div>
    </section>
  );
}

function ApproachCard({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border bg-fd-card">
      <div className="p-6 pb-0 md:p-8 md:pb-0">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1.5 max-w-sm text-sm text-fd-muted-foreground text-pretty">
          {body}
        </p>
      </div>
      <div
        aria-hidden
        className="approach-art relative mt-8 flex h-56 items-center justify-center overflow-hidden px-6 select-none md:px-8"
      >
        {children}
      </div>
    </div>
  );
}

// A Rule block, as it sits at the top of the Threads page.
function RuleArt() {
  return (
    <div className="w-full max-w-sm -rotate-2 rounded-xl border bg-fd-background p-4 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)]">
      <p className="flex items-center gap-2 text-xs font-medium text-fd-primary">
        <span className="size-1.5 rounded-full bg-fd-primary" />
        The rule
      </p>
      <p className="mt-2 text-sm font-medium text-pretty">
        Each thread runs one thing at a time, so work on a thread delays
        everything queued behind it.
      </p>
      <div className="mt-4 space-y-1.5">
        <i className="block h-1.5 w-11/12 rounded-full bg-fd-muted" />
        <i className="block h-1.5 w-3/4 rounded-full bg-fd-muted" />
        <i className="block h-1.5 w-5/6 rounded-full bg-fd-muted" />
      </div>
    </div>
  );
}

// A real diagram from the Threads page, cropped and faded.
function DiagramArt() {
  const src = "/diagrams/foundations/threads/who-runs-what";
  return (
    <div className="absolute inset-x-6 top-0 bottom-0 md:inset-x-8">
      {/* biome-ignore lint/performance/noImgElement: decorative static SVG */}
      <img
        src={`${src}.svg`}
        alt=""
        className="w-full rounded-t-xl border border-b-0 bg-fd-background object-cover object-top p-3 dark:hidden"
      />
      {/* biome-ignore lint/performance/noImgElement: decorative static SVG */}
      <img
        src={`${src}-dark.svg`}
        alt=""
        className="hidden w-full rounded-t-xl border border-b-0 bg-fd-background object-cover object-top p-3 dark:block"
      />
    </div>
  );
}

// One concept in the middle, the libraries that build on it around it.
function ConceptArt() {
  const libs = [
    ["FlatList", "left-[6%] top-[18%]"],
    ["FlashList", "right-[4%] top-[12%]"],
    ["ScrollView", "left-[14%] bottom-[14%]"],
    ["SectionList", "right-[10%] bottom-[20%]"],
  ] as const;
  return (
    <div className="relative h-full w-full max-w-md">
      <svg
        aria-hidden
        className="absolute inset-0 size-full text-fd-border"
        viewBox="0 0 400 224"
        preserveAspectRatio="none"
        fill="none"
      >
        <circle
          cx="200"
          cy="112"
          r="56"
          stroke="currentColor"
          strokeDasharray="3 4"
        />
        <circle
          cx="200"
          cy="112"
          r="100"
          stroke="currentColor"
          strokeDasharray="3 4"
        />
      </svg>
      <span className="absolute top-1/2 left-1/2 inline-flex -translate-1/2 items-center gap-2 rounded-full bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground shadow-[0_8px_24px_-8px_var(--color-fd-primary)]">
        Lists
      </span>
      {libs.map(([name, pos]) => (
        <span
          key={name}
          className={`absolute ${pos} rounded-full border bg-fd-background px-3 py-1.5 font-mono text-xs text-fd-muted-foreground`}
        >
          {name}
        </span>
      ))}
    </div>
  );
}

// The Sources list at the end of a page.
function SourcesArt() {
  const sources = [
    ["Threading Model", "reactnative.dev"],
    ["Render, Commit, and Mount", "reactnative.dev"],
    ["Development builds FAQ", "docs.expo.dev"],
    ["UIManagerBinding.cpp", "github.com/facebook"],
  ];
  return (
    <ul className="w-full max-w-sm space-y-2 self-start">
      {sources.map(([title, host]) => (
        <li
          key={title}
          className="flex items-center gap-3 rounded-lg border bg-fd-background px-3 py-2"
        >
          <Check
            className="size-3.5 shrink-0 text-fd-success"
            strokeWidth={2.5}
          />
          <span className="truncate text-sm">{title}</span>
          <span className="ms-auto shrink-0 font-mono text-[11px] text-fd-muted-foreground">
            {host}
          </span>
        </li>
      ))}
    </ul>
  );
}

// Footer link columns, one per group on the map. Shipping is the only
// section in its group, so its column lists the section's pages instead.
function footerColumns() {
  const link = (s: Section) => ({ url: `/docs/${s.slug}`, title: s.title });
  return [
    { title: "How it works", links: groups[0].sections.map(link) },
    { title: "How you build", links: groups[1].sections.map(link) },
    {
      title: "How you ship",
      links: [link(sections.shipping), ...chaptersOf(sections.shipping.slug)],
    },
  ];
}

function Footer() {
  // The page is prerendered, so this is the year of the latest build.
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto">
      <div className="mx-auto w-full max-w-7xl px-6 pb-12 md:px-10">
        <div className="flex flex-col gap-10 border-t pt-10 md:flex-row md:justify-between">
          <div className="flex flex-col">
            <Link href="/" className="flex w-fit items-center gap-2.5">
              <Logo className="size-8" />
              <span className="text-lg font-semibold tracking-tight">
                Atlas
              </span>
            </Link>
            <p className="mt-4 text-sm text-fd-muted-foreground">
              Made with{" "}
              <Heart
                role="img"
                aria-label="love"
                className="mx-0.5 inline size-3.5 -translate-y-px fill-current text-(--atlas-brand)"
              />{" "}
              by{" "}
              <a
                href="https://pragyan.fyi"
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-(--atlas-brand) underline-offset-4 hover:underline"
              >
                Pragyan
              </a>
            </p>
            <p className="mt-1.5 text-sm text-fd-muted-foreground">
              &copy; {year} Atlas
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-12 gap-y-8 sm:grid-cols-3 lg:gap-x-16"
          >
            {footerColumns().map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-semibold">{group.title}</h2>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {group.links.map((l) => (
                    <li key={l.url}>
                      <Link
                        href={l.url}
                        className="text-sm text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                      >
                        {l.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
