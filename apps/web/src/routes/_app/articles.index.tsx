import type { ArticleSummary } from "@stella/shared/articles/article-api";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAppShell } from "@/components/shell/app-shell-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { listArticles } from "@/lib/articles-api";
import {
  articleProgressLabel,
  articleTags,
  filterArticles,
  formatArticleDate,
} from "@/lib/articles-view";

export const Route = createFileRoute("/_app/articles/")({ component: ArticlesPage });

function ArticlesPage() {
  const { backendEnabled } = useAppShell();
  const [articles, setArticles] = useState<ArticleSummary[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [tag, setTag] = useState<string | null>(null);

  useEffect(() => {
    if (!backendEnabled) return;
    const controller = new AbortController();
    void listArticles(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setArticles(data);
      },
      () => {
        if (!controller.signal.aborted) setFailed(true);
      },
    );
    return () => controller.abort();
  }, [backendEnabled]);

  const tags = articleTags(articles ?? []);

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">記事</h1>
        {backendEnabled && (
          <div className="flex items-center gap-3">
            <Link to="/articles/mine" className="text-sm text-brand underline">
              自分の記事
            </Link>
            <Button variant="primary" asChild>
              <Link to="/articles/new">記事を書く</Link>
            </Button>
          </div>
        )}
      </div>
      {tags.length > 0 && (
        <fieldset aria-label="タグで絞り込む" className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={tag === null ? "primary" : "outline"}
            aria-pressed={tag === null}
            onClick={() => setTag(null)}
          >
            すべて
          </Button>
          {tags.map((item) => (
            <Button
              key={item}
              size="sm"
              variant={tag === item ? "primary" : "outline"}
              aria-pressed={tag === item}
              onClick={() => setTag(item)}
            >
              {item}
            </Button>
          ))}
        </fieldset>
      )}
      {failed ? (
        <p role="alert">記事を読み込めませんでした</p>
      ) : !backendEnabled || articles?.length === 0 ? (
        <p className="text-sm text-ink-3">まだ記事はありません</p>
      ) : articles === null ? (
        <p role="status" className="text-sm text-ink-3">
          記事を読み込んでいます
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {filterArticles(articles, tag).map((article) => (
            <li key={article.id} className="min-w-0">
              <Link
                to="/articles/$articleId"
                params={{ articleId: article.id }}
                className="block h-full space-y-2 break-words rounded-xl border border-border bg-card p-4 hover:border-brand focus-visible:outline-2 focus-visible:outline-brand"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="min-w-0 font-semibold">{article.title}</h2>
                  <div className="flex flex-wrap items-center gap-1">
                    {article.isNew ? <Badge>新着</Badge> : null}
                    <Badge variant={article.progress.status === "passed" ? "success" : "default"}>
                      {articleProgressLabel[article.progress.status]}
                    </Badge>
                  </div>
                </div>
                <p className="text-sm">{article.summary}</p>
                <p className="text-xs text-ink-3">
                  {article.authorName ? `${article.authorName} ・ ` : ""}公開日{" "}
                  <time dateTime={article.publishedAt}>
                    {formatArticleDate(article.publishedAt)}
                  </time>
                </p>
                {article.tags.length > 0 && (
                  <ul aria-label="タグ" className="flex flex-wrap gap-1">
                    {article.tags.map((item) => (
                      <li key={item}>
                        <Badge>{item}</Badge>
                      </li>
                    ))}
                  </ul>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
