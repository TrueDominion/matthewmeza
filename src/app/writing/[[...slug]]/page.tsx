import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/writing/ArticlePage";
import { WritingIndex } from "@/components/writing/WritingIndex";
import { site, writing } from "@/content";
import { getArticles } from "@/lib/writing";

/**
 * /writing/ and /writing/<slug>/ share one optional catch-all route. A plain
 * [slug] route fails the static export when there are no articles, because
 * Next.js requires at least one path. Here /writing/ is always that path.
 */
type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] as string[] }, ...getArticles().map((a) => ({ slug: [a.slug] }))];
}

async function load({ params }: Props) {
  const { slug = [] } = await params;
  const articles = getArticles();
  if (!slug.length) return { articles, index: -1 };
  const index = articles.findIndex((a) => a.slug === slug[0]);
  if (index === -1 || slug.length > 1) notFound();
  return { articles, index };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { articles, index } = await load(props);
  const article = articles[index];
  const { title, description, href, card } = article
    ? { ...article, description: article.summary, card: `/images/og/writing/${article.slug}.png` }
    : { ...writing, card: "/images/og/writing.png" };
  const images = [{ url: card, width: 1200, height: 630, alt: title }];

  return {
    title,
    description,
    alternates: { canonical: href },
    ...(article && { authors: [{ name: site.name, url: `${site.url}/about/` }] }),
    openGraph: {
      ...(article
        ? { type: "article", publishedTime: article.date, authors: [`${site.url}/about/`] }
        : { type: "website" }),
      url: href,
      siteName: site.name,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function WritingPage(props: Props) {
  const { articles, index } = await load(props);
  if (index === -1) return <WritingIndex articles={articles} />;
  // Newest first, so the next article is the one before this in the list.
  return <ArticlePage article={articles[index]} next={articles[index - 1]} previous={articles[index + 1]} />;
}
