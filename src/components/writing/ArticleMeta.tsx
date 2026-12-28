import { writing } from "@/content";
import { formatDate, type Article } from "@/lib/writing";

/** Date and lever, e.g. "27 December 2026 · People". */
export function ArticleMeta({ article, className }: { article: Article; className: string }) {
  return (
    <p className={className}>
      <span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        <span aria-hidden="true"> · </span>
        <span className="sr-only">, {writing.leverLabel}: </span>
        {writing.levers[article.lever]}
      </span>
    </p>
  );
}
