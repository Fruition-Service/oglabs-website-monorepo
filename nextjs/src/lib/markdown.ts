import { NodeHtmlMarkdown } from "node-html-markdown";
import { SITE_URL as SITE_ORIGIN } from "./site";

// Turns a rendered page of this site into clean markdown for AI agents (the /<path>.md twins and
// Accept: text/markdown, see src/app/md and src/proxy.ts). Navigation, footer, forms, buttons,
// scripts and decorative images are dropped; FAQ answers, which the accordions only mount when
// opened, are filled back in from the page's FAQPage JSON-LD.

const DROP = ["script", "style", "svg", "noscript", "nav", "footer", "template", "iframe", "form", "button", "select", "textarea", "video"];

const nhm = new NodeHtmlMarkdown({ ignore: ["img"], maxConsecutiveNewlines: 2, bulletMarker: "-" });

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

function meta(html: string, re: RegExp): string | undefined {
  const m = html.match(re);
  return m ? decode(m[1]).trim() : undefined;
}

type QA = { q: string; a: string };

function faqFromJsonLd(html: string): QA[] {
  const out: QA[] = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const doc = JSON.parse(m[1]);
      const nodes: Record<string, unknown>[] = doc["@graph"] ?? [doc];
      for (const n of nodes) {
        if (n["@type"] !== "FAQPage") continue;
        for (const q of (n.mainEntity as { name: string; acceptedAnswer: { text: string } }[]) ?? []) out.push({ q: q.name, a: q.acceptedAnswer.text });
      }
    } catch {
      // Not ours or not valid: skip.
    }
  }
  return out;
}

export function htmlToMarkdown(html: string, url: string): string {
  const title = meta(html, /<title>([^<]*)<\/title>/);
  const description = meta(html, /<meta name="description" content="([^"]*)"/);
  const faq = faqFromJsonLd(html);

  let body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/) ?? [, html])[1] ?? "";
  for (const tag of DROP) body = body.replace(new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`, "gi"), "");

  let md = nhm.translate(body);
  // Buttons and animated links render their label twice (for the hover roll): "[Book a callBook a call](…)".
  md = md.replace(/\[([^\]\n]+?)\1\]/g, "[$1]");
  // Escaped list numbers from step cards ("1\. Discovery") read better plain.
  md = md.replace(/^(\d+)\\\. /gm, "$1. ");
  // Site-relative links become absolute so the markdown stands on its own.
  md = md.replace(/\]\(\//g, `](${SITE_ORIGIN}/`);

  if (faq.length) {
    const lines = md.split("\n");
    const missing: QA[] = [];
    for (const { q, a } of faq) {
      const i = lines.findIndex((l) => l.trim() === q.trim());
      if (i >= 0) lines[i] = `### ${q}\n\n${a}`;
      else missing.push({ q, a });
    }
    md = lines.join("\n");
    if (missing.length) md += `\n\n## FAQs\n\n${missing.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}`;
  }

  const head = [title && `title: ${title}`, description && `description: ${description}`, `url: ${url}`].filter(Boolean).join("\n");
  return `---\n${head}\n---\n\n${md.replace(/\n{3,}/g, "\n\n").trim()}\n`;
}

export function notFoundMarkdown(url: string, site: string): string {
  return `# Page not found\n\nThere is no page at ${url}.\n\n- Home: ${site}/\n- Every page: ${site}/sitemap.xml\n- Site summary for agents: ${site}/llms.txt\n`;
}
