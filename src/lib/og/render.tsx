import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { ReactNode } from "react";
import { appName } from "@/lib/shared";

/*
 * Social preview images (Open Graph / X). Always dark, whatever the site
 * theme: previews sit on light and dark feeds alike, and the teal mark
 * reads best on near-black. Fonts are vendored woff files because the
 * image renderer can't use next/font.
 */

export const ogSize = { width: 1200, height: 630 };

const brand = "#2DD4BF";
const background = "#080C0D";
const foreground = "#F4F7F7";
const muted = "#93A3A4";

const fontDir = join(process.cwd(), "src/lib/og/fonts");

async function loadFonts() {
  const [inter400, inter600, outfit600] = await Promise.all(
    [
      "inter-latin-400-normal.woff",
      "inter-latin-600-normal.woff",
      "outfit-latin-600-normal.woff",
    ].map((file) => readFile(join(fontDir, file))),
  );
  return [
    { name: "Inter", data: inter400, weight: 400 as const },
    { name: "Inter", data: inter600, weight: 600 as const },
    { name: "Outfit", data: outfit600, weight: 600 as const },
  ];
}

/** The Atlas mark as an SVG data URI (three orbits around a nucleus). */
function markSrc(stroke: string) {
  const orbit =
    "M-10.8,0C-6,-3.5 -3,-4.4 0,-4.4C3,-4.4 6,-3.5 10.8,0C6,3.5 3,4.4 0,4.4C-3,4.4 -6,3.5 -10.8,0Z";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -11.5 23 23" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-linejoin="round"><circle r="1.9" fill="${stroke}" stroke="none"/><path d="${orbit}"/><path d="${orbit}" transform="rotate(60)"/><path d="${orbit}" transform="rotate(120)"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: background,
        backgroundImage: `radial-gradient(circle at 88% 12%, rgba(45, 212, 191, 0.20), transparent 46%), radial-gradient(circle at 0% 100%, rgba(14, 124, 134, 0.22), transparent 42%)`,
        color: foreground,
        fontFamily: "Inter",
      }}
    >
      {children}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 8,
          backgroundImage: `linear-gradient(90deg, ${brand}, rgba(45, 212, 191, 0.15))`,
        }}
      />
    </div>
  );
}

function Wordmark({ size }: { size: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.35 }}>
      {/* biome-ignore lint/performance/noImgElement: rendered by the OG image renderer, not the browser */}
      <img src={markSrc(brand)} width={size * 1.3} height={size * 1.3} alt="" />
      <span
        style={{
          fontFamily: "Outfit",
          fontWeight: 600,
          fontSize: size,
          letterSpacing: "-0.02em",
        }}
      >
        {appName}
      </span>
    </div>
  );
}

/** Preview for one docs page: wordmark, section, title, description. */
export async function renderPageImage({
  section,
  title,
  description,
}: {
  section?: string;
  title: string;
  description?: string;
}) {
  const titleSize = title.length > 34 ? 64 : 76;

  return new ImageResponse(
    <Frame>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          padding: "64px 80px 72px",
        }}
      >
        <Wordmark size={40} />
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {section && (
            <span
              style={{
                color: brand,
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {section}
            </span>
          )}
          <span
            style={{
              fontSize: titleSize,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              maxWidth: 980,
            }}
          >
            {title}
          </span>
          {description && (
            <span
              style={{
                display: "block",
                color: muted,
                fontSize: 30,
                lineHeight: 1.4,
                maxWidth: 940,
                lineClamp: 2,
              }}
            >
              {description}
            </span>
          )}
        </div>
      </div>
    </Frame>,
    { ...ogSize, fonts: await loadFonts() },
  );
}

/** Preview for the home page and any page without its own image. */
export async function renderSiteImage() {
  return new ImageResponse(
    <Frame>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          padding: "64px 80px 72px",
        }}
      >
        <Wordmark size={48} />
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <span
            style={{
              color: brand,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            React Native internals
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 96,
              fontWeight: 600,
              lineHeight: 1,
              letterSpacing: "-0.045em",
            }}
          >
            <span>React Native,</span>
            <span style={{ color: muted }}>taken apart.</span>
          </div>
          <span
            style={{
              color: muted,
              fontSize: 30,
              lineHeight: 1.4,
              maxWidth: 900,
            }}
          >
            Hermes, JSI, Fabric, Expo and the rest, one concept at a time.
          </span>
        </div>
      </div>
    </Frame>,
    { ...ogSize, fonts: await loadFonts() },
  );
}
