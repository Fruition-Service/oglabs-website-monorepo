import type { Metadata } from "next";
import manifest from "@/content/og-pages.json";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, OG_IMAGE } from "@/lib/site";

// Link previews for pages. The home page keeps the landing card (OG_IMAGE). Every other page gets a
// 1200x630 card in the shared page layout, made by scripts/og-pages.sh from src/content/og-pages.json
// and stored at public/og/page-<slug>.jpg. A path with no entry falls back to the generic page card
// (public/og/page-default.jpg), which is also the site-wide default in the root layout.
// New page: add its path to og-pages.json, run scripts/og-pages.sh, and wrap its metadata in withOgCard.

const pages: Record<string, { title: string; description: string }> = manifest.pages;
const ALT_SUFFIX = "OG Labs";

export const OG_DEFAULT_CARD = "/og/page-default.jpg";

export function ogPageSlug(path: string): string {
  return path.replace(/^\/+|\/+$/g, "").replace(/\//g, "-");
}

function card(path: string) {
  if (path === "/") return { url: OG_IMAGE, width: 1200, height: 630, alt: DEFAULT_TITLE };
  const entry = pages[path];
  if (!entry) return ogDefaultImage();
  return { url: `/og/page-${ogPageSlug(path)}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: `${entry.title} | ${ALT_SUFFIX}` };
}

export function ogDefaultImage() {
  return { url: OG_DEFAULT_CARD, width: 1200, height: 630, type: "image/jpeg", alt: manifest.default.title };
}

// Wraps a page's metadata with Open Graph and Twitter tags that point at its own card. Title and
// description tags stay whatever the page sets; Open Graph repeats them (site defaults when absent).
export function withOgCard(path: string, meta: Metadata): Metadata {
  const title = typeof meta.title === "string" ? meta.title : DEFAULT_TITLE;
  const description = meta.description ?? DEFAULT_DESCRIPTION;
  const images = [card(path)];
  return {
    ...meta,
    openGraph: { type: "website", siteName: "OG Labs", title, description, url: path, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
