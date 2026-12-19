import { SITE_URL } from "@/lib/site";

// A route handler instead of app/robots.ts so the file can carry the Content-Signal line, which
// MetadataRoute.Robots has no field for. Search and AI crawlers are all welcome; only the content
// portal (rewritten to oglabs-content, see next.config.ts), the API and RSC payload URLs are kept out.
// Cloudflare's managed robots.txt is off on the zone (6 Dec 2026), so this file is served as is.
export const dynamic = "force-static";

export function GET() {
  const body =
    process.env.SITE_NOINDEX === "1"
      ? "User-agent: *\nDisallow: /\n"
      : [
          "User-agent: *",
          "Content-Signal: search=yes, ai-input=yes, ai-train=yes",
          "Allow: /",
          "Disallow: /internal",
          "Disallow: /api/",
          "Disallow: /*?_rsc=",
          "",
          `Sitemap: ${SITE_URL}/sitemap.xml`,
          "",
        ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
