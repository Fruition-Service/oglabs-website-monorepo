import type { Metadata } from "next";
import Page from "@/components/shell/Page";
import { pageMetadata } from "@/lib/seo";

// Framer route /us has no sections yet, so it stays out of the index and the sitemap until it does.
export const metadata: Metadata = pageMetadata({
  title: "OG Labs | United States",
  description: "OG Labs is a HubSpot, ClickUp and AI automation partner for SMBs. Contact the team to discuss your project.",
  path: "/us",
  noindex: true,
});

// Framer route /us. TODO: sections (see qa/ref/us-*.json).
export default function UsPage() {
  return <Page footer="full">{null}</Page>;
}
