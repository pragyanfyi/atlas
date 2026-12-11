import { ogSize, renderSiteImage } from "@/lib/og/render";

export const alt = "Atlas: React Native, taken apart.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderSiteImage();
}
