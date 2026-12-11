import Button from "@/components/ui/Button";
import { WordsAppear } from "@/components/home/Appear";
import { FaqList } from "@/components/home/faq/FaqAccordions";
import home from "@/components/home/Faq.module.css";
import JsonLd from "@/components/seo/JsonLd";
import { faqPage, graph } from "@/lib/schema";
import type { FaqItem, Txt } from "./types";

const plain = (t: Txt) => (typeof t === "string" ? t : t.text);

// FAQ block of the service, industry and region pages, in the home page's FAQ format: the heading
// (last word in grey) with the "Ask a question" button on the left, the accordions on the right.
// Shares the home section's CSS (components/home/Faq.module.css) and its Accordion. Also emits the
// FAQPage JSON-LD from the same items (FAQ rich results are retired, but Bing and AI answers read it).
export default function FaqSection({ title, items }: { title: string; items: FaqItem[] }) {
  const qa = items.map((it) => ({ q: plain(it.q), a: plain(it.a) }));
  const words = title.trim().split(" ");
  const last = words.pop() ?? "";
  return (
    <section className={home.section} data-section="FAQ">
      <JsonLd data={graph(faqPage(qa))} />
      <div className={home.container}>
        <div className={home.heading}>
          <div className={home.title}>
            <WordsAppear
              as="h2"
              className={`p-1o4nxrd ${home.h2}`}
              runs={[
                ...(words.length ? [{ text: words.join(" ") }] : []),
                { text: last, style: { color: "var(--token-ead00dcb-2b22-4edd-af15-9859b50e46de, rgba(0, 0, 0, 0.64))" } },
              ]}
            />
          </div>
          <div className={home.button}>
            <Button
              variant={{ desktop: "Base", tablet: "Base Mobile", phone: "Base Mobile" }}
              text="Ask a question"
              href="/contact"
              icon
            />
          </div>
        </div>
        <div className={home.faq}>
          <FaqList items={qa} />
        </div>
      </div>
    </section>
  );
}
