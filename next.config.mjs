import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/docs/:path*.md",
        destination: "/llms.mdx/docs/:path*.md",
      },
      {
        source: "/docs/:path*.txt",
        destination: "/llms.mdx/docs/:path*.txt",
      },
      {
        // iOS and some crawlers request this path directly, ignoring <link>.
        source: "/apple-touch-icon.png",
        destination: "/apple-icon.png",
      },
    ];
  },
};

export default withMDX(config);
