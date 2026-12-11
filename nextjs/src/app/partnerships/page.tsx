import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/shell/Page";
import Partnerships from "@/components/partnerships/Partnerships";

const TITLE = "HubSpot and ClickUp Partner Programme APAC | OG Labs";
const DESCRIPTION =
  "Partner with OG Labs to grow across APAC. Referral partnerships, co-delivery and white-label HubSpot, ClickUp and AI automation services available.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/partnerships" });

// Framer route /partnerships (page module UBtPi9Fz).
export default function PartnershipsPage() {
  return (
    <Page footer="full">
      <PageSchema path="/partnerships" name={TITLE} crumb={"Partnerships"} description={DESCRIPTION} />
      <Partnerships />
    </Page>
  );
}
