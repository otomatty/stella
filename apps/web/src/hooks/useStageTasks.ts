import { useCallback, useEffect, useRef, useState } from "react";
import type { TaskSummary } from "@stella/shared/tasks/catalog";
import { useRefreshOnReturn } from "@/hooks/useRefreshOnReturn";
import { apiFetch } from "@/lib/api-client";
import { hasAiCheckingTask, TASK_POLL_MS } from "@/lib/task-refresh";

/** undefined は初回の取得中、null は無効または取得失敗。 */
export function useStageTasks(stageId: string, enabled: boolean): TaskSummary[] | null | undefined {
  const [result, setResult] = useState<{ stageId: string; tasks: TaskSummary[] | null } | null>(
    null,
  );
  const pending = useRef<AbortController | null>(null);
  const load = useCallback(async () => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    try {
      const { tasks } = await apiFetch<{ tasks: TaskSummary[] }>(
        `/api/tasks/for-stage/${encodeURIComponent(stageId)}`,
        { signal: controller.signal },
      );
      if (!controller.signal.aborted) setResult({ stageId, tasks });
    } catch {
      if (!controller.signal.aborted) {
        setResult((previous) =>
          previous?.stageId === stageId && previous.tasks !== null
            ? previous
            : { stageId, tasks: null },
        );
      }
    } finally {
      if (pending.current === controller) pending.current = null;
    }
  }, [stageId]);

  useEffect(() => {
    if (!enabled) return;
    void load();
    // VS Code で提出した結果は、ウィンドウに戻ったときに取り直す。
    // AI が確認中の課題があるあいだだけ、間隔を置いて取り直す。
    return () => {
      pending.current?.abort();
    };
  }, [enabled, load]);

  const tasks = result?.stageId === stageId ? result.tasks : undefined;
  useRefreshOnReturn(() => void load(), {
    enabled,
    pollMs: hasAiCheckingTask(tasks) ? TASK_POLL_MS : null,
  });

  return !enabled ? null : tasks;
}
