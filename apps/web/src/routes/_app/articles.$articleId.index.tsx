import type { ArticleView } from "@stella/shared/articles/article-api";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArticleReport } from "@/components/learner/articles/ArticleReport";
import { ARTICLE_OPENED } from "@/hooks/useArticleUnreadCount";
import { ArticleQuiz } from "@/components/learner/articles/ArticleQuiz";
import { ExplanationMarkdown } from "@/components/learner/ExplanationMarkdown";
import { InlineMarkdown } from "@/components/learner/InlineMarkdown";
import { useAppShell } from "@/components/shell/app-shell-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ApiClientError } from "@/lib/api-client";
import { fetchArticle } from "@/lib/articles-api";
import { articleStatusLabel, formatArticleDate } from "@/lib/articles-view";

export const Route = createFileRoute("/_app/articles/$articleId/")({ component: ArticlePage });

function ArticlePage() {
  const { articleId } = Route.useParams();
  return <Article key={articleId} articleId={articleId} />;
}

function Article({ articleId }: { articleId: string }) {
  const { backendEnabled } = useAppShell();
  const [view, setView] = useState<ArticleView | null>(null);
  const [error, setError] = useState<"missing" | "failed" | null>(null);
  const [quiz, setQuiz] = useState(false);
  const [reload, setReload] = useState(0);

  // biome-ignore lint/correctness/useExhaustiveDependencies: 更新された記事を同じ URL で取り直す。
  useEffect(() => {
    if (!backendEnabled) return;
    const controller = new AbortController();
    void fetchArticle(articleId, controller.signal).then(
      (article) => {
        if (controller.signal.aborted) return;
        setView(article);
        // 取得で閲覧が記録されるので、サイドバーの未読の数を取り直す。
        window.dispatchEvent(new Event(ARTICLE_OPENED));
      },
      (error) => {
        if (controller.signal.aborted) return;
        setError(error instanceof ApiClientError && error.status === 404 ? "missing" : "failed");
      },
    );
    return () => controller.abort();
  }, [articleId, backendEnabled, reload]);

  function openAgain() {
    setView(null);
    setQuiz(false);
    setReload((previous) => previous + 1);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link to="/articles" className="text-sm text-brand underline">
        記事一覧に戻る
      </Link>
      {view?.isAuthor && (
        <div className="flex flex-wrap items-center gap-3 rounded-md border border-border bg-sunken p-3 text-sm">
          <Badge>{articleStatusLabel[view.status]}</Badge>
          <p className="min-w-0 flex-1">
            あなたの記事です。クイズは試しに解けますが、記録されません。
          </p>
          <Button size="sm" variant="outline" asChild>
            <Link to="/articles/$articleId/edit" params={{ articleId }}>
              編集する
            </Link>
          </Button>
        </div>
      )}
      {error === "missing" || !backendEnabled ? (
        <p role="alert">記事が見つかりません</p>
      ) : error === "failed" ? (
        <p role="alert">記事を読み込めませんでした</p>
      ) : !view ? (
        <p role="status" className="text-sm text-ink-3">
          記事を読み込んでいます
        </p>
      ) : (
        <>
          <header className="space-y-2 break-words">
            <h1 className="text-2xl font-bold">{view.title}</h1>
            <p className="text-sm text-ink-3">
              {view.authorName ? `${view.authorName} ・ ` : ""}
              {view.publishedAt ? (
                <>
                  公開日{" "}
                  <time dateTime={view.publishedAt}>{formatArticleDate(view.publishedAt)}</time>
                </>
              ) : (
                "未公開"
              )}
            </p>
            {view.tags.length > 0 && (
              <ul aria-label="タグ" className="flex flex-wrap gap-1">
                {view.tags.map((tag) => (
                  <li key={tag}>
                    <Badge>{tag}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </header>
          {quiz && view.questions.length > 0 ? (
            <ArticleQuiz view={view} onReload={openAgain} onMissing={() => setError("missing")} />
          ) : (
            <>
              <section className="space-y-2 rounded-xl border border-border bg-card p-4 sm:p-5">
                <h2 className="font-semibold">要点</h2>
                <ul className="list-disc space-y-1 break-words pl-5">
                  {[...new Set(view.keyPoints)].map((point) => (
                    <li key={point}>
                      <InlineMarkdown>{point}</InlineMarkdown>
                    </li>
                  ))}
                </ul>
              </section>
              <ExplanationMarkdown bookContent>{view.body}</ExplanationMarkdown>
              {view.questions.length > 0 ? (
                <Button variant="primary" onClick={() => setQuiz(true)}>
                  クイズに進む
                </Button>
              ) : (
                <p className="text-sm text-ink-3">問題はまだありません</p>
              )}
            </>
          )}
          {!view.isAuthor && view.status === "published" && (
            <ArticleReport
              articleId={articleId}
              reported={view.reported}
              onReported={() => setView((previous) => previous && { ...previous, reported: true })}
            />
          )}
        </>
      )}
    </div>
  );
}
