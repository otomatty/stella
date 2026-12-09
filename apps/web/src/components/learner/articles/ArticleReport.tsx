import { ARTICLE_REPORT_REASON_MAX } from "@stella/shared/articles/article-api";
import { useEffect, useRef, useState } from "react";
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
import { reportArticle } from "@/lib/articles-api";

/** 作者でない読者が、問題のある記事を管理者に知らせる。送った人には「報告済み」を出す。 */
export function ArticleReport({
  articleId,
  reported,
  onReported,
}: {
  articleId: string;
  reported: boolean;
  onReported: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);

  const length = [...reason.trim()].length;
  const valid = length >= 1 && length <= ARTICLE_REPORT_REASON_MAX;

  async function send() {
    if (!valid || pending) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setError(null);
    try {
      await reportArticle(articleId, reason.trim(), controller.signal);
      if (controller.signal.aborted) return;
      setOpen(false);
      onReported();
    } catch (failure) {
      if (controller.signal.aborted) return;
      if (failure instanceof ApiClientError && failure.status === 409) {
        setOpen(false);
        onReported();
      } else if (failure instanceof ApiClientError && failure.status === 404) {
        setError("この記事は報告できません");
      } else {
        setError("報告を送れませんでした");
      }
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  if (reported) return <p className="text-sm text-ink-3">報告済み</p>;
  return (
    <>
      <div>
        <Button size="sm" variant="ghost" onClick={() => setOpen(true)}>
          問題を報告
        </Button>
      </div>
      <Dialog
        open={open}
        onOpenChange={(next) => {
          if (!pending) setOpen(next);
        }}
      >
        <DialogContent className="max-w-lg overflow-y-auto">
          <DialogHeader>
            <DialogTitle>この記事の問題を報告</DialogTitle>
            <DialogDescription>
              事実の誤り、個人情報、不適切な内容などを管理者に知らせます。作者にはあなたの名前は伝わりません。
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-1 px-6">
            <div className="flex items-baseline justify-between text-xs font-medium text-ink-2">
              <label htmlFor="article-report-reason">理由</label>
              <span className={length > ARTICLE_REPORT_REASON_MAX ? "text-danger" : "text-ink-3"}>
                {length} / {ARTICLE_REPORT_REASON_MAX}
              </span>
            </div>
            <Textarea
              id="article-report-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
            />
            {error && (
              <p role="alert" className="text-sm text-danger">
                {error}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" disabled={pending} onClick={() => setOpen(false)}>
              キャンセル
            </Button>
            <Button variant="primary" disabled={!valid || pending} onClick={() => void send()}>
              {pending ? "送信中" : "報告する"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
