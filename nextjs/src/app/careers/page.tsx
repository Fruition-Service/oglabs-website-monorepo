import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/shell/Page";
import Careers from "@/components/careers/Careers";

const TITLE = "Careers at OG Labs | Remote Digital Transformation Jobs APAC";
const DESCRIPTION =
  "Join OG Labs, a remote-first APAC digital transformation consultancy. We hire HubSpot specialists, ClickUp consultants and automation builders.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/careers" });

// Framer route /careers (page module hHxzSqJO).
export default function CareersPage() {
  return (
    <Page footer="full">
      <PageSchema path="/careers" name={TITLE} crumb={"Careers"} description={DESCRIPTION} />
      <Careers />
    </Page>
  );
}
