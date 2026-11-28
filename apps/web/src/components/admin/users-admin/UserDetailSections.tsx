import type { LearningPace } from "@stella/shared/study/pace";
import { TASK_STATUS_LABELS, type TaskStatus } from "@stella/shared/tasks/catalog";
import { type ReactNode, useId, useState } from "react";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadialProgress } from "@/components/ui/radial-progress";
import type { AdminUserDetailData, AdminUserStageProgress } from "@/lib/admin-users-api";
import { formatUserDate, UserStageProgress } from "./shared";
import { sortUserStages } from "./user-stage-list";

export function DetailSection({
  title,
  summary,
  children,
}: {
  title: string;
  summary?: string;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <h2 className="text-sm font-semibold">{title}</h2>
        {summary && <span className="text-xs text-ink-3">{summary}</span>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function SummaryCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="space-y-1.5 p-3.5">
      <h2 className="text-xs font-medium text-ink-3">{title}</h2>
      {children}
    </Card>
  );
}

function levelPercent(level: AdminUserDetailData["level"]["level"]) {
  return level.xp_to_next_level > 0
    ? (level.xp_into_level / (level.xp_into_level + level.xp_to_next_level)) * 100
    : 100;
}

export function UserDetailSummary({
  data,
  pace,
}: {
  data: AdminUserDetailData;
  pace: LearningPace | null;
}) {
  const { xp, level } = data.level;
  const difference =
    pace?.settings.startDate && pace.settings.startDate <= pace.today
      ? pace.differenceMinutes
      : null;
  const paceHours =
    difference === null
      ? null
      : (Math.abs(difference) / 60).toLocaleString("ja-JP", {
          maximumFractionDigits: 1,
        });
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
      <SummaryCard title="レベル">
        <div className="flex flex-wrap items-center gap-2">
          <RadialProgress
            value={levelPercent(level)}
            size={44}
            thickness={4}
            label={`レベル ${level.level}、次まで ${level.xp_to_next_level} XP`}
          >
            <span className="text-[10px] font-semibold">Lv {level.level}</span>
          </RadialProgress>
          <div>
            <p className="font-semibold tabular-nums">{xp.total.toLocaleString("ja-JP")} XP</p>
            <p className="text-xs text-ink-3">次まで {level.xp_to_next_level} XP</p>
          </div>
        </div>
      </SummaryCard>
      <SummaryCard title="連続学習">
        <p className="text-lg font-semibold tabular-nums">{data.streak.current}日</p>
        <p className="text-xs text-ink-3">最長 {data.streak.longest}日</p>
      </SummaryCard>
      <SummaryCard title="4週で学んだ日">
        <p className="text-lg font-semibold tabular-nums">{data.active_days_28}日</p>
        <p className="text-xs text-ink-3">12週で {data.active_days_84}日</p>
      </SummaryCard>
      <SummaryCard title="修了したステージ">
        <p className="text-lg font-semibold tabular-nums">
          {data.stages.filter((stage) => stage.status === "completed").length}件
        </p>
      </SummaryCard>
      <SummaryCard title="学習のペース">
        <p className="text-lg font-semibold tabular-nums">
          {difference !== null ? `${difference >= 0 ? "+" : "−"}${paceHours}時間` : "—"}
        </p>
        <p className="text-xs text-ink-3">予定との差</p>
      </SummaryCard>
    </div>
  );
}

export function UserXpBreakdown({ xp, level }: AdminUserDetailData["level"]) {
  const rows = [
    { label: "レッスン", count: xp.completed_lessons, points: xp.from_lessons },
    { label: "小テスト", count: xp.passed_quizzes, points: xp.from_quizzes },
    { label: "修了したステージ", count: xp.cleared_stages, points: xp.from_stages },
    { label: "発見教材", count: xp.passed_discoveries ?? 0, points: xp.from_discoveries ?? 0 },
  ];
  return (
    <DetailSection title="レベルと XP の内訳">
      <div className="mb-4 space-y-1.5">
        <div className="flex justify-between gap-2 text-xs">
          <span>
            Lv {level.level}
            {level.xp_to_next_level > 0 && ` → Lv ${level.level + 1}`}
          </span>
          <span className="text-ink-3">
            {level.xp_into_level} / {level.xp_into_level + level.xp_to_next_level} XP
          </span>
        </div>
        <Progress aria-label="次のレベルまでの進捗" value={levelPercent(level)} />
      </div>
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border text-xs text-ink-3">
          <tr>
            <th scope="col" className="pb-2 font-medium">
              学習内容
            </th>
            <th scope="col" className="pb-2 text-right font-medium">
              件数
            </th>
            <th scope="col" className="pb-2 text-right font-medium">
              XP
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map(({ label, count, points }) => (
            <tr key={label}>
              <th scope="row" className="py-2 font-normal">
                {label}
              </th>
              <td className="pl-2 text-right tabular-nums">{count.toLocaleString("ja-JP")}</td>
              <td className="pl-2 text-right tabular-nums">{points.toLocaleString("ja-JP")}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="border-t border-border font-semibold">
          <tr>
            <th scope="row" colSpan={2} className="pt-2">
              合計
            </th>
            <td className="pt-2 text-right tabular-nums">{xp.total.toLocaleString("ja-JP")}</td>
          </tr>
        </tfoot>
      </table>
    </DetailSection>
  );
}

const taskVariant: Record<TaskStatus, BadgeProps["variant"]> = {
  "not-started": "default",
  "local-passed": "info",
  submitted: "accent",
  "ai-passed": "success",
  "instructor-pending": "accent",
  resubmit: "warning",
  passed: "success",
};

export function UserCurrentStage({
  stage,
  tasks,
}: {
  stage: AdminUserStageProgress | null;
  tasks: AdminUserDetailData["current_stage_tasks"];
}) {
  return (
    <DetailSection title="いまのステージ">
      <UserStageProgress stage={stage} />
      {stage && (
        <div className="mt-4">
          <h3 className="mb-1 text-xs font-semibold text-ink-3">課題</h3>
          {tasks.length ? (
            <ul className="divide-y divide-border">
              {tasks.map((task) => (
                <li
                  key={task.task_id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2"
                >
                  <div className="min-w-0 break-words">
                    <p className="text-sm">{task.title}</p>
                    <p className="text-xs text-ink-3">{task.unit_title}</p>
                  </div>
                  {task.state === "not-started" && task.local_failure_streak > 0 ? (
                    <Badge variant="warning">確認が {task.local_failure_streak} 回失敗</Badge>
                  ) : (
                    <Badge variant={taskVariant[task.state]}>
                      {task.assisted ? "支援付きで合格" : TASK_STATUS_LABELS[task.state]}
                    </Badge>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-3">課題はありません</p>
          )}
        </div>
      )}
    </DetailSection>
  );
}

const STAGE_PREVIEW_COUNT = 6;

export function UserStageList({
  stages,
  currentStageId,
}: {
  stages: AdminUserDetailData["stages"];
  currentStageId: string | null;
}) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const sortedStages = sortUserStages(stages, currentStageId);
  const visibleStages = expanded ? sortedStages : sortedStages.slice(0, STAGE_PREVIEW_COUNT);
  const inProgressCount = stages.filter((stage) => stage.status === "in_progress").length;
  const completedCount = stages.length - inProgressCount;

  return (
    <DetailSection title="ステージ" summary={`受講中 ${inProgressCount} · 修了 ${completedCount}`}>
      {stages.length ? (
        <ul id={listId} className="divide-y divide-border">
          {visibleStages.map((stage) => (
            <li
              key={stage.stage_id}
              className="flex flex-wrap items-center justify-between gap-2 py-2 first:pt-0 last:pb-0"
            >
              <span className="min-w-0 break-words text-sm font-medium">{stage.title}</span>
              <span className="flex flex-wrap items-center gap-2">
                <Badge variant={stage.status === "completed" ? "success" : "accent"}>
                  {stage.status === "completed" ? "修了" : "受講中"}
                </Badge>
                <span className="text-xs text-ink-3">
                  {stage.status === "completed" && stage.completed_at
                    ? `修了日 ${formatUserDate(stage.completed_at)}`
                    : `登録日 ${formatUserDate(stage.enrolled_at)}`}
                </span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-ink-3">受講登録はありません</p>
      )}
      {stages.length > STAGE_PREVIEW_COUNT && (
        <Button
          type="button"
          size="sm"
          className="mt-3"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((previous) => !previous)}
        >
          {expanded ? "閉じる" : `すべて表示 (${stages.length}件)`}
        </Button>
      )}
    </DetailSection>
  );
}
