import { useCallback, useEffect, useRef, useState } from "react";
import { CodeBlock } from "@/components/common/CodeBlock";
import { useRefreshOnReturn } from "@/hooks/useRefreshOnReturn";
import type {
  StyleCondition,
  StyleFinding,
  StyleReviewFeedback,
  StyleReviewStatus,
} from "@stella/shared/tasks/problems";
import { apiFetch } from "@/lib/api-client";
import { formatSubmittedAt } from "@/lib/submissions-store";

export const STYLE_STATUS_LABELS: Record<StyleReviewStatus, string> = {
  pending: "AI が確認中",
  fix: "書き方を直す（AI の指摘）",
  accept: "書き方を確認済み",
  unavailable: "AI の確認なし",
};

export function StyleFeedback({ feedback }: { feedback: StyleReviewFeedback }) {
  return (
    <div className="space-y-2">
      <p className="text-sm whitespace-pre-wrap">{feedback.reason}</p>
      {feedback.examples.map(({ condition, before, after }) => (
        <div key={condition} className="grid gap-2 sm:grid-cols-2">
          <div className="min-w-0">
            <p className="text-xs text-ink-2">いまの書き方</p>
            <CodeBlock code={before} language="typescript" className="p-2" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-ink-2">直した書き方の例</p>
            <CodeBlock code={after} language="typescript" className="p-2" />
          </div>
        </div>
      ))}
    </div>
  );
}

interface Attempt {
  id: string;
  submittedAt: string;
  status: StyleReviewStatus | "superseded" | null;
  findings: StyleFinding[];
  conditions: StyleCondition[];
  feedback: StyleReviewFeedback | null;
  overrideReason: string | null;
}

export function ProblemStyleHistory({ taskId, problemId }: { taskId: string; problemId: string }) {
  const [result, setResult] = useState<{ key: string; rows: Attempt[] | null }>();
  const pending = useRef<AbortController | null>(null);
  const key = `${taskId}/${problemId}`;
  const load = useCallback(async () => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    try {
      const { rows } = await apiFetch<{ rows: Attempt[] }>(
        `/api/tasks/problem-style-history?${new URLSearchParams({ taskId, problemId })}`,
        { signal: controller.signal },
      );
      if (!controller.signal.aborted) setResult({ key, rows });
    } catch {
      if (!controller.signal.aborted) setResult({ key, rows: null });
    }
  }, [key, taskId, problemId]);
  useEffect(() => {
    void load();
    return () => pending.current?.abort();
  }, [load]);
  const rows = result?.key === key ? result.rows : undefined;
  useRefreshOnReturn(() => void load(), {
    pollMs: rows?.some(({ status }) => status === "pending") ? 45_000 : null,
  });
  if (rows === null)
    return (
      <p className="mb-4 text-sm text-destructive">書き方の提出履歴を取得できませんでした。</p>
    );
  if (!rows?.length) return null;
  return (
    <section className="mb-6 rounded-lg border border-border p-4" aria-label="書き方の提出履歴">
      <h2 className="text-sm font-semibold">書き方の提出履歴</h2>
      <ul className="mt-2 divide-y divide-border">
        {rows.map((row) => (
          <li key={row.id} className="space-y-2 py-3">
            <p
              className={
                row.status === "fix" || row.status === "pending"
                  ? "text-sm text-warning"
                  : "text-sm"
              }
            >
              {row.overrideReason
                ? row.status === "fix"
                  ? "書き方を直す（管理者の指摘）"
                  : "管理者が書き方を確認済み"
                : row.status
                  ? row.status === "superseded"
                    ? "新しい提出に更新されました"
                    : STYLE_STATUS_LABELS[row.status]
                  : "書き方の条件を満たしました"}
            </p>
            <time className="block text-xs text-ink-2">
              {formatSubmittedAt(Date.parse(row.submittedAt))}
            </time>
            <ul className="space-y-1 text-xs text-ink-2">
              {row.findings.map(({ condition, matched }) => (
                <li key={condition}>
                  {matched ? "一致" : "条件に合っていない"} ・{" "}
                  {row.conditions[condition]?.description ?? row.conditions[condition]?.target}
                </li>
              ))}
            </ul>
            {row.overrideReason ? (
              <p className="text-sm">{row.overrideReason}</p>
            ) : row.feedback ? (
              <StyleFeedback feedback={row.feedback} />
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
