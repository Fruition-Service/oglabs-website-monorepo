// The read-only tools. They return data.ts (public pages only), and the blog list the site itself shows.
import { getPosts } from "@/lib/blog";
import { CAREERS, CASE_STUDIES, COMPANY, CONTACT, HOME_FAQS, INDUSTRIES, PARTNERSHIPS, PRICING, REGIONS, SERVICES, type Faq, type Page } from "./data";

type Args = Record<string, unknown>;
type Schema = { type: "object"; properties: Record<string, unknown>; required?: string[]; additionalProperties: false };

class UserError extends Error {}

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const SITE = COMPANY.website;

const text = (args: Args, key: string) => (typeof args[key] === "string" ? (args[key] as string).trim().toLowerCase().slice(0, 200) : "");
const schema = (properties: Record<string, unknown> = {}, required?: string[]): Schema => ({
  type: "object",
  properties,
  ...(required ? { required } : {}),
  additionalProperties: false,
});

const STOP = new Set("a an and are can do does for from how i in is it of on or our the to us we what who with you your og labs".split(" "));

/** Items ranked by how many of the query's words they contain. No query means everything, in page order. */
function search<T>(items: T[], query: string, haystack: (item: T) => string): T[] {
  const words = query.split(/[^a-z0-9.]+/).filter((w) => w.length > 1 && !STOP.has(w));
  if (!words.length) return items;
  return items
    .map((item) => {
      const hay = haystack(item).toLowerCase();
      return { item, score: words.filter((w) => hay.includes(w)).length };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.item);
}

const abs = (path: string) => (path.startsWith("http") ? path : `${SITE}${path}`);
const pageOut = (p: Page) => ({ ...p, url: abs(p.url) });
const pageHay = (p: Page) =>
  `${p.id} ${p.name} ${p.headline} ${p.summary} ${p.sections.map((s) => `${s.heading} ${s.items.map((i) => `${i.title} ${i.body}`).join(" ")}`).join(" ")}`;

type FaqRow = Faq & { topic: string; url: string };
const toRows = (topic: string, url: string, faqs: Faq[]): FaqRow[] => faqs.map((f) => ({ ...f, topic, url: abs(url) }));
const FAQS: FaqRow[] = [
  ...toRows("home-hubspot", "/", HOME_FAQS.hubspot),
  ...toRows("home-clickup", "/", HOME_FAQS.clickup),
  ...SERVICES.flatMap((p) => toRows(p.id, p.url, p.faqs)),
  ...INDUSTRIES.flatMap((p) => toRows(p.id, p.url, p.faqs)),
  ...REGIONS.flatMap((p) => toRows(p.id, p.url, p.faqs)),
  ...toRows("partnerships", PARTNERSHIPS.url, PARTNERSHIPS.faqs),
];
const FAQ_TOPICS = [...new Set(FAQS.map((f) => f.topic))];

type Tool = { name: string; title: string; description: string; inputSchema: Schema; annotations: typeof READ_ONLY; run: (args: Args) => Record<string, unknown> | Promise<Record<string, unknown>> };

const tool = (name: string, title: string, description: string, inputSchema: Schema, run: Tool["run"]): Tool => ({
  name,
  title,
  description,
  inputSchema,
  annotations: READ_ONLY,
  run,
});

export const TOOLS: Tool[] = [
  tool(
    "get_company",
    "About OG Labs",
    "Who OG Labs is: what it does, the platforms it is certified on, where it works, how it works, its mission, the team listed on the about page and its careers page.",
    schema(),
    () => ({
      company: { ...COMPANY, pages: { about: abs(COMPANY.pages.about), home: abs(COMPANY.pages.home), linkedin: COMPANY.pages.linkedin } },
      careers: { ...CAREERS, url: abs(CAREERS.url), apply_via: abs(CAREERS.apply_via) },
    }),
  ),
  tool(
    "get_services",
    "Services",
    "The eight OG Labs services (HubSpot, ClickUp, AI automation, AI workflows, work management, advanced integrations, CRM consultation, process optimisation) with what each includes and its public page.",
    schema({ query: { type: "string", description: "Service or topic, for example hubspot, n8n or reporting. Leave empty to list all." } }),
    (args) => {
      const found = search(SERVICES, text(args, "query"), pageHay);
      return { total: found.length, services: found.map(pageOut), pricing_url: abs(PRICING.url) };
    },
  ),
  tool(
    "get_industries",
    "Industries",
    "The industries OG Labs has a public page for (construction, manufacturing, financial services, education, retail), with the problems and work described on each.",
    schema({ query: { type: "string", description: "Industry or topic, for example construction or compliance." } }),
    (args) => {
      const found = search(INDUSTRIES, text(args, "query"), pageHay);
      return { total: found.length, industries: found.map(pageOut) };
    },
  ),
  tool(
    "get_regions",
    "Regions",
    "Where OG Labs works: Australia, New Zealand, and Singapore and Southeast Asia, with the public page for each.",
    schema({ region: { type: "string", description: "Country or region, for example Australia, NZ or Singapore." } }),
    (args) => {
      const found = search(REGIONS, text(args, "region"), (r) => `${r.id} ${r.code} ${r.name} ${r.summary}`);
      // An unmatched place still gets the full list, so the reader can pick the nearest one.
      return found.length ? { regions: found.map(pageOut) } : { matched: false, regions: REGIONS.map(pageOut) };
    },
  ),
  tool(
    "get_pricing",
    "Pricing",
    "The three plans shown on the OG Labs home page (Guided, Lock-Step, Bespoke). The site labels them for reference only: they are not quotes.",
    schema(),
    () => ({ pricing: { ...PRICING, url: abs(PRICING.url) }, book_a_consultation: CONTACT.book_a_consultation }),
  ),
  tool(
    "get_partnerships",
    "Partnerships",
    "OG Labs platform partners (HubSpot, ClickUp, Make, n8n), what it does on each, and the ways to partner with it.",
    schema({ query: { type: "string", description: "Platform name, for example HubSpot or n8n. Leave empty to list all." } }),
    (args) => {
      const platforms = search(PARTNERSHIPS.platform_partners, text(args, "query"), (p) => `${p.name} ${p.body} ${p.covers}`);
      return {
        headline: PARTNERSHIPS.headline,
        summary: PARTNERSHIPS.summary,
        platform_partners: platforms,
        ways_to_partner: PARTNERSHIPS.ways_to_partner,
        regional: PARTNERSHIPS.regional,
        url: abs(PARTNERSHIPS.url),
      };
    },
  ),
  tool(
    "get_case_studies",
    "Case studies",
    "The case study summaries on the OG Labs site and the outcomes it says clients typically see. The site is preparing detailed case studies, so these are short and carry no client names.",
    schema(),
    () => ({ case_studies: { ...CASE_STUDIES, url: abs(CASE_STUDIES.url) } }),
  ),
  tool(
    "get_blog_posts",
    "Blog posts",
    "Titles, summaries, categories, dates and links of the articles on the OG Labs blog, newest first. Read the full article at its link.",
    schema({
      query: { type: "string", description: "Words to look for in the title, summary or category." },
      limit: { type: "integer", minimum: 1, maximum: 50, description: "How many to return. Default 10." },
    }),
    async (args) => {
      const limit = typeof args.limit === "number" && Number.isFinite(args.limit) ? Math.min(50, Math.max(1, Math.floor(args.limit))) : 10;
      const posts = (await getPosts()).map((p) => ({
        title: p.title,
        summary: p.description,
        category: p.category,
        published: p.publishedAt.slice(0, 10),
        url: `${SITE}/blogs/${p.slug}`,
      }));
      const found = search(posts, text(args, "query"), (p) => `${p.title} ${p.summary} ${p.category}`);
      return { total: found.length, posts: found.slice(0, limit), blog_url: `${SITE}/blogs` };
    },
  ),
  tool(
    "get_faqs",
    "Frequently asked questions",
    "Questions and answers published on oglabs.io about HubSpot, ClickUp, AI automation, integrations, industries, regions and partnerships.",
    schema({
      query: { type: "string", description: "Words to look for in the question or answer." },
      topic: { type: "string", enum: FAQ_TOPICS, description: "Only this page or topic." },
      limit: { type: "integer", minimum: 1, maximum: 60, description: "How many to return. Default 10." },
    }),
    (args) => {
      const topic = text(args, "topic");
      if (topic && !FAQ_TOPICS.includes(topic)) throw new UserError(`Unknown topic. Use one of: ${FAQ_TOPICS.join(", ")}.`);
      const limit = typeof args.limit === "number" && Number.isFinite(args.limit) ? Math.min(60, Math.max(1, Math.floor(args.limit))) : 10;
      const found = search(
        FAQS.filter((f) => !topic || f.topic === topic),
        text(args, "query"),
        (f) => `${f.q} ${f.a}`,
      );
      return { total: found.length, faqs: found.slice(0, limit), topics: FAQ_TOPICS };
    },
  ),
  tool(
    "get_contact",
    "Contact details",
    "How to get in touch with OG Labs: booking link, email, phone, LinkedIn, and the legal pages.",
    schema(),
    () => ({ ...CONTACT }),
  ),
];

export type ToolResult = { content: { type: "text"; text: string }[]; structuredContent?: Record<string, unknown>; isError?: boolean };

export async function callTool(name: string, args: Args): Promise<ToolResult> {
  const found = TOOLS.find((t) => t.name === name);
  try {
    if (!found) throw new UserError(`Unknown tool: ${name}`);
    const result = await found.run(args);
    return { content: [{ type: "text", text: JSON.stringify(result) }], structuredContent: result };
  } catch (error) {
    const message = error instanceof UserError ? error.message : `Something went wrong. Email ${CONTACT.email}.`;
    return { content: [{ type: "text", text: message }], isError: true };
  }
}
