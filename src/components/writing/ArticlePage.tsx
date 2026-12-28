import Link from "next/link";
import { LinkedIn } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { site, writing } from "@/content";
import type { Article } from "@/lib/writing";
import { ArticleMeta } from "./ArticleMeta";

function articleSchema(article: Article) {
  const url = `${site.url}${article.href}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.date,
    url,
    mainEntityOfPage: url,
    image: `${site.url}/images/og/writing/${article.slug}.png`,
    articleSection: writing.levers[article.lever],
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      url: `${site.url}/about/`,
      sameAs: [site.linkedin],
    },
  };
}

export function ArticlePage({ article, previous, next }: { article: Article; previous?: Article; next?: Article }) {
  return (
    <div className="container writing">
      <script
        type="application/ld+json"
        // Escaping < keeps article text from closing the script element.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(article)).replace(/</g, "\\u003c") }}
      />
      <article>
        {/* Only the heading reveals. The text is readable at once. */}
        <Reveal as="header" y="0.25rem" duration={1000}>
          <ArticleMeta article={article} className="eyebrow" />
          <h1 className="article__title">{article.title}</h1>
        </Reveal>
        <div className="article__body">
          {article.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <footer className="article__author">
          <p>
            {writing.author.before} <Link href="/about/">{site.name}</Link>, {writing.author.after}
          </p>
          <a className="btn btn--secondary btn--sm" href={site.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedIn size={16} /> LinkedIn
          </a>
        </footer>
      </article>

      {(previous || next) && (
        <nav className="pager" aria-label={writing.pager.label}>
          {previous && (
            <Link className="pager__link" href={previous.href} rel="prev">
              <span className="mono">{writing.pager.previous}</span>
              {previous.title}
            </Link>
          )}
          {next && (
            <Link className="pager__link pager__link--next" href={next.href} rel="next">
              <span className="mono">{writing.pager.next}</span>
              {next.title}
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
