import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getPosts } from "@/lib/blog";

// Every indexable static route plus every live blog post (legacy, HubSpot, content portal). Absolute
// oglabs.io URLs, no trailing slashes except the home page. /us is left out while it has no content. Regenerated with the blog data (5 minutes).
export const revalidate = 300;

const STATIC_ROUTES = [
  "/",
  "/about",
  "/contact",
  "/blogs",
  "/careers",
  "/case-studies",
  "/partnerships",
  "/au",
  "/nz",
  "/sg",
  "/industries/construction",
  "/industries/manufacturing",
  "/industries/financial-services",
  "/industries/education",
  "/industries/retail",
  "/services/ai-automation",
  "/services/clickup",
  "/services/hubspot",
  "/services/crm-consultation",
  "/services/work-management",
  "/services/advanced-integrations",
  "/services/ai-workflows",
  "/services/process-optimisation",
  "/legal/terms-of-service",
  "/legal/privacy-policy",
  "/legal/cookies-policy",
];

function url(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    ...STATIC_ROUTES.map((path) => ({ url: url(path) })),
    // HubSpot posts without a date carry a 1970 fallback; no lastmod beats a false one.
    ...posts.map((p) => ({ url: url(`/blogs/${p.slug}`), ...(p.publishedAt && !p.publishedAt.startsWith("1970") ? { lastModified: p.publishedAt } : {}) })),
  ];
}
