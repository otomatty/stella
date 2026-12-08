import { Link } from "@tanstack/react-router";
import { srsSourceLabel } from "@stella/shared/srs/source";
import type { SrsQuestionSource } from "@stella/shared/srs/types";
import { srsReviewTarget } from "@/lib/srs-source-link";

/** 問題の出どころの 1 行 (ステージ名 / 本: 〈書名〉 第 n 章 / 記事: 〈題〉)。 */
export function SrsSourceLine({ source }: { source: SrsQuestionSource | undefined }) {
  if (!source) return null;
  return (
    <span data-testid="srs-source" className="text-xs text-muted-foreground">
      {srsSourceLabel(source)}
    </span>
  );
}

/** 本の章・記事の問題を見直すリンク。ステージの問題では何も出さない (教材のリンクを使う)。 */
export function SrsSourceReviewLink({
  source,
  newTab = false,
  className = "text-primary underline underline-offset-4",
}: {
  source: SrsQuestionSource | undefined;
  newTab?: boolean;
  className?: string;
}) {
  const target = srsReviewTarget(source);
  if (!target) return null;
  const tab = newTab ? { target: "_blank", rel: "noreferrer" } : {};
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      {target.kind === "book" ? (
        <Link
          className={className}
          to="/books/$bookId/$chapterId"
          params={{ bookId: target.bookId, chapterId: target.chapterId }}
          {...tab}
        >
          {target.label}
        </Link>
      ) : (
        <Link
          className={className}
          to="/articles/$articleId"
          params={{ articleId: target.articleId }}
          {...tab}
        >
          {target.label}
        </Link>
      )}
      {target.page ? <span className="text-sm">p. {target.page}</span> : null}
    </span>
  );
}
