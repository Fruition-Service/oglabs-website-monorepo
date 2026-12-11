import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/shell/Page";
import About from "@/components/about/About";

const TITLE = "About OG Labs | HubSpot, ClickUp & AI Partner in APAC";
const DESCRIPTION =
  "OG Labs is a HubSpot and ClickUp partner that adds AI-driven workflows for SMBs across APAC. Meet the team, our values and how we work.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/about" });

// Framer route /about (page module ZhZ_Eev3).
export default function AboutPage() {
  return (
    <Page footer="full">
      <PageSchema path="/about" name={TITLE} crumb={"About"} description={DESCRIPTION} type="AboutPage" />
      <About />
    </Page>
  );
}
