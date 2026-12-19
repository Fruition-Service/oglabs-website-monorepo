import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Page from "@/components/shell/Page";
import PostView from "@/components/blog/PostView";
import { PageSchema } from "@/components/seo/JsonLd";
import { getMorePosts, getPost, getPosts } from "@/lib/blog";
import { blogPosting } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

// "<title> | OG Labs" while that fits in 60 characters; longer post titles stand alone rather than
// being cut off in results.
const postTitle = (title: string) => (title.length + 10 <= 60 ? `${title} | OG Labs` : title);

// Every known post is prerendered; a post published in HubSpot after the build renders on first
// request and is then cached. Pages (and the HubSpot fetch behind them) refresh every 5 minutes.
export const revalidate = 300;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  // Never Framer's leftover "- Cypher - AI-Powered Solutions…" suffix.
  return pageMetadata({
    title: postTitle(post.title),
    description: post.description,
    path: `/blogs/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    image: post.cover ? { url: post.cover, alt: post.coverAlt || post.title } : undefined,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const more = await getMorePosts(post);
  return (
    <Page footer="compact">
      <PageSchema
        path={`/blogs/${post.slug}`}
        name={postTitle(post.title)}
        crumb={post.title}
        description={post.description}
        trail={[{ name: "Blog", path: "/blogs" }, { name: post.title, path: `/blogs/${post.slug}` }]}
        extra={[blogPosting(post)]}
      />
      <PostView post={post} more={more} />
    </Page>
  );
}
