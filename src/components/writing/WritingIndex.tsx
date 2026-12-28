import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { writing } from "@/content";
import type { Article } from "@/lib/writing";
import { ArticleMeta } from "./ArticleMeta";

export function WritingIndex({ articles }: { articles: Article[] }) {
  return (
    <div className="container writing">
      <Reveal as="header" y="0.25rem" duration={1000}>
        <p className="eyebrow">{writing.eyebrow}</p>
        <h1>{writing.title}</h1>
      </Reveal>
      <div className="writing__list">
        {articles.length === 0 && <p className="writing__empty">{writing.empty}</p>}
        {articles.map((a) => (
          <article key={a.slug} className="writing__item">
            <ArticleMeta article={a} className="mono writing__meta" />
            <h2>
              <Link href={a.href}>{a.title}</Link>
            </h2>
            <p className="writing__summary">{a.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
