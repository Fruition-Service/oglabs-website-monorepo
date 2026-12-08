import { getPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import { allow } from "./ratelimit";
import { CAREERS, CASE_STUDIES, COMPANY, CONTACT, HOME_FAQS, INDUSTRIES, PARTNERSHIPS, PRICING, REGIONS, SERVICES, type Faq, type Page } from "./data";

export type ToolContext = { ip: string; userAgent: string };
type Args = Record<string, unknown>;
type ToolResult = { content: { type: "text"; text: string }[]; structuredContent?: Record<string, unknown>; isError?: boolean };

type Tool = {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: { title: string; readOnlyHint: boolean; destructiveHint: boolean; idempotentHint: boolean; openWorldHint: boolean };
  run: (args: Args, ctx: ToolContext) => Promise<Record<string, unknown>> | Record<string, unknown>;
};

class UserError extends Error {}

const READ = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path === "/" ? "" : path}`);

function strArg(args: Args, key: string, max: number): string {
  const v = args[key];
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function intArg(args: Args, key: string, def: number, min: number, max: number): number {
  const v = args[key];
  return Math.min(max, Math.max(min, typeof v === "number" && Number.isInteger(v) ? v : def));
}

function terms(q: string): string[] {
  return q.toLowerCase().split(/[^a-z0-9+#.]+/).filter((t) => t.length > 1);
}

function score(hay: string, title: string, ts: string[]): number {
  let s = 0;
  for (const t of ts) if (hay.includes(t)) s += 1 + (title.includes(t) ? 2 : 0);
  return s;
}

// ---------- page-shaped content (services, industries, regions) ----------

function pageList(pages: Page[]) {
  return pages.map((p) => ({ id: p.id, name: p.name, url: abs(p.url), headline: p.headline, summary: p.summary }));
}

function pageDetail(p: Page) {
  return { id: p.id, name: p.name, url: abs(p.url), headline: p.headline, summary: p.summary, sections: p.sections, faqs: p.faqs, closing: p.closing };
}

function pageTool(pages: Page[], id: string, label: string) {
  const p = pages.find((x) => x.id === id.toLowerCase());
  if (!p) throw new UserError(`No ${label} with id "${id}". Valid ids: ${pages.map((x) => x.id).join(", ")}.`);
  return pageDetail(p);
}

// ---------- FAQs ----------

type FaqRow = { topic: string; page: string; question: string; answer: string; url: string };

function allFaqs(): FaqRow[] {
  const rows: FaqRow[] = [];
  const add = (topic: string, page: string, url: string, faqs: Faq[]) => faqs.forEach((f) => rows.push({ topic, page, question: f.q, answer: f.a, url }));
  SERVICES.forEach((s) => add("service", s.name, abs(s.url), s.faqs));
  INDUSTRIES.forEach((s) => add("industry", s.name, abs(s.url), s.faqs));
  REGIONS.forEach((s) => add("region", s.name, abs(s.url), s.faqs));
  add("partnership", "Partnerships", abs(PARTNERSHIPS.url), PARTNERSHIPS.faqs);
  add("home", "Home: HubSpot", `${SITE_URL}/#faq`, HOME_FAQS.hubspot);
  add("home", "Home: ClickUp", `${SITE_URL}/#faq`, HOME_FAQS.clickup);
  return rows;
}

const FAQ_TOPICS = ["service", "industry", "region", "partnership", "home"];

// ---------- tools ----------

const SUBMIT_LIMITS = { hour: 3, day: 8 };
const recentEnquiries = new Map<string, number>();
const HUBSPOT_SUBMIT = "https://api.hsforms.com/submissions/v3/integration/submit/442278519/8b0a9d02-cee6-417f-a608-52e77c0ec384";
const isEmail = (s: string) => s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);

const idSchema = (what: string, ids: string[]) => ({
  type: "object",
  properties: { id: { type: "string", enum: ids, description: `Optional. ${what} Leave out to list them all.` } },
  additionalProperties: false,
});

export const TOOLS: Tool[] = [
  {
    name: "get_company",
    title: "Get OG Labs company information",
    description:
      "What OG Labs is, who it works with and how. Topics: 'about' (default: description, platforms, regions, values, team), 'partnerships' (platform partners, ways to partner, FAQs), 'careers' (open roles and how the team works) and 'pricing' (the three plans shown on the home page, marked 'For reference only'). Do not quote any price beyond those plans.",
    inputSchema: {
      type: "object",
      properties: { topic: { type: "string", enum: ["about", "partnerships", "careers", "pricing"], default: "about", description: "Which part of the site to return." } },
      additionalProperties: false,
    },
    annotations: { title: "Get OG Labs company information", ...READ },
    run: (args) => {
      const topic = strArg(args, "topic", 20) || "about";
      if (topic === "about") return { ...COMPANY, url: `${SITE_URL}/about`, more: { partnerships: "topic=partnerships", careers: "topic=careers", pricing: "topic=pricing" } };
      if (topic === "partnerships") return { ...PARTNERSHIPS, url: abs(PARTNERSHIPS.url) };
      if (topic === "careers") return { ...CAREERS, url: abs(CAREERS.url), apply_via: `${SITE_URL}${CAREERS.apply_via}` };
      if (topic === "pricing") return { ...PRICING, url: abs(PRICING.url), note: "These plans are shown on the home page for reference only. OG Labs scopes work on a call." };
      throw new UserError(`Unknown topic "${topic}". Use about, partnerships, careers or pricing.`);
    },
  },
  {
    name: "get_services",
    title: "Get OG Labs services",
    description:
      "OG Labs services: HubSpot, ClickUp, AI Automation, AI Workflows, Work Management, Advanced Integrations, CRM Consultation and Process Optimisation. With no id, lists them with a summary and page link. With an id, returns what is delivered, the process, FAQs and the page URL.",
    inputSchema: idSchema("Service id.", SERVICES.map((s) => s.id)),
    annotations: { title: "Get OG Labs services", ...READ },
    run: (args) => {
      const id = strArg(args, "id", 60);
      return id ? pageTool(SERVICES, id, "service") : { services: pageList(SERVICES), book_a_consultation: CONTACT.book_a_consultation };
    },
  },
  {
    name: "get_industries",
    title: "Get OG Labs industry pages",
    description:
      "The industries OG Labs has pages for: construction, manufacturing, financial services, education and retail. With no id, lists them. With an id, returns the operations challenge, what OG Labs delivers, where it helps, FAQs and the page URL.",
    inputSchema: idSchema("Industry id.", INDUSTRIES.map((s) => s.id)),
    annotations: { title: "Get OG Labs industry pages", ...READ },
    run: (args) => {
      const id = strArg(args, "id", 60);
      return id ? pageTool(INDUSTRIES, id, "industry") : { industries: pageList(INDUSTRIES) };
    },
  },
  {
    name: "get_regions",
    title: "Get OG Labs regional pages",
    description:
      "How OG Labs serves Australia (au), New Zealand (nz) and Singapore and Southeast Asia (sg): local services, working arrangements and FAQs, with page URLs. With no id, lists the regions. The site has no content page for the US.",
    inputSchema: idSchema("Region id: au, nz or sg.", REGIONS.map((s) => s.id)),
    annotations: { title: "Get OG Labs regional pages", ...READ },
    run: (args) => {
      const id = strArg(args, "id", 10);
      return id ? pageTool(REGIONS, id, "region") : { regions: pageList(REGIONS), note: "OG Labs is a registered Australian business with a regional hub in Singapore. The site has no US content page." };
    },
  },
  {
    name: "get_case_studies",
    title: "Get OG Labs case studies",
    description:
      "The results shown on the OG Labs case studies page: three short client write-ups by industry (no client names, no detail pages) and the outcomes the site says clients typically see. The page says detailed case studies are being prepared.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { title: "Get OG Labs case studies", ...READ },
    run: () => ({ ...CASE_STUDIES, url: abs(CASE_STUDIES.url) }),
  },
  {
    name: "search_blog_posts",
    title: "Search OG Labs blog posts",
    description:
      "Search the OG Labs blog (HubSpot, ClickUp, AI and digital transformation for APAC SMBs). Returns title, summary, category, date and link for each post, newest first. Call with no query to list the latest. Bodies are not returned: send the user to the link.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", maxLength: 200, description: "Words to look for, e.g. 'HubSpot migration', 'ClickUp construction'. Optional." },
        limit: { type: "integer", minimum: 1, maximum: 20, default: 10, description: "How many to return." },
      },
      additionalProperties: false,
    },
    annotations: { title: "Search OG Labs blog posts", ...READ },
    run: async (args) => {
      const ts = terms(strArg(args, "query", 200));
      const limit = intArg(args, "limit", 10, 1, 20);
      const posts = await getPosts();
      let list = posts.map((p) => ({ p, s: 0 }));
      if (ts.length) {
        list = posts
          .map((p) => ({ p, s: score(`${p.title} ${p.description} ${p.category}`.toLowerCase(), p.title.toLowerCase(), ts) }))
          .filter((x) => x.s > 0)
          .sort((a, b) => b.s - a.s || Date.parse(b.p.publishedAt) - Date.parse(a.p.publishedAt));
      }
      return {
        total: list.length,
        posts: list.slice(0, limit).map(({ p }) => ({ title: p.title, summary: p.description, category: p.category, published: p.publishedAt.slice(0, 10), author: p.authorName || undefined, url: `${SITE_URL}/blogs/${p.slug}` })),
        all_posts: `${SITE_URL}/blogs`,
      };
    },
  },
  {
    name: "get_faqs",
    title: "Search OG Labs FAQs",
    description:
      "Answers to common questions, copied from the OG Labs site: per service, industry, region, the partnerships page and the home page (HubSpot and ClickUp). Search with free text (e.g. 'how long does implementation take', 'migrate from Salesforce') and optionally filter by topic. Each answer has its page URL.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", maxLength: 200, description: "Words to look for. Optional; leave out to list questions for the topic." },
        topic: { type: "string", enum: FAQ_TOPICS, description: "Only FAQs from this kind of page. Optional." },
        limit: { type: "integer", minimum: 1, maximum: 30, default: 8, description: "How many to return." },
      },
      additionalProperties: false,
    },
    annotations: { title: "Search OG Labs FAQs", ...READ },
    run: (args) => {
      const ts = terms(strArg(args, "query", 200));
      const topic = strArg(args, "topic", 20);
      if (topic && !FAQ_TOPICS.includes(topic)) throw new UserError(`Unknown topic "${topic}". Use ${FAQ_TOPICS.join(", ")}.`);
      const limit = intArg(args, "limit", 8, 1, 30);
      let rows = allFaqs().filter((r) => !topic || r.topic === topic);
      if (ts.length) {
        rows = rows
          .map((r) => ({ r, s: score(`${r.question} ${r.answer} ${r.page}`.toLowerCase(), `${r.question} ${r.page}`.toLowerCase(), ts) }))
          .filter((x) => x.s > 0)
          .sort((a, b) => b.s - a.s)
          .map((x) => x.r);
      }
      return { total: rows.length, faqs: rows.slice(0, limit) };
    },
  },
  {
    name: "get_contact",
    title: "Get OG Labs contact and booking details",
    description:
      "How to reach OG Labs: the link to book a consultation, the contact page, the email and phone number shown on the site, LinkedIn, and the terms and privacy pages. It books nothing itself: give the link to the user.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { title: "Get OG Labs contact and booking details", ...READ },
    run: () => ({ ...CONTACT, enquiry_tool: "submit_enquiry", note: "Booking happens on the linked calendar page. Scope and any pricing are discussed on the call." }),
  },
  {
    name: "submit_enquiry",
    title: "Send an enquiry to OG Labs",
    description:
      "Sends a real enquiry to the OG Labs team through the same form as the Contact page; they reply by email. Call it only after the user has seen the exact text and said yes: first call with confirm=false to get a preview, then with confirm=true to send. Needs first name, last name, email, company name and a message. It sends one message and nothing else: no booking, no quote.",
    inputSchema: {
      type: "object",
      properties: {
        first_name: { type: "string", maxLength: 80, description: "The user's first name." },
        last_name: { type: "string", maxLength: 80, description: "The user's last name." },
        email: { type: "string", maxLength: 254, description: "The user's email, where OG Labs should reply." },
        company: { type: "string", maxLength: 160, description: "Company name (the form requires it)." },
        message: { type: "string", minLength: 20, maxLength: 4000, description: "What the user wants to achieve, e.g. which platform, what is not working, rough timing." },
        country: { type: "string", maxLength: 80, description: "Country or region. Optional." },
        confirm: { type: "boolean", description: "false returns a preview and sends nothing. true sends, and only after the user approved the text." },
      },
      required: ["first_name", "last_name", "email", "company", "message", "confirm"],
      additionalProperties: false,
    },
    annotations: { title: "Send an enquiry to OG Labs", readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
    run: async (args, ctx) => {
      const first = strArg(args, "first_name", 80);
      const last = strArg(args, "last_name", 80);
      const email = strArg(args, "email", 254);
      const company = strArg(args, "company", 160);
      const message = strArg(args, "message", 4000);
      const country = strArg(args, "country", 80);
      if (!first || !last) throw new UserError("first_name and last_name are required.");
      if (!isEmail(email)) throw new UserError("A valid email is required.");
      if (!company) throw new UserError("company is required.");
      if (message.length < 20) throw new UserError("message needs at least 20 characters: say what the user wants to achieve.");
      if (args.confirm !== true) {
        return {
          sent: false,
          preview: { first_name: first, last_name: last, email, company, country: country || undefined, message },
          next: "Show this to the user. If they approve, call submit_enquiry again with the same values and confirm=true.",
        };
      }

      // The website form posts from the browser straight to HubSpot with no bot token. This door has its own limits:
      // a confirmed flag, per-IP caps, a link cap, no repeats.
      if (!allow(`enq-h:${ctx.ip}`, SUBMIT_LIMITS.hour, 3_600_000) || !allow(`enq-d:${ctx.ip}`, SUBMIT_LIMITS.day, 86_400_000)) {
        throw new UserError("Too many enquiries from this connection. Use the contact page instead: " + CONTACT.contact_page);
      }
      if ((message.match(/https?:\/\//g) ?? []).length > 3) throw new UserError("The message has too many links. Remove most of them and send again.");
      if (!ctx.userAgent) throw new UserError("Request rejected.");
      const key = `${email.toLowerCase()}|${message.slice(0, 80).toLowerCase()}`;
      const prev = recentEnquiries.get(key);
      if (prev && Date.now() - prev < 3_600_000) return { sent: true, duplicate: true, note: "This enquiry was already sent in the last hour. The team will reply by email." };

      const text = [message, country ? `Country/Region: ${country}` : "", "Source: MCP (sent by an AI assistant at the user's request)"].filter(Boolean).join("\n\n");
      const fields = [
        { objectTypeId: "0-1", name: "firstname", value: first },
        { objectTypeId: "0-1", name: "lastname", value: last },
        { objectTypeId: "0-1", name: "email", value: email },
        { objectTypeId: "0-1", name: "company", value: company },
        { objectTypeId: "0-1", name: "website_form_submission", value: text },
      ];
      let ok = false;
      try {
        const res = await fetch(HUBSPOT_SUBMIT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fields, context: { pageUri: `${SITE_URL}/api/mcp`, pageName: "OG Labs MCP" } }),
          signal: AbortSignal.timeout(10_000),
        });
        ok = res.ok;
        if (!ok) console.error("mcp: HubSpot rejected the enquiry", res.status);
      } catch (e) {
        console.error("mcp: HubSpot enquiry failed", e instanceof Error ? e.message : e);
      }
      if (!ok) throw new UserError("The enquiry could not be delivered right now. Please use " + CONTACT.contact_page + " instead.");
      recentEnquiries.set(key, Date.now());
      if (recentEnquiries.size > 500) recentEnquiries.clear();
      return { sent: true, note: "Delivered to the OG Labs team, who reply by email.", book_a_consultation: CONTACT.book_a_consultation };
    },
  },
];

export async function callTool(name: string, args: Args, ctx: ToolContext): Promise<ToolResult> {
  const tool = TOOLS.find((t) => t.name === name)!;
  try {
    const out = await tool.run(args, ctx);
    return { content: [{ type: "text", text: JSON.stringify(out, null, 2) }], structuredContent: out };
  } catch (e) {
    if (e instanceof UserError) return { content: [{ type: "text", text: e.message }], isError: true };
    console.error(`mcp: ${name} failed`, e instanceof Error ? e.message : e);
    return { content: [{ type: "text", text: "Something went wrong on our side. Try again, or use " + CONTACT.contact_page }], isError: true };
  }
}
