import { type PointsMineResponse, previousStreakMilestone } from "@stella/shared/points";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { RadialProgress } from "@/components/ui/radial-progress";
import { Award, Book, Check, CheckCircle, Circle, Coins, Flame, Send, Sparkles } from "@/lib/icons";
import { dailyGoalLabel } from "@/lib/points-display";
import { cn } from "@/lib/utils";

type Points = PointsMineResponse["points"];

function MissionMark({ done }: { done: boolean }) {
  const Icon = done ? CheckCircle : Circle;
  return (
    <Icon size={13} className={cn("shrink-0", done ? "text-success" : "text-ink-3")} aria-hidden />
  );
}

export function HomeMissionRow({
  points,
  onClick,
}: {
  points: Points;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onClick}
      className="flex w-full min-w-0 items-center gap-1.5 max-[360px]:gap-1 max-[360px]:px-0.5 max-[360px]:text-[9px] rounded-md bg-sunken px-1.5 py-1 text-left text-[10.5px] leading-tight hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand sm:gap-2 sm:px-2"
    >
      <span className="shrink-0 font-semibold">今日のミッション</span>
      <span className="flex shrink-0 items-center gap-0.5 max-[360px]:[&_svg]:size-2.5 sm:gap-1">
        {points.missions.map((mission) => {
          const label = `${mission.title} ${mission.current} / ${mission.target} ${mission.done ? "達成" : "未達成"}`;
          return (
            <span key={mission.id} title={label}>
              <MissionMark done={mission.done} />
              <span className="sr-only">{label}</span>
            </span>
          );
        })}
      </span>
      <span className="min-w-0 truncate text-ink-3" title={dailyGoalLabel(points.daily_goal)}>
        {dailyGoalLabel(points.daily_goal)}
      </span>
    </button>
  );
}

const missionTiles = {
  lesson: { name: "レッスン", icon: Book },
  review: { name: "復習", icon: Sparkles },
  task: { name: "提出", icon: Send },
};

function RewardBadge({ points, tone }: { points: number; tone: "muted" | "success" | "brand" }) {
  return (
    <span
      className={cn(
        "shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums",
        {
          muted: "bg-muted text-ink-3",
          success: "bg-success-soft text-success",
          brand: "bg-brand-soft text-brand-ink",
        }[tone],
      )}
    >
      +{points} pt
    </span>
  );
}

function MissionTile({ mission }: { mission: Points["missions"][number] }) {
  const { name, icon } = missionTiles[mission.id];
  const Icon = mission.done ? CheckCircle : icon;
  const label = `${mission.title} ${mission.current} / ${mission.target} ${mission.done ? "達成" : "未達成"}`;

  return (
    <li
      title={label}
      className="flex min-w-0 flex-col items-center gap-1 rounded-lg bg-sunken px-1 py-2 text-center"
    >
      <span className="sr-only">{label}</span>
      <div aria-hidden className="flex flex-col items-center gap-1">
        <RadialProgress
          value={(mission.current / mission.target) * 100}
          size={42}
          thickness={4}
          tone={mission.done ? "success" : "brand"}
        >
          <Icon size={18} className={mission.done ? "text-success" : "text-brand-ink"} />
        </RadialProgress>
        <span className="text-xs font-semibold">{name}</span>
        <span className="text-xs tabular-nums text-ink-3">
          {mission.current}/{mission.target}
        </span>
      </div>
      <RewardBadge points={mission.points} tone={mission.done ? "success" : "muted"} />
    </li>
  );
}

function DailyGoal({ goal }: { goal: Points["daily_goal"] }) {
  const filledSlot = goal.done ? "border-success bg-success" : "border-brand sf-gradient-bg";

  return (
    <section
      className={cn(
        "flex items-center gap-2 rounded-lg border px-3 py-2",
        goal.done ? "border-success/30 bg-success-soft text-success" : "border-border bg-sunken",
      )}
    >
      <h3 className="text-xs font-semibold">ボーナス</h3>
      <p className="sr-only">{dailyGoalLabel(goal)}</p>
      <div className="flex flex-1 gap-1" aria-hidden>
        {Array.from({ length: goal.required }, (_, index) => index + 1).map((slot) => (
          <span
            key={slot}
            className={cn(
              "grid size-5 place-items-center rounded-md border",
              slot <= goal.achieved
                ? cn(filledSlot, "text-white")
                : "border-dashed border-border text-ink-3",
            )}
          >
            <Check size={12} />
          </span>
        ))}
      </div>
      <RewardBadge points={goal.points} tone={goal.done ? "success" : "muted"} />
    </section>
  );
}

function LearningStreak({ streak }: { streak: Points["streak"] }) {
  const { current, next_milestone: next } = streak;
  const previous = previousStreakMilestone(next.days);
  const interval = next.days - previous;
  // current は履歴の取得範囲に収まり、節目までの残り日数にはそれ以前の連続日数も反映される。
  const completed = Math.min(interval, Math.max(0, interval - next.days_remaining));

  return (
    <section>
      <h3 className="text-xs font-semibold">連続学習</h3>
      <p className="sr-only">
        {`${current} 日連続。次の節目は ${next.days} 日、あと ${next.days_remaining} 日で +${next.points} pt。`}
      </p>
      <div className="mt-1.5 rounded-lg bg-sunken px-3 py-2" aria-hidden>
        <div className="flex items-center gap-1.5">
          <Flame size={20} className="text-warning" />
          <span className="text-2xl font-bold leading-none tabular-nums">{current}</span>
          <span className="text-xs text-ink-3">日</span>
        </div>
        <div className="mt-2 flex items-start gap-2">
          <div className="min-w-0 flex-1 pt-1">
            {interval <= 14 ? (
              <div className="flex gap-1">
                {Array.from({ length: interval }, (_, index) => previous + index + 1).map((day) => (
                  <span
                    key={day}
                    className={cn(
                      "h-2 flex-1 rounded-sm",
                      day - previous <= completed ? "bg-warning" : "bg-muted",
                    )}
                  />
                ))}
              </div>
            ) : (
              <Progress
                value={(completed / interval) * 100}
                tone="warning"
                size="md"
                className="[&>*]:motion-reduce:transition-none"
              />
            )}
            <div className="mt-1 flex justify-between text-xs tabular-nums text-ink-3">
              <span>{previous} 日</span>
              <span>{next.days} 日</span>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-0.5">
            <span className="flex items-center gap-1">
              <Award size={15} className="text-warning" />
              <RewardBadge points={next.points} tone="brand" />
            </span>
            <span className="text-xs tabular-nums text-ink-3">あと {next.days_remaining} 日</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePointsDialog({
  points,
  hasStageOffers,
  onCloseAutoFocus,
  onExchange,
}: {
  points: Points;
  hasStageOffers: boolean;
  onCloseAutoFocus: (event: Event) => void;
  onExchange: () => void;
}) {
  const balance = points.balance.toLocaleString("ja-JP");
  return (
    <DialogContent
      className="max-w-md grid-rows-[auto_minmax(0,1fr)] gap-0"
      onCloseAutoFocus={onCloseAutoFocus}
    >
      <DialogHeader className="px-4 py-3 sm:px-6">
        <DialogTitle>ポイント</DialogTitle>
        <DialogDescription className="sr-only">残高 {balance} pt</DialogDescription>
        <div className="flex items-center gap-2" aria-hidden>
          <Coins size={22} className="text-brand-ink" />
          <span className="text-3xl font-bold leading-none tabular-nums">{balance}</span>
          <span className="self-end text-xs font-semibold text-ink-3">pt</span>
        </div>
      </DialogHeader>
      <div className="space-y-3 overflow-y-auto px-4 py-3 text-sm sm:px-6">
        <section>
          <h3 className="text-xs font-semibold">今日のミッション</h3>
          <ul className="mt-1.5 grid grid-cols-3 gap-2">
            {points.missions.map((mission) => (
              <MissionTile key={mission.id} mission={mission} />
            ))}
          </ul>
        </section>
        <DailyGoal goal={points.daily_goal} />
        <LearningStreak streak={points.streak} />
        <section className="flex items-center gap-2 rounded-lg bg-sunken px-3 py-2">
          <Award size={16} className="text-brand-ink" aria-hidden />
          <h3 className="flex-1 text-xs font-semibold">ステージ修了</h3>
          <RewardBadge points={100} tone="brand" />
        </section>
        {hasStageOffers ? (
          <Button asChild variant="outline" size="sm">
            <Link to="/exchange" onClick={onExchange}>
              ポイント交換へ
            </Link>
          </Button>
        ) : null}
      </div>
    </DialogContent>
  );
}
