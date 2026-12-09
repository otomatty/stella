import type { AdminArticleSummary, ArticleStatus } from "@stella/shared/articles/article-api";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ArticleImport } from "@/components/admin/articles/ArticleImport";
import { useAppShell } from "@/components/shell/app-shell-context";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ApiClientError } from "@/lib/api-client";
import { deleteArticle, listAdminArticles, setArticleStatus } from "@/lib/articles-api";
import {
  articleStatusAction,
  articleStatusLabel,
  articleStatusTargets,
  formatArticleDate,
} from "@/lib/articles-view";

export const Route = createFileRoute("/_app/admin/articles")({ component: AdminArticlesPage });

function AdminArticlesPage() {
  const { openArticleAsLearner } = useAppShell();
  const [articles, setArticles] = useState<AdminArticleSummary[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [remove, setRemove] = useState<AdminArticleSummary | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);
  const deleteTrigger = useRef<HTMLButtonElement | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!loading) return;
    const controller = new AbortController();
    void listAdminArticles(controller.signal).then(
      (data) => {
        if (controller.signal.aborted) return;
        setArticles(data);
        setLoading(false);
      },
      () => {
        if (controller.signal.aborted) return;
        setLoadFailed(true);
        setLoading(false);
      },
    );
    return () => controller.abort();
  }, [loading]);
  useEffect(() => () => request.current?.abort(), []);

  function reloadList() {
    setLoading(true);
    setLoadFailed(false);
  }

  async function changeArticle(id: string, status?: ArticleStatus) {
    if (request.current || loading) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setDeleteError(null);
    try {
      if (status) {
        const updated = await setArticleStatus(id, status, controller.signal);
        if (!controller.signal.aborted) {
          setArticles((previous) => [
            updated,
            ...(previous ?? []).filter((item) => item.id !== id),
          ]);
          toast.success(`記事の状態を「${articleStatusLabel[updated.status]}」に変更しました`);
        }
      } else {
        await deleteArticle(id, controller.signal);
        if (!controller.signal.aborted) {
          setArticles((previous) => (previous ?? []).filter((item) => item.id !== id));
          setRemove(null);
          toast.success("記事を削除しました");
        }
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      const missing = error instanceof ApiClientError && error.status === 404;
      if (status) {
        toast.error(missing ? "記事が見つかりません" : "記事の状態を変更できませんでした");
        if (missing) reloadList();
      } else if (missing) {
        setRemove(null);
        toast.error("記事が見つかりません");
        reloadList();
      } else {
        setDeleteError("記事を削除できませんでした");
      }
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  const busy = loading || pending;
  return (
    <>
      <ArticleImport
        disabled={busy || remove !== null}
        onImported={() => {
          toast.success("記事を取り込みました");
          reloadList();
        }}
      >
        {(chooseFile) => (
          <div className="mx-auto max-w-6xl space-y-5">
            <header className="flex flex-wrap items-center justify-between gap-3">
              <h1 ref={heading} tabIndex={-1} className="text-2xl font-bold">
                記事
              </h1>
              <Button disabled={busy} onClick={chooseFile}>
                ファイルを選ぶ
              </Button>
            </header>
            <p className="text-sm text-ink-3">
              .stellaarticle.json ファイルを選ぶか、このページにドロップしてください。
            </p>
            {loadFailed && (
              <div className="flex flex-wrap items-center gap-2">
                <p role="alert">記事の一覧を読み込めませんでした</p>
                <Button size="sm" onClick={reloadList} disabled={busy}>
                  読み直す
                </Button>
              </div>
            )}
            {loading && (
              <p role="status" className="text-sm text-ink-3">
                記事を読み込んでいます
              </p>
            )}
            {!loading && !loadFailed && articles?.length === 0 && (
              <p className="text-sm text-ink-3">まだ記事はありません</p>
            )}
            {articles && articles.length > 0 && (
              <ul aria-label="記事一覧" className="space-y-3">
                {articles.map((article) => (
                  <li
                    key={article.id}
                    className="space-y-3 break-words rounded-xl border border-border bg-card p-4"
                  >
                    <div className="flex flex-wrap items-start gap-2">
                      <h2 className="min-w-0 font-semibold">{article.title}</h2>
                      <Badge variant={article.status === "published" ? "success" : "default"}>
                        {articleStatusLabel[article.status]}
                      </Badge>
                    </div>
                    {article.tags.length > 0 && (
                      <ul aria-label="タグ" className="flex flex-wrap gap-1">
                        {article.tags.map((tag) => (
                          <li key={tag}>
                            <Badge>{tag}</Badge>
                          </li>
                        ))}
                      </ul>
                    )}
                    <dl className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3 lg:grid-cols-6">
                      <div>
                        <dt className="text-ink-3">問題数</dt>
                        <dd>{article.questionCount} 問</dd>
                      </div>
                      <div>
                        <dt className="text-ink-3">取り込み回数</dt>
                        <dd>{article.revision} 回</dd>
                      </div>
                      <div>
                        <dt className="text-ink-3">公開日</dt>
                        <dd>
                          {article.publishedAt ? (
                            <time dateTime={article.publishedAt}>
                              {formatArticleDate(article.publishedAt)}
                            </time>
                          ) : (
                            "—"
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-ink-3">更新日</dt>
                        <dd>
                          <time dateTime={article.updatedAt}>
                            {formatArticleDate(article.updatedAt)}
                          </time>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-ink-3">開いた受講者</dt>
                        <dd>{article.learnerCount.opened} 人</dd>
                      </div>
                      <div>
                        <dt className="text-ink-3">合格した受講者</dt>
                        <dd>{article.learnerCount.passed} 人</dd>
                      </div>
                    </dl>
                    <div className="flex flex-wrap gap-2">
                      {articleStatusTargets[article.status].map((target) => (
                        <Button
                          key={target}
                          size="sm"
                          variant={target === "published" ? "primary" : "outline"}
                          disabled={busy || loadFailed}
                          onClick={() => void changeArticle(article.id, target)}
                        >
                          {articleStatusAction[target]}
                        </Button>
                      ))}
                      {article.status === "published" && (
                        <Button
                          size="sm"
                          disabled={busy || loadFailed}
                          onClick={() => openArticleAsLearner(article.id)}
                        >
                          受講者の画面で見る
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={busy || loadFailed}
                        onClick={(event) => {
                          deleteTrigger.current = event.currentTarget;
                          setDeleteError(null);
                          setRemove(article);
                        }}
                      >
                        削除
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </ArticleImport>
      <Dialog
        open={remove !== null}
        onOpenChange={(open) => {
          if (!open && !pending) setRemove(null);
        }}
      >
        <DialogContent
          className="max-w-lg overflow-y-auto"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const trigger = deleteTrigger.current;
            if (trigger?.isConnected && !trigger.disabled) trigger.focus();
            else heading.current?.focus();
          }}
        >
          <DialogHeader>
            <DialogTitle>記事を削除しますか？</DialogTitle>
            <DialogDescription className="break-words">
              「{remove?.title}」を削除します。この記事の進み具合と受験記録も消えます。
            </DialogDescription>
          </DialogHeader>
          {deleteError && (
            <p role="alert" className="px-6 text-sm text-danger">
              {deleteError}
            </p>
          )}
          <DialogFooter>
            <Button variant="outline" disabled={pending} onClick={() => setRemove(null)}>
              キャンセル
            </Button>
            <Button
              variant="destructive"
              disabled={pending}
              onClick={() => {
                if (remove) void changeArticle(remove.id);
              }}
            >
              {pending ? "削除中" : "削除する"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
