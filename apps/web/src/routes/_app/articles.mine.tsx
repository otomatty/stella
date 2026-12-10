import {
  ARTICLE_AUTHOR_LIMITS,
  type ArticleStatus,
  type AuthorArticleSummary,
} from "@stella/shared/articles/article-api";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAppShell } from "@/components/shell/app-shell-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { listArticleAudienceGroups, listMyArticles } from "@/lib/articles-api";
import { articleStatusLabel, formatArticleDate } from "@/lib/articles-view";

export const Route = createFileRoute("/_app/articles/mine")({ component: MyArticlesPage });

const SECTIONS: { status: ArticleStatus; title: string }[] = [
  { status: "draft", title: "下書き" },
  { status: "published", title: "公開中" },
  { status: "withdrawn", title: "取り下げ" },
];

function MyArticlesPage() {
  const { backendEnabled } = useAppShell();
  const [articles, setArticles] = useState<AuthorArticleSummary[] | null>(null);
  const [groupNames, setGroupNames] = useState<Map<string, string>>(new Map());
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!backendEnabled) return;
    const controller = new AbortController();
    const { signal } = controller;
    void listMyArticles(signal).then(
      (data) => {
        if (!signal.aborted) setArticles(data);
      },
      () => {
        if (!signal.aborted) setFailed(true);
      },
    );
    // グループ名は補助。取れなくても一覧は出す。
    void listArticleAudienceGroups(signal).then(
      (data) => {
        if (!signal.aborted) setGroupNames(new Map(data.map(({ id, name }) => [id, name])));
      },
      () => undefined,
    );
    return () => controller.abort();
  }, [backendEnabled]);

  const unpublished = (articles ?? []).filter(({ status }) => status !== "published").length;
  const atLimit = unpublished >= ARTICLE_AUTHOR_LIMITS.maxUnpublished;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">自分の記事</h1>
        <div className="flex items-center gap-3">
          <Link to="/articles" className="text-sm text-brand underline">
            記事一覧
          </Link>
          {atLimit ? (
            <Button variant="primary" disabled>
              記事を書く
            </Button>
          ) : (
            <Button variant="primary" asChild>
              <Link to="/articles/new">記事を書く</Link>
            </Button>
          )}
        </div>
      </div>
      {atLimit && (
        <p role="status" className="text-sm text-warning">
          下書きと取り下げの記事は合わせて {ARTICLE_AUTHOR_LIMITS.maxUnpublished}{" "}
          本までです。不要な記事を削除してから書いてください。
        </p>
      )}
      {failed ? (
        <p role="alert">記事を読み込めませんでした</p>
      ) : !backendEnabled || articles?.length === 0 ? (
        <p className="text-sm text-ink-3">まだ記事がありません</p>
      ) : articles === null ? (
        <p role="status" className="text-sm text-ink-3">
          記事を読み込んでいます
        </p>
      ) : (
        SECTIONS.map(({ status, title }) => {
          const items = articles.filter((article) => article.status === status);
          if (items.length === 0) return null;
          return (
            <section key={status} className="space-y-2">
              <h2 className="font-semibold">
                {title} ({items.length})
              </h2>
              <ul className="space-y-2">
                {items.map((article) => (
                  <li key={article.id}>
                    <Link
                      to="/articles/$articleId/edit"
                      params={{ articleId: article.id }}
                      className="block space-y-1 break-words rounded-xl border border-border bg-card p-4 hover:border-brand focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="min-w-0 font-semibold">{article.title}</h3>
                        <Badge variant={status === "published" ? "success" : "default"}>
                          {articleStatusLabel[status]}
                        </Badge>
                      </div>
                      <p className="text-xs text-ink-3">
                        公開範囲 {audienceLabel(article, groupNames)} ・ 更新{" "}
                        <time dateTime={article.updatedAt}>
                          {formatArticleDate(article.updatedAt)}
                        </time>
                      </p>
                      {article.withdrawnByAdmin && (
                        <p className="text-sm text-danger">
                          管理者が取り下げました
                          {article.withdrawReason ? `: ${article.withdrawReason}` : ""}
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}

function audienceLabel(article: AuthorArticleSummary, names: Map<string, string>): string {
  if (article.audience === "app") return "全体";
  if (article.groupIds.length === 0) return "グループ (未選択)";
  return article.groupIds.map((id) => names.get(id) ?? "選べなくなったグループ").join("、");
}
