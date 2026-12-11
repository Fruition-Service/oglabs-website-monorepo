import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION, OG_IMAGE, LOGO } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { graph, organization, website } from "@/lib/schema";
import { MeasurementListener } from "@/components/measurement/MeasurementListener";
import { MeasurementBodyStart, MeasurementHead } from "@/components/measurement/MeasurementTags";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  icons: { icon: LOGO, apple: LOGO },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_AU", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, images: [OG_IMAGE] },
  // Preview deployments (anything that is not oglabs.io) set SITE_NOINDEX=1 so they never compete
  // with the real site in search.
  robots:
    process.env.SITE_NOINDEX === "1"
      ? { index: false, follow: false }
      : { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
};

export const viewport: Viewport = { width: "device-width" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        {/* GA4, Tag Manager, Clarity, Cloudflare Web Analytics: src/lib/measurement.ts */}
        <MeasurementHead />
      </head>
      <body>
        <MeasurementBodyStart />
        {/* Organization + WebSite on every page, so the @id references in page JSON-LD resolve. */}
        <JsonLd data={graph(organization(), website())} />
        {children}
        <MeasurementListener />
        {/* HubSpot tracking (Framer "bodyEnd" snippet mA7QqaneL, same src). It sets the hutk cookie the
            Solution Finder sends and captures non-HubSpot forms. Skipped on preview hosts so test
            visits never land in HubSpot. */}
        {process.env.SITE_NOINDEX !== "1" && (
          <Script id="hs-script-loader" src="https://js-eu1.hs-scripts.com/442278519.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
