import type { Metadata } from "next";
import Page from "@/components/shell/Page";
import BlogListing from "@/components/blog/BlogListing";
import { PageSchema } from "@/components/seo/JsonLd";
import { getListing } from "@/lib/blog";
import { itemList } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const TITLE = "HubSpot, ClickUp & AI Automation Blog | OG Labs";
const DESCRIPTION =
  "Practical guides and case studies on HubSpot, ClickUp, AI automation and digital transformation for growing SMBs across Australia, NZ and Southeast Asia.";

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/blogs" });

// New HubSpot posts appear within 5 minutes without a redeploy (the HubSpot fetch is cached 300s).
export const revalidate = 300;

// Framer route /blogs.
export default async function BlogsPage() {
  const { featured, rest } = await getListing();
  return (
    <Page footer="compact">
      <PageSchema
        path="/blogs"
        name={TITLE}
        crumb="Blog"
        description={DESCRIPTION}
        type="CollectionPage"
        extra={[itemList([...(featured ? [featured] : []), ...rest].map((p) => ({ name: p.title, path: `/blogs/${p.slug}` })), "/blogs")]}
      />
      <BlogListing featured={featured} posts={rest} />
    </Page>
  );
}
