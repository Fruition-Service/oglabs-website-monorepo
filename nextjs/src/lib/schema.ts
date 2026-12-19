// JSON-LD builders. Everything here is generated from the same copy the pages render; nothing is
// claimed that the site does not show. Rendered by <JsonLd> (src/components/seo/JsonLd.tsx).
import type { Post } from "./blog-types";
import { abs, BOOKING_URL, LOGO, OG_IMAGE, SAME_AS, SITE_NAME, SITE_URL } from "./site";

type Node = Record<string, unknown>;

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const AREA_SERVED = [
  { "@type": "Country", name: "Australia" },
  { "@type": "Country", name: "New Zealand" },
  { "@type": "Country", name: "Singapore" },
  { "@type": "Place", name: "Southeast Asia" },
];

export function organization(): Node {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: "OGLabs",
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: abs(LOGO), width: 720, height: 720 },
    image: abs(OG_IMAGE.url),
    description:
      "OG Labs is a HubSpot and ClickUp partner and AI automation consultancy for SMBs across Australia, New Zealand and Southeast Asia.",
    areaServed: AREA_SERVED,
    knowsAbout: ["HubSpot", "ClickUp", "CRM implementation", "Work management", "AI automation", "Make", "n8n", "Systems integration"],
    sameAs: SAME_AS,
    contactPoint: { "@type": "ContactPoint", contactType: "sales", url: abs("/contact"), areaServed: ["AU", "NZ", "SG"], availableLanguage: "English" },
    potentialAction: { "@type": "ReserveAction", name: "Book a consultation", target: BOOKING_URL },
  };
}

export function website(): Node {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbs(trail: Crumb[]): Node {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(trail.at(-1)?.path ?? "/")}#breadcrumb`,
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function webPage({ path, name, description, type = "WebPage" }: { path: string; name: string; description: string; type?: string }): Node {
  return {
    "@type": type,
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    ...(path !== "/" ? { breadcrumb: { "@id": `${abs(path)}#breadcrumb` } } : {}),
  };
}

export function service({ path, name, serviceType, description }: { path: string; name: string; serviceType: string; description: string }): Node {
  return {
    "@type": "Service",
    "@id": `${abs(path)}#service`,
    name,
    serviceType,
    description,
    url: abs(path),
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
  };
}

export function faqPage(items: { q: string; a: string }[], path?: string): Node {
  return {
    "@type": "FAQPage",
    ...(path ? { "@id": `${abs(path)}#faq` } : {}),
    mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
  };
}

const absUrl = (u: string) => (u.startsWith("http") ? u : abs(u));

export function blogPosting(post: Post): Node {
  const path = `/blogs/${post.slug}`;
  // HubSpot posts without a date carry the 1970 fallback; leave the date out rather than state it.
  const date = post.publishedAt && !post.publishedAt.startsWith("1970") ? post.publishedAt : undefined;
  return {
    "@type": "BlogPosting",
    "@id": `${abs(path)}#article`,
    headline: post.title,
    description: post.description || undefined,
    url: abs(path),
    mainEntityOfPage: abs(path),
    image: post.cover ? absUrl(post.cover) : abs(OG_IMAGE.url),
    ...(date ? { datePublished: date } : {}),
    author: post.authorName ? { "@type": "Person", name: post.authorName, ...(post.authorPosition ? { jobTitle: post.authorPosition } : {}) } : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    articleSection: post.category || undefined,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function itemList(items: { name: string; path: string }[], path: string): Node {
  return {
    "@type": "ItemList",
    "@id": `${abs(path)}#list`,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: abs(it.path) })),
  };
}

/** Wraps nodes in one @graph document. */
export const graph = (...nodes: (Node | null | undefined | false)[]) => ({ "@context": "https://schema.org", "@graph": nodes.filter(Boolean) });
