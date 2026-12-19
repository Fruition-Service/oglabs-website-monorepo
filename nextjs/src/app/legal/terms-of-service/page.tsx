import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/shell/Page";
import LegalView from "@/components/legal/LegalView";
import { LEGAL } from "@/content/legal";

const TITLE = "Terms of Service | OG Labs";
const DESCRIPTION =
  "The terms that apply when you use the OG Labs website and engage OG Labs for HubSpot, ClickUp and AI automation services.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/legal/terms-of-service" });

// Framer route /legal/terms-of-service (Framer "Legal" CMS item).
export default function LegalTermsOfServicePage() {
  return (
    <Page footer="compact">
      <PageSchema path="/legal/terms-of-service" name={TITLE} crumb={"Terms of Service"} description={DESCRIPTION} />
      <LegalView doc={LEGAL["terms-of-service"]} />
    </Page>
  );
}
