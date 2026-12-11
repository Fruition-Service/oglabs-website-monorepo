// Site-wide constants. Every page sets its own title and description through pageMetadata()
// (src/lib/seo.ts); these defaults only apply where a route sets nothing.
export const SITE_URL = "https://oglabs.io";
export const SITE_NAME = "OG Labs";
export const DEFAULT_TITLE = "OG Labs | HubSpot & ClickUp Partners | AI Automation";
export const DEFAULT_DESCRIPTION =
  "HubSpot and ClickUp partner for SMBs in Australia, New Zealand and Southeast Asia. CRM implementation, work management and AI automation with Make and n8n.";

// The Framer share image (1200x630 PNG, 231 KB).
export const OG_IMAGE = {
  url: "/framer/P8iHxpyKOfKn6DzSxVROKs1xRI.png",
  width: 1200,
  height: 630,
  alt: "OG Labs, HubSpot, ClickUp and AI automation partner for APAC SMBs",
};

export const LOGO = "/framer/MTVxNEO89ITk79ZO2KCHjc5fibA.png";

/** Public profiles of the company, used for Organization `sameAs`. Only real, owned profiles. */
export const SAME_AS = ["https://www.linkedin.com/company/oglabs/"];

/** The booking link the site's "Book a consultation" buttons use. */
export const BOOKING_URL = "https://meetings-ap1.hubspot.com/thana";

export const abs = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);
