import type { NextRequest } from "next/server";
import { htmlToMarkdown, notFoundMarkdown } from "@/lib/markdown";
import { SITE_URL } from "@/lib/site";

// Markdown twin of any page: /index.md, /<path>.md (rewrites in next.config.ts) and requests that
// send Accept: text/markdown (src/proxy.ts). Renders the page's own HTML from this deployment and
// converts it, so the twin never drifts from the page. Cached at the edge for 5 minutes, like the blog.

type Ctx = { params: Promise<{ path?: string[] }> };

const HEADERS = { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" };

export async function GET(request: NextRequest, { params }: Ctx) {
  const segments = (await params).path ?? [];
  const path = segments.length ? `/${segments.map(encodeURIComponent).join("/")}` : "/";
  const canonical = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  // Only real page routes: no files, no portal or API paths, no nested markdown.
  const blocked = /^\/(md|api|internal|blog-media|content-assets|_next)(\/|$)/.test(path) || segments.some((s) => s.includes("."));
  if (blocked) return new Response(notFoundMarkdown(canonical, SITE_URL), { status: 404, headers: HEADERS });

  const res = await fetch(`${request.nextUrl.origin}${path}`, {
    headers: { Accept: "text/html" },
    redirect: "manual",
    next: { revalidate: 300 },
  });

  if (res.status >= 300 && res.status < 400) {
    const to = res.headers.get("location");
    if (to) {
      const target = new URL(to, SITE_URL);
      const mdPath = target.pathname === "/" ? "/index.md" : `${target.pathname}.md`;
      return new Response(null, { status: 308, headers: { Location: `${SITE_URL}${mdPath}`, Vary: "Accept" } });
    }
  }
  if (!res.ok) return new Response(notFoundMarkdown(canonical, SITE_URL), { status: 404, headers: HEADERS });

  const md = htmlToMarkdown(await res.text(), canonical);
  return new Response(md, {
    headers: {
      ...HEADERS,
      Link: `<${canonical}>; rel="canonical"`,
      "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
    },
  });
}
