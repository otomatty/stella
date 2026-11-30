import type { TaskSupportRecord } from "@stella/shared/tasks/support-record";
import { useEffect, useState } from "react";
import { Notice } from "@/components/common/Notice";
import { TaskSupportSummary } from "@/components/learner/TaskSupportSummary";
import { apiFetch } from "@/lib/api-client";

/** 課題ごとの支援の記録 (#38)。受講者が自分の課題一覧で見るものと同じ内容。 */
export function TaskSupportPanel({ userId }: { userId: string }) {
  const [records, setRecords] = useState<TaskSupportRecord[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    apiFetch<{ tasks: TaskSupportRecord[] }>(
      `/api/task-support?userId=${encodeURIComponent(userId)}`,
      { signal: controller.signal },
    )
      .then((data) => {
        if (!controller.signal.aborted) setRecords(data.tasks);
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted)
          setError(err instanceof Error ? err.message : "支援の記録を取得できませんでした");
      });
    return () => controller.abort();
  }, [userId]);
  if (error) return <Notice role="alert">{error}</Notice>;

  return (
    <details>
      <summary className="cursor-pointer text-sm font-semibold">課題ごとの支援の記録</summary>
      <p className="text-xs text-ink-3 mt-2">
        ヒント・解答例・解説を開いた記録、提出に添えた支援、管理者への相談、人のレビュー、手元の確認の回数を表示します。
        支援を受けて合格した課題には「支援付き」と表示します。
      </p>
      {!records ? (
        <p className="text-sm text-ink-3 mt-2">読み込んでいます</p>
      ) : records.length === 0 ? (
        <p className="text-sm text-ink-3 mt-2">まだ記録がありません</p>
      ) : (
        <ul className="mt-2 space-y-3">
          {records.map((r) => (
            <li key={r.taskId}>
              <div className="text-sm font-medium">{r.title}</div>
              <div className="text-xs text-ink-3">{r.stageTitle}</div>
              <TaskSupportSummary record={r} />
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}
