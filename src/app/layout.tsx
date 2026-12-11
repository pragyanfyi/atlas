import { Analytics } from "@vercel/analytics/next";
import { RootProvider } from "fumadocs-ui/provider/next";
import "./global.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { defaultPlatform, platformScript } from "@/lib/platform";
import { appName, siteDescription, siteUrl } from "@/lib/shared";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `${appName}: React Native, taken apart`,
    template: `%s · React Native Internals · ${appName}`,
  },
  description: siteDescription,
  applicationName: appName,
  openGraph: {
    type: "website",
    siteName: appName,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-platform={defaultPlatform}
      className={inter.className}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen">
        {/* Plain inline script (like next-themes): runs during HTML parse, before paint */}
        <script
          suppressHydrationWarning
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static pre-paint script
          dangerouslySetInnerHTML={{ __html: platformScript }}
        />
        <RootProvider>{children}</RootProvider>
        <Analytics />
      </body>
    </html>
  );
}
