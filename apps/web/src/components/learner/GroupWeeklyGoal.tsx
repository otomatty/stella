import type { LearnerGroupWeeklyGoal } from "@stella/shared/groups/types";
import { useEffect, useRef, useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useRefreshOnReturn } from "@/hooks/useRefreshOnReturn";
import { formatGoalWeek, goalProgressPercent } from "@/lib/group-weekly-goal";
import { getGroupWeeklyGoal } from "@/lib/groups-api";
import { cn } from "@/lib/utils";

export function GroupWeeklyGoal({ groupId }: { groupId: string }) {
  const [goal, setGoal] = useState<LearnerGroupWeeklyGoal | null>();
  const refresh = useRef<() => void>(() => undefined);

  useEffect(() => {
    let request: AbortController | undefined;
    const load = () => {
      request?.abort();
      const controller = new AbortController();
      request = controller;
      const { signal } = controller;
      void getGroupWeeklyGoal(groupId, signal).then(
        (data) => {
          if (!signal.aborted) setGoal(data);
        },
        () => {
          if (!signal.aborted) setGoal(null);
        },
      );
    };
    refresh.current = load;
    load();
    return () => {
      request?.abort();
      refresh.current = () => undefined;
    };
  }, [groupId]);
  useRefreshOnReturn(() => refresh.current());

  if (goal === undefined) {
    return (
      <div role="status" aria-busy="true">
        <span className="sr-only">今週の目標を読み込んでいます</span>
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    );
  }
  if (!goal || (goal.target === null && !goal.previous)) return null;

  const { target, count, achieved, weekStart, previous } = goal;
  const celebrating = target !== null && achieved;
  const percent = target === null ? 0 : goalProgressPercent(count, target);

  return (
    <section
      aria-label={target === null ? "先週の目標" : "今週の目標"}
      className={cn(
        "space-y-3 rounded-xl border p-4",
        celebrating ? "border-success bg-success-soft" : "border-border bg-card",
      )}
    >
      {target !== null && (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="font-semibold">今週の目標: 課題の合格 {target} 件</h2>
            <p className="text-xs text-ink-2">{formatGoalWeek(weekStart)}</p>
          </div>
          <div className="flex items-center gap-3">
            <Progress
              aria-label="今週の目標の進み具合"
              aria-valuenow={percent}
              aria-valuetext={`${count} / ${target} 件`}
              value={percent}
              size="md"
              tone={celebrating ? "success" : "brand"}
            />
            <p className="shrink-0 text-sm font-medium tabular-nums">
              {count} / {target} 件
            </p>
          </div>
          {celebrating && (
            <p className="text-sm font-semibold text-success">
              目標を達成しました 🎉 みんなでの成果です
            </p>
          )}
        </>
      )}
      {previous && (
        <p className="text-xs text-ink-2">
          先週: {previous.count} / {previous.target} 件 ({previous.achieved ? "達成" : "未達成"})
        </p>
      )}
    </section>
  );
}
