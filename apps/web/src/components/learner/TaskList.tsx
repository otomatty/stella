import { useCallback, useEffect, useRef, useState } from "react";
import type { TaskSummary } from "@stella/shared/tasks/catalog";
import { TASK_KIND_LABELS } from "@stella/shared/tasks/manifest";
import type { TaskSupportRecord } from "@stella/shared/tasks/support-record";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useRefreshOnReturn } from "@/hooks/useRefreshOnReturn";
import { apiFetch } from "@/lib/api-client";
import { hasAiCheckingTask, TASK_POLL_MS } from "@/lib/task-refresh";
import { taskProblemCountLabel, taskStatusLabel } from "@/lib/task-row";
import { useIsHandheld } from "@/hooks/useIsHandheld";
import { OpenInVscodeButton } from "./OpenInVscodeButton";
import { PcHandoffButton } from "./PcHandoffButton";
import { TaskSupportSummary } from "./TaskSupportSummary";

export function TaskList({
  stageId,
  onLoaded,
}: {
  stageId: string;
  /**
   * 課題の一覧を読み終えたとき (取り直しのたび。失敗は空の一覧)。ステージ詳細が
   * 「課題に取り組む」と修了条件の表示に使う — 同じ一覧を二度取りに行かない。
   */
  onLoaded?: (tasks: TaskSummary[], stageId: string) => void;
}) {
  const onLoadedRef = useRef(onLoaded);
  onLoadedRef.current = onLoaded;
  const handheld = useIsHandheld();
  const [tasks, setTasks] = useState<TaskSummary[]>([]);
  const [support, setSupport] = useState<Map<string, TaskSupportRecord>>(new Map());
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [displayStageId, setDisplayStageId] = useState<string | null>(null);
  const loadedStage = useRef<string | null>(null);
  const pending = useRef<AbortController | null>(null);
  const load = useCallback(
    async ({ manual = false }: { manual?: boolean } = {}) => {
      pending.current?.abort();
      const controller = new AbortController();
      pending.current = controller;
      const { signal } = controller;
      const refreshing = loadedStage.current === stageId;
      if (!refreshing) {
        loadedStage.current = null;
        setLoaded(false);
        setTasks([]);
        // 前に読んだステージ・時点の記録を、読み直している間に出さない。
        setSupport(new Map());
        setError(null);
      }
      // 確認・相談の記録は補助の表示。取れなくても課題の一覧は出す。
      void apiFetch<{ tasks: TaskSupportRecord[] }>(
        `/api/task-support?stageId=${encodeURIComponent(stageId)}`,
        { signal },
      )
        .then((data) => {
          if (!signal.aborted) setSupport(new Map(data.tasks.map((r) => [r.taskId, r])));
        })
        .catch(() => {
          if (!signal.aborted && !refreshing) setSupport(new Map());
        });
      try {
        const data = await apiFetch<{ tasks: TaskSummary[] }>(
          `/api/tasks/for-stage/${encodeURIComponent(stageId)}`,
          { signal },
        );
        if (!signal.aborted) {
          setTasks(data.tasks);
          setError(null);
          setLoaded(true);
          loadedStage.current = stageId;
          setDisplayStageId(stageId);
          onLoadedRef.current?.(data.tasks, stageId);
        }
      } catch (err) {
        if (signal.aborted) return;
        if (refreshing) {
          if (manual) toast.error("課題の状態を更新できませんでした");
        } else {
          setError(err instanceof Error ? err.message : "課題を取得できませんでした");
          setLoaded(true);
          setDisplayStageId(stageId);
          onLoadedRef.current?.([], stageId);
        }
      }
    },
    [stageId],
  );
  useEffect(() => {
    void load();
    return () => {
      pending.current?.abort();
    };
  }, [load]);
  const showingStage = displayStageId === stageId;
  const visibleTasks = showingStage ? tasks : [];
  const visibleSupport = showingStage ? support : new Map<string, TaskSupportRecord>();
  const visibleError = showingStage ? error : null;
  useRefreshOnReturn(() => void load(), {
    pollMs: hasAiCheckingTask(visibleTasks) ? TASK_POLL_MS : null,
  });
  return (
    <section
      data-testid="stage-tasks"
      className="border border-border rounded-lg mb-6"
      aria-label="単元の課題"
    >
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <h2 className="font-semibold text-sm">単元の課題</h2>
        <Button onClick={() => void load({ manual: true })}>状態を更新</Button>
      </div>
      {/* スマートフォン・タブレットでは行ごとに同じ案内を並べず、ここで 1 回だけ出す。 */}
      {handheld && visibleTasks.length > 0 ? (
        <div className="px-4 py-3 border-b border-border bg-sunken flex flex-wrap items-center gap-3">
          <p className="flex-1 min-w-48 text-[13px] text-ink-2">
            課題はパソコンの VS Code で進めます。パソコンでこのページを開き、「VS Code
            で開く」を押してください。
          </p>
          <PcHandoffButton />
        </div>
      ) : null}
      {visibleError ? (
        <p role="alert" className="p-4 text-sm text-danger">
          {visibleError}
        </p>
      ) : !showingStage || !loaded ? (
        <TaskRowsSkeleton handheld={handheld} />
      ) : visibleTasks.length === 0 ? (
        <p className="p-4 text-sm text-ink-3">課題は準備中です</p>
      ) : (
        visibleTasks.map((task) => {
          const record = visibleSupport.get(task.id);
          return (
            <div
              data-testid="stage-task"
              data-task-id={task.id}
              data-lesson-id={task.lessonId}
              key={task.id}
              className="p-4 border-b border-border last:border-0"
            >
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex-1 min-w-48">
                  <h3 className="text-sm font-medium">{task.title}</h3>
                  <TaskRowProgress task={task} />
                </div>
                <span className="text-xs px-2 py-1 rounded bg-sunken">{taskStatusLabel(task)}</span>
                {handheld ? null : <OpenInVscodeButton taskId={task.id} />}
              </div>
              {record ? <TaskSupportSummary record={record} /> : null}
            </div>
          );
        })
      )}
    </section>
  );
}

const TASK_ROW_KEYS = ["first-task", "second-task"] as const;

/** 課題一覧の読み込み中。課題の行と同じ外枠を 2 行出す。 */
export function TaskRowsSkeleton({ handheld = false }: { handheld?: boolean }) {
  return (
    <div role="status" aria-busy="true" aria-live="polite" aria-label="課題を読み込んでいます">
      <div aria-hidden="true">
        {TASK_ROW_KEYS.map((row) => (
          <div key={row} className="p-4 border-b border-border last:border-0">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-48">
                <div className="flex h-5 items-center">
                  <Skeleton className="h-3.5 w-56 max-w-full" />
                </div>
                <div className="mt-1 flex h-4 items-center">
                  <Skeleton className="h-3 w-32 max-w-full" />
                </div>
              </div>
              <Skeleton className="h-6 w-20 max-w-full rounded" />
              {handheld ? null : <Skeleton className="h-8 w-36 max-w-full rounded-full" />}
            </div>
            <div className="mt-2 flex h-4 items-center">
              <Skeleton className="h-3 w-64 max-w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 課題の行の種別・時間・問題数。問題の無い課題は件数を出さない。 */
export function TaskRowProgress({ task }: { task: TaskSummary }) {
  const count = taskProblemCountLabel(task);
  return (
    <p className="text-xs text-ink-3 mt-1">
      {TASK_KIND_LABELS[task.kind]} · 約{task.estimatedMinutes}分{count ? ` · ${count}` : ""}
    </p>
  );
}
