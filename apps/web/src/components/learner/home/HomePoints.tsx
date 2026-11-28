import type { PointsMineResponse } from "@stella/shared/points";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle, Circle } from "@/lib/icons";
import { dailyGoalLabel, pointEntryTitle, signedPoints } from "@/lib/points-display";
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
  const { current, next_milestone: next } = points.streak;
  return (
    <DialogContent
      className="max-w-md grid-rows-[auto_minmax(0,1fr)] gap-0"
      onCloseAutoFocus={onCloseAutoFocus}
    >
      <DialogHeader>
        <DialogTitle>ポイント</DialogTitle>
        <DialogDescription>残高 {points.balance.toLocaleString("ja-JP")} pt</DialogDescription>
      </DialogHeader>
      <div className="space-y-4 overflow-y-auto px-6 py-4 text-sm">
        <section>
          <h3 className="font-semibold">今日のミッション</h3>
          <ul className="mt-2 space-y-2">
            {points.missions.map((mission) => (
              <li key={mission.id} className="flex items-start gap-2">
                <span className="mt-1">
                  <MissionMark done={mission.done} />
                </span>
                <span className="min-w-0 flex-1">
                  {mission.title}
                  <span className="sr-only">{mission.done ? " 達成" : " 未達成"}</span>
                </span>
                <span className="shrink-0 tabular-nums text-ink-3">
                  {mission.current} / {mission.target}
                </span>
                <span className="shrink-0 tabular-nums">+{mission.points} pt</span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="font-semibold">今日の目標</h3>
          <p className="text-ink-3">{dailyGoalLabel(points.daily_goal)}</p>
        </section>
        <section>
          <h3 className="font-semibold">連続学習</h3>
          <p className="text-ink-3">
            {current} 日続いています。次の節目まであと {next.days - current} 日で +{next.points}{" "}
            pt。
          </p>
        </section>
        <p className="text-ink-3">ステージを修了すると 100 pt もらえます。</p>
        <section>
          <h3 className="font-semibold">最近の履歴</h3>
          {points.recent.length > 0 ? (
            <ul className="mt-1 divide-y divide-border">
              {points.recent.map((entry) => (
                <li
                  key={`${entry.kind}:${entry.ref_key}`}
                  className="flex justify-between gap-2 py-1.5"
                >
                  <span className="min-w-0 break-words">{pointEntryTitle(entry)}</span>
                  <span className="shrink-0 tabular-nums">{signedPoints(entry.delta)} pt</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-ink-3">履歴はまだありません。</p>
          )}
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
