import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/shell/Page";
import LegalView from "@/components/legal/LegalView";
import { LEGAL } from "@/content/legal";

const TITLE = "Privacy Policy | OG Labs";
const DESCRIPTION =
  "How OG Labs collects, uses, stores and protects personal information when you use our website, contact us or work with us.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/legal/privacy-policy" });

// Framer route /legal/privacy-policy (Framer "Legal" CMS item).
export default function LegalPrivacyPolicyPage() {
  return (
    <Page footer="compact">
      <PageSchema path="/legal/privacy-policy" name={TITLE} crumb={"Privacy Policy"} description={DESCRIPTION} />
      <LegalView doc={LEGAL["privacy-policy"]} />
    </Page>
  );
}
