import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/shell/Page";
import LegalView from "@/components/legal/LegalView";
import { LEGAL } from "@/content/legal";

const TITLE = "Cookies Policy | OG Labs";
const DESCRIPTION =
  "Which cookies and similar technologies the OG Labs website uses, why we use them, and how you can manage your cookie preferences.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/legal/cookies-policy" });

// Framer route /legal/cookies-policy (Framer "Legal" CMS item).
export default function LegalCookiesPolicyPage() {
  return (
    <Page footer="compact">
      <PageSchema path="/legal/cookies-policy" name={TITLE} crumb={"Cookies Policy"} description={DESCRIPTION} />
      <LegalView doc={LEGAL["cookies-policy"]} />
    </Page>
  );
}
