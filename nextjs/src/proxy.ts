import { NextResponse, type NextRequest } from "next/server";

/* Google tag gateway for advertisers (6 Dec 2026). The GTM container, gtag.js and the hits
   they send go through oglabs.io/metrics instead of googletagmanager.com, so ad blockers that stop Google's
   domains let them through. Forward /metrics/* untouched to <tag id>.fps.goog and pass the
   visitor's approximate location, which Google would otherwise read from Vercel's IP. The
   upstream is the GTM container's (GTM_CONTAINER_ID in lib/measurement.ts); it also serves
   the GA4 and Ads tags the container loads. */
const TAG_GATEWAY = "https://gtm-5mjx4hvv.fps.goog";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const headers = new Headers(request.headers);
  headers.delete("host");
  const country = request.headers.get("x-vercel-ip-country");
  const region = request.headers.get("x-vercel-ip-country-region");
  if (country) headers.set("X-Forwarded-CountryRegion", region ? `${country}-${region}` : country);
  const lat = request.headers.get("x-vercel-ip-latitude");
  const long = request.headers.get("x-vercel-ip-longitude");
  const city = request.headers.get("x-vercel-ip-city");
  if (lat && long) headers.set("X-Forwarded-Geolocation", `latlong=${lat},${long};city=${city ?? ""}`);
  // Next.js strips the trailing slash before this runs, so the script is requested as
  // /metrics?id=...; Google serves it only at /metrics/.
  const path = pathname === "/metrics" ? "/metrics/" : pathname;
  return NextResponse.rewrite(new URL(path + search, TAG_GATEWAY), { request: { headers } });
}

export const config = { matcher: ["/metrics/:path*"] };
