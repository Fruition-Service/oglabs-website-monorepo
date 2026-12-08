// oglabs-vercel-proxy: Cloudflare Worker on oglabs.io/* and www.oglabs.io/*.
//
// OG Labs is retired (8 Dec 2026, Thana's call). Every URL on oglabs.io and www.oglabs.io now
// 301s to the Fruition HubSpot consulting page. The old proxy to the Vercel project
// oglabs-website (oglabs-website.vercel.app) is in git history (commit before this one) if the
// site ever has to come back.

const TARGET = "https://www.fruitionservices.io/hubspot-consulting";

addEventListener("fetch", event => {
  event.respondWith(
    new Response(null, {
      status: 301,
      headers: {
        location: TARGET,
        "cache-control": "public, max-age=3600",
        "x-oglabs-origin": "retired-redirect"
      }
    })
  );
});
