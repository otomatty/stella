import { useCallback, useEffect, useRef, useState } from "react";
import type { StyleReviewFeedback, StyleReviewStatus } from "@stella/shared/tasks/problems";
import { StyleFeedback, STYLE_STATUS_LABELS } from "@/components/learner/ProblemStyleHistory";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api-client";

const PATH = "/api/submissions/problem-style-reviews";

interface Review {
  id: string;
  learner: string;
  taskTitle: string;
  title: string;
  status: StyleReviewStatus;
  feedback: StyleReviewFeedback | null;
  aiVerdict: "pass" | "resubmit" | null;
  overrideReason: string | null;
}

function ReviewRow({ row, onSaved }: { row: Review; onSaved: () => void }) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const decision = row.status === "fix" ? "accept" : "fix";
  async function save() {
    if (saving || !reason.trim()) return;
    setSaving(true);
    setError("");
    try {
      await apiFetch(`${PATH}/${encodeURIComponent(row.id)}`, {
        method: "PATCH",
        body: { decision, reason: reason.trim() },
      });
      setReason("");
      onSaved();
    } catch (error) {
      setError(error instanceof Error ? error.message : "判定を保存できませんでした");
    } finally {
      setSaving(false);
    }
  }
  return (
    <li className="space-y-3 rounded-lg border border-border p-4">
      <div>
        <h2 className="font-semibold">{row.title}</h2>
        <p className="text-sm text-ink-2">
          {row.learner} ・ {row.taskTitle}
        </p>
        <p className="text-sm">
          {row.aiVerdict
            ? row.aiVerdict === "pass"
              ? "AI が別解を認めました"
              : "AI が修正を求めました"
            : "AI の確認なし"}
        </p>
      </div>
      {row.feedback ? <StyleFeedback feedback={row.feedback} /> : null}
      {row.overrideReason ? (
        <p className="text-sm">
          管理者の判定 ・ {STYLE_STATUS_LABELS[row.status]} ・ {row.overrideReason}
        </p>
      ) : null}
      {row.status === "accept" || row.status === "fix" ? (
        <form
          className="flex flex-wrap items-end gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            void save();
          }}
        >
          <label className="grid flex-1 gap-1 text-sm">
            判定を変更する理由
            <textarea
              required
              maxLength={500}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              className="min-w-44 rounded border border-border bg-background p-2"
            />
          </label>
          <Button type="submit" variant="outline" disabled={!reason.trim() || saving}>
            {decision === "accept" ? "妥当な別解として認める" : "書き方を直す判定に変更"}
          </Button>
        </form>
      ) : null}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </li>
  );
}

export function ProblemStyleReviews() {
  const [rows, setRows] = useState<Review[] | null>();
  const pending = useRef<AbortController | null>(null);
  const load = useCallback(() => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    void apiFetch<{ rows: Review[] }>(PATH, { signal: controller.signal })
      .then(({ rows }) => {
        if (!controller.signal.aborted) setRows(rows);
      })
      .catch(() => {
        if (!controller.signal.aborted) setRows(null);
      });
  }, []);
  useEffect(() => {
    load();
    return () => pending.current?.abort();
  }, [load]);
  if (rows === undefined) return <p className="text-sm">レビューを読み込んでいます。</p>;
  if (rows === null)
    return (
      <p role="alert" className="text-sm text-destructive">
        レビューを取得できませんでした。
      </p>
    );
  if (!rows.length) return <p className="text-sm text-ink-2">書き方のレビューはまだありません。</p>;
  return (
    <ul className="space-y-3">
      {rows.map((row) => (
        <ReviewRow key={row.id} row={row} onSaved={load} />
      ))}
    </ul>
  );
}
