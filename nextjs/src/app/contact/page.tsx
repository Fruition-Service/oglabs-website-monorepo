import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/shell/Page";
import Contact from "@/components/contact/Contact";

const TITLE = "Contact OG Labs | HubSpot & ClickUp Consultation";
const DESCRIPTION =
  "Talk to the OG Labs team about HubSpot, ClickUp or AI automation. Send us a question or book a consultation with a consultant.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/contact" });

// Framer route /contact (page module isc8sCDM).
export default function ContactPage() {
  return (
    <Page footer="full">
      <PageSchema path="/contact" name={TITLE} crumb={"Contact"} description={DESCRIPTION} type="ContactPage" />
      <Contact />
    </Page>
  );
}
