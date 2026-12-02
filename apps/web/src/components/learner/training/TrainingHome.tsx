import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Check, Clock, Play, TrendingUp, Trophy } from "lucide-react";
import type { SrsTrainingPlanItem, SrsTrainingSummary } from "@stella/shared/srs/types";
import { Button } from "@/components/ui/button";
import { RadialProgress } from "@/components/ui/radial-progress";
import {
  dueLabel,
  estimatedMinutes,
  streakDots,
  todayProgress,
  trainingTopic,
} from "@/lib/training-view";
import { cn } from "@/lib/utils";
import { MasteredStar, StreakDots } from "./StreakDots";

interface TrainingHomeProps {
  summary: SrsTrainingSummary;
  starting: boolean;
  onStart: () => void;
}

/** 特訓のホーム。今日やることを 1 つに決め、特訓中の問題と、できるようになった問題を並べる。 */
export function TrainingHome({ summary, starting, onStart }: TrainingHomeProps) {
  if (summary.training_total === 0) return <NoTraining masteredTotal={summary.mastered_total} />;
  return (
    <div className="space-y-7">
      <TodayCard summary={summary} starting={starting} onStart={onStart} />
      <div className="flex flex-wrap items-stretch gap-5">
        <section aria-labelledby="training-items" className="min-w-0 flex-[999_1_480px] space-y-3">
          <h2 id="training-items" className="flex items-center gap-2 text-[15px] font-semibold">
            <TrendingUp aria-hidden="true" className="size-5 text-brand" />
            特訓中
            <span className="font-display text-xl font-extrabold">{summary.training_total}</span>
          </h2>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3">
            {summary.items.map((item) => (
              <TrainingTile key={item.question_id} item={item} today={summary.today} />
            ))}
          </ul>
        </section>
        <ArrowRight
          aria-hidden="true"
          className="hidden size-8 shrink-0 self-center text-ink-4 sm:block"
        />
        <MasteredCard summary={summary} />
      </div>
    </div>
  );
}

function TodayCard({ summary, starting, onStart }: TrainingHomeProps) {
  const progress = todayProgress(summary);
  const remaining = summary.today_remaining;
  return (
    <section
      aria-label="今日の特訓"
      className="flex flex-wrap items-center gap-6 rounded-2xl border border-border-2 bg-card p-6 sm:p-8"
    >
      {progress ? (
        <RadialProgress
          value={(progress.done / progress.total) * 100}
          size={112}
          thickness={10}
          tone={remaining === 0 ? "success" : "brand"}
          label={`今日 ${progress.done} / ${progress.total} 問`}
        >
          <span className="font-display text-2xl font-extrabold">
            {progress.done}
            <span className="mx-0.5 text-base text-ink-4">/</span>
            {progress.total}
          </span>
        </RadialProgress>
      ) : null}
      {remaining > 0 ? (
        <>
          <div className="min-w-[200px] flex-1 space-y-2">
            <p className="text-sm text-ink-3">今日の特訓</p>
            <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <span>
                <span className="font-display text-5xl font-extrabold leading-none">
                  {remaining}
                </span>
                <span className="ml-1 text-ink-2">問</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-ink-2">
                <Clock aria-hidden="true" className="size-4" />約 {estimatedMinutes(remaining)} 分
              </span>
            </p>
          </div>
          <Button
            variant="accent"
            size="lg"
            className="h-12 px-7 text-base"
            disabled={starting}
            onClick={onStart}
          >
            <Play aria-hidden="true" className="size-4 fill-current" />
            {starting ? "読み込み中…" : "始める"}
          </Button>
        </>
      ) : (
        <div className="min-w-[200px] flex-1 space-y-2">
          <p className="flex items-center gap-2 text-lg font-semibold">
            <Trophy aria-hidden="true" className="size-6 text-recent" />
            今日の特訓を達成しました！
          </p>
          {summary.tomorrow_total > 0 ? (
            <p className="inline-flex items-center gap-1.5 text-ink-2">
              <CalendarDays aria-hidden="true" className="size-4" />
              明日{" "}
              <span className="font-display font-extrabold text-ink">{summary.tomorrow_total}</span>{" "}
              問
            </p>
          ) : null}
        </div>
      )}
    </section>
  );
}

function TrainingTile({ item, today }: { item: SrsTrainingPlanItem; today: string }) {
  const label = dueLabel(item, today);
  return (
    <li
      className={cn(
        "flex min-h-[92px] flex-col gap-2.5 rounded-xl border px-4 py-3.5",
        item.status === "today" ? "border-brand bg-card" : "border-border bg-sunken",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <StreakDots dots={streakDots(item.streak_days, item.status)} />
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full text-xs",
            item.status === "today" && "bg-brand-soft px-2 py-0.5 font-bold text-brand-ink",
            item.status === "done" && "bg-success-soft px-2 py-0.5 font-bold text-success",
            item.status === "later" && "text-ink-3",
          )}
        >
          {item.status === "done" ? <Check aria-hidden="true" className="size-3" /> : null}
          {label}
        </span>
      </div>
      <p className="line-clamp-2 text-sm leading-relaxed text-ink-2">{trainingTopic(item)}</p>
    </li>
  );
}

const STAR_GRID_MAX = 12;

function MasteredCard({ summary }: { summary: SrsTrainingSummary }) {
  const shown = Math.min(summary.mastered_total, STAR_GRID_MAX);
  const fresh = Math.min(summary.mastered_this_week, shown);
  return (
    <section aria-labelledby="training-mastered" className="min-w-0 flex-[1_1_240px] space-y-3">
      <h2 id="training-mastered" className="flex items-center gap-2 text-[15px] font-semibold">
        <MasteredStar className="size-5" />
        できるようになった問題
      </h2>
      <div className="space-y-4 rounded-xl border border-border bg-card p-6">
        <p className="flex items-baseline gap-3">
          <span className="font-display text-5xl font-extrabold leading-none text-success">
            {summary.mastered_total}
          </span>
          {summary.mastered_this_week > 0 ? (
            <span className="rounded-full bg-success-soft px-2.5 py-1 text-sm font-bold text-success">
              今週 +{summary.mastered_this_week}
            </span>
          ) : null}
        </p>
        {shown > 0 ? (
          <ul aria-hidden="true" className="grid grid-cols-6 gap-2">
            {Array.from({ length: shown }, (_, i) => (
              <li
                // 並びに意味は無く、数だけを表す。
                // biome-ignore lint/suspicious/noArrayIndexKey: 位置が識別子
                key={i}
                className={cn(
                  "grid aspect-square place-items-center rounded-lg",
                  i >= shown - fresh ? "bg-success-soft ring-[1.5px] ring-success" : "bg-muted",
                )}
              >
                <MasteredStar className="size-3.5" />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

function NoTraining({ masteredTotal }: { masteredTotal: number }) {
  return (
    <section className="flex flex-wrap items-center gap-5 rounded-2xl border border-border bg-card p-6">
      <MasteredStar className="size-10" />
      <div className="min-w-[200px] flex-1 space-y-1">
        <p className="font-semibold">いま特訓中の問題はありません</p>
        {masteredTotal > 0 ? (
          <p className="text-sm text-ink-3">できるようになった問題 {masteredTotal} 問</p>
        ) : null}
      </div>
      <Button asChild variant="outline">
        <Link to="/review">今日の復習へ</Link>
      </Button>
    </section>
  );
}
