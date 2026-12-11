import { breadcrumbs, graph, webPage, type Crumb } from "@/lib/schema";

// Server-rendered JSON-LD, so it is in the initial HTML for crawlers. `<` is escaped so copy can
// never close the script tag.
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

type PageSchemaProps = {
  path: string;
  /** WebPage name (the page title). */
  name: string;
  /** Breadcrumb label for this page; defaults to `name`. */
  crumb?: string;
  description: string;
  /** Breadcrumb trail after Home; defaults to one crumb for this page. */
  trail?: Crumb[];
  type?: string;
  extra?: (Record<string, unknown> | null | undefined | false)[];
};

/** WebPage + BreadcrumbList (+ any page-specific nodes) for one route. */
export function PageSchema({ path, name, crumb, description, trail, type, extra = [] }: PageSchemaProps) {
  const crumbs = trail ?? [{ name: crumb ?? name, path }];
  return <JsonLd data={graph(webPage({ path, name, description, type }), path !== "/" && breadcrumbs(crumbs), ...extra)} />;
}
