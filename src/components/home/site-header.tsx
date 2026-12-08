"use client";
import { useHomeLayout } from "fumadocs-ui/layouts/home";
import { type ComponentProps, useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * The home page header: logo on the left, search and the platform/theme
 * toggles on the right. See-through over the hero, then frosted glass with
 * a hairline once the page scrolls.
 */
export function SiteHeader({ className, ...props }: ComponentProps<"header">) {
  const { slots } = useHomeLayout();
  const scrolled = useScrolled();
  const Search = slots.searchTrigger;
  const Toggles = slots.themeSwitch;

  return (
    <header
      id="nd-nav"
      {...props}
      className={cn(
        "sticky top-0 z-40 h-14 border-b transition-[background-color,border-color] duration-300",
        scrolled
          ? "border-fd-border/70 bg-fd-background/70 backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent",
        className,
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-[104rem] items-center gap-3 px-6 md:px-10">
        <slots.navTitle className="inline-flex items-center gap-2.5 font-semibold" />
        <div className="ms-auto flex items-center gap-1.5">
          {Search && (
            <>
              <Search.full
                hideIfDisabled
                className="w-60 rounded-full bg-fd-background/50 ps-2.5 max-md:hidden"
              />
              <Search.sm hideIfDisabled className="p-2 md:hidden" />
            </>
          )}
          {Toggles && <Toggles />}
        </div>
      </div>
    </header>
  );
}

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return scrolled;
}
