import type { Metadata } from "next";
import { OG_IMAGE, SITE_NAME } from "./site";

/** The markdown twin of a page: /index.md for the home page, /<path>.md otherwise (see src/app/md). */
export const markdownPath = (path: string) => (path === "/" ? "/index.md" : `${path}.md`);

type PageMeta = {
  /** Full title as it should appear in the tab and in results (60 characters or fewer). */
  title: string;
  /** 70 to 160 characters, unique per page. */
  description: string;
  /** Route path, e.g. "/services/hubspot". */
  path: string;
  type?: "website" | "article";
  image?: { url: string; width?: number; height?: number; alt?: string };
  publishedTime?: string;
  noindex?: boolean;
};

// One place for every page's title, description, canonical, markdown alternate, Open Graph and
// Twitter card, so no route ships with the site default by accident.
export function pageMetadata({ title, description, path, type = "website", image, publishedTime, noindex }: PageMeta): Metadata {
  const img = image ?? OG_IMAGE;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, types: { "text/markdown": markdownPath(path) } },
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: "en_AU",
      title,
      description,
      url: path,
      images: [{ url: img.url, width: img.width, height: img.height, alt: img.alt ?? title }],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: img.url, alt: img.alt ?? title }] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
