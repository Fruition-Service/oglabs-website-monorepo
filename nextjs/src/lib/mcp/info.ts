import { COMPANY, CONTACT } from "./data";

export const MCP_URL = `${COMPANY.website}/api/mcp`;
export const REGISTRY_NAME = "io.oglabs/oglabs";

export const SERVER_INFO = {
  name: "oglabs",
  title: "OG Labs",
  version: "1.0.0",
  websiteUrl: COMPANY.website,
};

export const DESCRIPTION =
  "Read-only public information about OG Labs, a HubSpot, ClickUp and AI automation partner for businesses in Australia, New Zealand and Southeast Asia: services, industries, regions, pricing, partnerships, case studies, blog posts, FAQs and contact details.";

export const INSTRUCTIONS =
  `${DESCRIPTION} Use the page URL on each result as the source. Prices are for reference only, not quotes. ` +
  `This server cannot send an enquiry or book a call: send people to ${CONTACT.book_a_consultation} or ${CONTACT.email}.`;
