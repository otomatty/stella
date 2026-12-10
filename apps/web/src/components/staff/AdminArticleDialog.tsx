import {
  type AdminArticleDetail,
  type AdminArticleSummary,
  ARTICLE_REPORT_REASON_MAX,
} from "@stella/shared/articles/article-api";
import { type RefObject, useEffect, useRef, useState } from "react";
import { ExplanationMarkdown } from "@/components/learner/ExplanationMarkdown";
import { InlineMarkdown } from "@/components/learner/InlineMarkdown";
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
import { Textarea } from "@/components/ui/textarea";
import { ApiClientError } from "@/lib/api-client";
import { getAdminArticle, resolveArticleReports, withdrawArticle } from "@/lib/articles-api";
import { articleAudienceLabel, articleStatusLabel, formatArticleDate } from "@/lib/articles-view";

/** 管理者が記事を状態・公開範囲を問わず読み、取り下げ・報告の解決・削除を行う。 */
export function AdminArticleDialog({
  article,
  onClose,
  onChanged,
  onDelete,
  onOpenAsLearner,
  returnFocusRef,
}: {
  article: AdminArticleSummary | null;
  onClose: () => void;
  /** 取り下げ・報告の解決のあと。一覧を取り直す。 */
  onChanged: (message: string) => void;
  onDelete: (article: AdminArticleSummary) => void;
  onOpenAsLearner: (id: string) => void;
  /** 閉じたときにフォーカスを戻す、一覧の記事名のボタン。 */
  returnFocusRef?: RefObject<HTMLElement | null>;
}) {
  const [detail, setDetail] = useState<AdminArticleDetail | null>(null);
  const [failed, setFailed] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [reason, setReason] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);
  const id = article?.id ?? null;

  useEffect(() => {
    setDetail(null);
    setFailed(false);
    setWithdrawing(false);
    setReason("");
    setError(null);
    if (!id) return;
    const controller = new AbortController();
    void getAdminArticle(id, controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setDetail(data);
      },
      () => {
        if (!controller.signal.aborted) setFailed(true);
      },
    );
    return () => controller.abort();
  }, [id]);
  useEffect(() => () => request.current?.abort(), []);

  const reasonLength = [...reason.trim()].length;
  const reasonValid = reasonLength >= 1 && reasonLength <= ARTICLE_REPORT_REASON_MAX;
  const openReports = detail?.reports.filter((report) => !report.resolvedAt).length ?? 0;

  async function run(kind: "withdraw" | "resolve") {
    if (!id || pending) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setError(null);
    try {
      if (kind === "withdraw") await withdrawArticle(id, reason.trim(), controller.signal);
      else await resolveArticleReports(id, controller.signal);
      if (controller.signal.aborted) return;
      onChanged(kind === "withdraw" ? "記事を取り下げました" : "報告を問題なしとして閉じました");
    } catch (failure) {
      if (controller.signal.aborted) return;
      if (failure instanceof ApiClientError && (failure.status === 404 || failure.status === 409)) {
        setError("記事の状態が変わっています。一覧を読み直します");
        onChanged("");
      } else {
        setError("操作できませんでした");
      }
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  return (
    <Dialog
      open={article !== null}
      onOpenChange={(open) => {
        if (!open && !pending) onClose();
      }}
    >
      <DialogContent
        className="max-h-[90vh] max-w-3xl overflow-y-auto"
        onCloseAutoFocus={(event) => {
          const target = returnFocusRef?.current;
          if (!target?.isConnected) return;
          event.preventDefault();
          target.focus();
        }}
      >
        <DialogHeader>
          <DialogTitle className="break-words">{detail?.title ?? article?.title}</DialogTitle>
          <DialogDescription>管理者は、状態と公開範囲を問わず記事を読めます。</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 px-6 break-words">
          {failed && <p role="alert">記事を読み込めませんでした</p>}
          {!failed && !detail && (
            <p role="status" className="text-sm text-ink-3">
              読み込んでいます
            </p>
          )}
          {detail && (
            <>
              <p className="flex flex-wrap items-center gap-2 text-sm text-ink-3">
                <Badge variant={detail.status === "published" ? "success" : "default"}>
                  {articleStatusLabel[detail.status]}
                </Badge>
                <span>{detail.authorName ?? "作者なし"}</span>
                <span>{articleAudienceLabel(detail.audience, detail.groupNames)}</span>
                <span>
                  更新{" "}
                  <time dateTime={detail.updatedAt}>{formatArticleDate(detail.updatedAt)}</time>
                </span>
              </p>
              {detail.status === "withdrawn" && detail.withdrawReason && (
                <p className="rounded-md border border-border p-3 text-sm">
                  取り下げの理由: {detail.withdrawReason}
                </p>
              )}
              <section className="space-y-2">
                <h3 className="font-semibold">報告 ({detail.reports.length} 件)</h3>
                {detail.reports.length === 0 ? (
                  <p className="text-sm text-ink-3">報告はありません</p>
                ) : (
                  <ul className="space-y-2">
                    {detail.reports.map((report) => (
                      <li
                        key={`${report.createdAt}-${report.reporterName}-${report.reason}`}
                        className="rounded-md border border-border p-3 text-sm"
                      >
                        <p className="flex flex-wrap items-center gap-2 text-xs text-ink-3">
                          <span>{report.reporterName ?? "削除された利用者"}</span>
                          <time dateTime={report.createdAt}>
                            {formatArticleDate(report.createdAt)}
                          </time>
                          <Badge variant={report.resolvedAt ? "default" : "danger"}>
                            {report.resolvedAt ? "解決済み" : "未解決"}
                          </Badge>
                        </p>
                        <p className="mt-1 whitespace-pre-wrap">{report.reason}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              <section className="space-y-2">
                <h3 className="font-semibold">要約</h3>
                <p className="text-sm">{detail.summary}</p>
                <h3 className="font-semibold">要点</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {detail.keyPoints.map((point) => (
                    <li key={point}>
                      <InlineMarkdown>{point}</InlineMarkdown>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="space-y-2">
                <h3 className="font-semibold">本文</h3>
                <ExplanationMarkdown bookContent>{detail.body}</ExplanationMarkdown>
              </section>
              <section className="space-y-3">
                <h3 className="font-semibold">問題 ({detail.questions.length} 問)</h3>
                <ol className="space-y-3">
                  {detail.questions.map((question) => (
                    <li key={question.id} className="space-y-1 rounded-md border border-border p-3">
                      <p className="font-medium">
                        <InlineMarkdown>{question.prompt}</InlineMarkdown>
                      </p>
                      <ul className="space-y-0.5 text-sm">
                        {question.options.map((option) => (
                          <li key={option.label} className={option.correct ? "font-semibold" : ""}>
                            {option.correct ? "◎ " : "・"}
                            {option.label}
                            {option.correct && <span className="sr-only">(正解)</span>}
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-ink-3">{question.explanation}</p>
                    </li>
                  ))}
                </ol>
              </section>
              {withdrawing && (
                <section className="space-y-1 rounded-md border border-danger p-3">
                  <div className="flex items-baseline justify-between text-xs font-medium text-ink-2">
                    <label htmlFor="admin-article-withdraw-reason">取り下げの理由</label>
                    <span
                      className={
                        reasonLength > ARTICLE_REPORT_REASON_MAX ? "text-danger" : "text-ink-3"
                      }
                    >
                      {reasonLength} / {ARTICLE_REPORT_REASON_MAX}
                    </span>
                  </div>
                  <Textarea
                    id="admin-article-withdraw-reason"
                    value={reason}
                    onChange={(event) => setReason(event.target.value)}
                  />
                  <p className="text-xs text-ink-3">理由は作者に表示されます。</p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={!reasonValid || pending}
                      onClick={() => void run("withdraw")}
                    >
                      {pending ? "取り下げ中" : "取り下げる"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={pending}
                      onClick={() => setWithdrawing(false)}
                    >
                      やめる
                    </Button>
                  </div>
                </section>
              )}
              {error && (
                <p role="alert" className="text-sm text-danger">
                  {error}
                </p>
              )}
            </>
          )}
        </div>
        <DialogFooter className="flex-wrap">
          {article && (
            <Button variant="outline" disabled={pending} onClick={() => onDelete(article)}>
              削除する
            </Button>
          )}
          {detail?.status === "published" && (
            <>
              <Button variant="outline" onClick={() => onOpenAsLearner(detail.id)}>
                受講者の画面で見る
              </Button>
              <Button
                variant="outline"
                disabled={pending || withdrawing}
                onClick={() => setWithdrawing(true)}
              >
                取り下げる
              </Button>
            </>
          )}
          {openReports > 0 && (
            <Button variant="primary" disabled={pending} onClick={() => void run("resolve")}>
              問題なしとして閉じる
            </Button>
          )}
          <Button variant="outline" disabled={pending} onClick={onClose}>
            閉じる
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
