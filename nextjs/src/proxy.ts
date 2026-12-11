import { NextResponse, type NextRequest } from "next/server";

// Markdown for agents: a request for a page that sends Accept: text/markdown gets the page's
// markdown twin (src/app/md) at the same URL, with Vary: Accept. The matcher only fires on that
// header, so browser traffic never runs this.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/md" : `/md${pathname}`;
  const res = NextResponse.rewrite(url);
  res.headers.set("Vary", "Accept");
  return res;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next/|api/|internal|blog-media/|content-assets/|md/|md$|framer/|fonts/|images/|team/|.*\\.[a-zA-Z0-9]+$).*)",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
  ],
};
