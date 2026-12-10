import type { AdminArticleSummary } from "@stella/shared/articles/article-api";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { AdminArticleDialog } from "@/components/staff/AdminArticleDialog";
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
import { ARTICLE_REPORTS_CHANGED } from "@/hooks/useArticleReportCount";
import { deleteArticle, listAdminArticles } from "@/lib/articles-api";
import { articleAudienceLabel, articleStatusLabel, formatArticleDate } from "@/lib/articles-view";

export const Route = createFileRoute("/_app/admin/articles")({ component: AdminArticlesPage });

function AdminArticlesPage() {
  const { openArticleAsLearner } = useAppShell();
  const [articles, setArticles] = useState<AdminArticleSummary[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [pending, setPending] = useState(false);
  const [detail, setDetail] = useState<AdminArticleSummary | null>(null);
  const [remove, setRemove] = useState<AdminArticleSummary | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);
  const deleteTrigger = useRef<HTMLButtonElement | null>(null);
  const detailTrigger = useRef<HTMLButtonElement | null>(null);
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

  function notifyReportsChanged() {
    window.dispatchEvent(new Event(ARTICLE_REPORTS_CHANGED));
  }

  async function removeArticle(id: string) {
    if (request.current || loading) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setDeleteError(null);
    try {
      await deleteArticle(id, controller.signal);
      if (!controller.signal.aborted) {
        setArticles((previous) => (previous ?? []).filter((item) => item.id !== id));
        setRemove(null);
        toast.success("記事を削除しました");
        notifyReportsChanged();
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      if (error instanceof ApiClientError && error.status === 404) {
        setRemove(null);
        toast.error("記事が見つかりません");
        reloadList();
        notifyReportsChanged();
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
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <h1 ref={heading} tabIndex={-1} className="text-2xl font-bold">
            記事
          </h1>
          <Button asChild>
            <Link to="/articles/new">記事を書く</Link>
          </Button>
        </header>
        <p className="text-sm text-ink-3">記事は受講者の画面の「記事を書く」から書けます。</p>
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
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table aria-label="記事一覧" className="w-full min-w-[56rem] text-sm">
              <thead className="text-left text-ink-3">
                <tr>
                  <th scope="col" className="p-3 font-medium">
                    題
                  </th>
                  <th scope="col" className="p-3 font-medium">
                    作者
                  </th>
                  <th scope="col" className="p-3 font-medium">
                    状態
                  </th>
                  <th scope="col" className="p-3 font-medium">
                    公開範囲
                  </th>
                  <th scope="col" className="p-3 font-medium">
                    読んだ
                  </th>
                  <th scope="col" className="p-3 font-medium">
                    合格
                  </th>
                  <th scope="col" className="p-3 font-medium">
                    未解決の報告
                  </th>
                  <th scope="col" className="p-3 font-medium">
                    更新日
                  </th>
                </tr>
              </thead>
              <tbody>
                {articles.map((article) => (
                  <tr key={article.id} className="border-t border-border align-top">
                    <th scope="row" className="max-w-sm break-words p-3 text-left font-semibold">
                      <button
                        type="button"
                        className="text-left underline-offset-2 hover:underline focus-visible:underline"
                        onClick={(event) => {
                          detailTrigger.current = event.currentTarget;
                          setDetail(article);
                        }}
                      >
                        {article.title}
                      </button>
                    </th>
                    <td className="p-3">{article.authorName ?? "—"}</td>
                    <td className="p-3">
                      <Badge variant={article.status === "published" ? "success" : "default"}>
                        {articleStatusLabel[article.status]}
                      </Badge>
                    </td>
                    <td className="max-w-[12rem] break-words p-3">
                      {articleAudienceLabel(article.audience, article.groupNames)}
                    </td>
                    <td className="p-3">{article.learnerCount.opened} 人</td>
                    <td className="p-3">{article.learnerCount.passed} 人</td>
                    <td className="p-3">
                      {article.openReports > 0 ? (
                        <Badge variant="danger">{article.openReports} 件</Badge>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="p-3">
                      <time dateTime={article.updatedAt}>
                        {formatArticleDate(article.updatedAt)}
                      </time>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <AdminArticleDialog
        article={detail}
        returnFocusRef={detailTrigger}
        onClose={() => setDetail(null)}
        onChanged={(message) => {
          setDetail(null);
          if (message) toast.success(message);
          reloadList();
          notifyReportsChanged();
        }}
        onDelete={(article) => {
          deleteTrigger.current = detailTrigger.current;
          setDeleteError(null);
          setDetail(null);
          setRemove(article);
        }}
        onOpenAsLearner={openArticleAsLearner}
      />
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
                if (remove) void removeArticle(remove.id);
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
