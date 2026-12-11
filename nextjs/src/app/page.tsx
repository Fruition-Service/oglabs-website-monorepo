import type { Metadata } from "next";
import { PageSchema } from "@/components/seo/JsonLd";
import { CLICKUP, HUBSPOT } from "@/components/home/faq/data";
import { faqPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import Page from "@/components/shell/Page";
import Hero from "@/components/home/Hero";
import Clients from "@/components/home/Clients";
import Features from "@/components/home/Features";
import Comparison from "@/components/home/Comparison";
import WhyCypher from "@/components/home/WhyCypher";
import Pricing from "@/components/home/Pricing";
import Blog from "@/components/home/Blog";
import Faq from "@/components/home/Faq";
import shared from "@/components/home/shared.module.css";

const TITLE = "OG Labs | HubSpot & ClickUp Partners | AI Automation";
const DESCRIPTION =
  "HubSpot and ClickUp partner for SMBs in Australia, New Zealand and Southeast Asia. CRM implementation, work management and AI automation with Make and n8n.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/" });

// Framer route / (page module YBCchfXrqN). Sections in Framer's order; the three dashed dividers are
// direct children of the page frame (two stacked before Blog, one before FAQ), exactly as in Framer.
export default function HomePage() {
  return (
    <Page footer="full">
      <PageSchema path="/" name={TITLE} description={DESCRIPTION} extra={[faqPage([...HUBSPOT, ...CLICKUP], "/")]} />
      <Hero />
      <Clients />
      <Features />
      <Comparison />
      <WhyCypher />
      <Pricing />
      <div className={`${shared.divider} ${shared.border}`} data-framer-name="Divider" />
      <div className={`${shared.divider} ${shared.border}`} data-framer-name="Divider" />
      <Blog />
      <div className={`${shared.divider} ${shared.border}`} data-framer-name="Divider" />
      <Faq />
    </Page>
  );
}
