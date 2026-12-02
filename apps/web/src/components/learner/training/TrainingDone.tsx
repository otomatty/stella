import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Play,
  RotateCcw,
  TrendingUp,
  Trophy,
} from "lucide-react";
import type { SrsTrainingSummary } from "@stella/shared/srs/types";
import { Button } from "@/components/ui/button";
import { streakAfter, streakDots, type TrainingAnswerRecord } from "@/lib/training-view";
import { MasteredStar, StreakDots } from "./StreakDots";

/** 特訓の一覧の読み込みの状態。 */
export type TrainingSummaryState =
  | { status: "loading" }
  | { status: "ready"; summary: SrsTrainingSummary }
  | { status: "error"; message: string };

interface TrainingDoneProps {
  records: readonly TrainingAnswerRecord[];
  /** 始める前の一覧。 */
  before: SrsTrainingSummary;
  /** 解いたあとに取り直した一覧。今日の残りが分かるまでは達成と表示しない。 */
  after: TrainingSummaryState;
  /** 続きの出題を読み込み中か。 */
  starting: boolean;
  /** 続きの出題を取得できなかったときの文。 */
  startError: string | null;
  onRetry: () => void;
  onHome: () => void;
  onContinue: () => void;
}

/** 今日の特訓の結果。もう一度解くボタンは置かない (今日の分は数え終えた)。 */
export function TrainingDone({
  records,
  before,
  after: afterState,
  starting,
  startError,
  onRetry,
  onHome,
  onContinue,
}: TrainingDoneProps) {
  const after = afterState.status === "ready" ? afterState.summary : null;
  const remaining = after?.today_remaining ?? 0;
  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <section
        aria-label="今日の結果"
        className="flex flex-col items-center gap-4 rounded-2xl border border-border-2 bg-card p-7"
      >
        <span className="grid size-16 place-items-center rounded-full bg-warning-soft">
          <Trophy aria-hidden="true" className="size-8 text-recent" />
        </span>
        <h2 className="text-2xl font-bold">
          {!after
            ? "回答しました"
            : remaining > 0
              ? `今日の残り ${remaining} 問`
              : "今日の特訓を達成しました！"}
        </h2>
        {afterState.status === "loading" ? (
          <p role="status" className="text-sm text-ink-3">
            今日の残りを確認しています…
          </p>
        ) : null}
        {afterState.status === "error" ? (
          <div className="flex flex-col items-center gap-2">
            <p role="alert" className="text-sm text-destructive">
              今日の残りを取得できませんでした。{afterState.message}
            </p>
            <Button variant="outline" onClick={onRetry}>
              読み込み直す
            </Button>
          </div>
        ) : null}
        {after ? (
          <p className="flex flex-wrap items-center justify-center gap-4 font-display text-lg font-extrabold">
            <span className="inline-flex items-center gap-1.5 text-ink-2">
              <TrendingUp aria-hidden="true" className="size-5 text-brand" />
              <span className="sr-only">特訓中</span>
              {before.training_total} → {after.training_total}
            </span>
            <span aria-hidden="true" className="h-5 w-px bg-border-2" />
            <span className="inline-flex items-center gap-1.5 text-success">
              <MasteredStar className="size-5" />
              <span className="sr-only">できるようになった問題</span>
              {before.mastered_total} → {after.mastered_total}
            </span>
          </p>
        ) : null}
      </section>

      <ul aria-label="問題ごとの結果" className="rounded-xl border border-border bg-card px-5 py-2">
        {records.map((record) => (
          <li
            key={record.questionId}
            className="flex min-h-14 items-center gap-3.5 border-border border-t first:border-t-0"
          >
            <span className="flex w-14 shrink-0">
              {record.effect === "mastered" ? (
                <MasteredStar className="size-5" />
              ) : (
                <StreakDots
                  dots={streakDots(streakAfter(record.streakBefore, record.effect), "later")}
                />
              )}
            </span>
            <span className="min-w-0 flex-1 truncate text-sm text-ink-2">{record.topic}</span>
            <EffectTag effect={record.effect} />
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {remaining > 0 ? (
          <Button
            variant="accent"
            size="lg"
            className="h-12 px-7 text-base"
            disabled={starting}
            onClick={onContinue}
          >
            <Play aria-hidden="true" className="size-4 fill-current" />
            {starting ? "読み込み中…" : "続けて解く"}
          </Button>
        ) : after && after.tomorrow_total > 0 ? (
          <span className="inline-flex h-12 items-center gap-2 rounded-full bg-muted px-5 text-ink-2">
            <CalendarDays aria-hidden="true" className="size-4" />
            明日{" "}
            <span className="font-display font-extrabold text-ink">{after.tomorrow_total}</span> 問
          </span>
        ) : null}
        <Button variant="outline" size="lg" className="h-12 px-6 text-base" onClick={onHome}>
          <ArrowLeft aria-hidden="true" className="size-4" />
          特訓の一覧へ戻る
        </Button>
      </div>
      {startError ? (
        <p role="alert" className="text-center text-sm text-destructive">
          {startError}
        </p>
      ) : null}
    </div>
  );
}

function EffectTag({ effect }: { effect: TrainingAnswerRecord["effect"] }) {
  const base = "shrink-0 rounded-full px-2.5 py-0.5 font-display text-sm font-extrabold";
  if (effect === "mastered") {
    return (
      <span className={`${base} inline-flex items-center bg-success-soft`}>
        <MasteredStar className="size-3.5" />
        <span className="sr-only">できるようになりました</span>
      </span>
    );
  }
  if (effect === "advanced") {
    return <span className={`${base} bg-muted text-recent`}>+1</span>;
  }
  if (effect === "reset") {
    return (
      <span className={`${base} inline-flex items-center gap-1 bg-muted text-ink-2`}>
        <RotateCcw aria-hidden="true" className="size-3.5" />
        <span className="sr-only">連続正解が 0 日に戻りました</span>
      </span>
    );
  }
  return (
    <span className={`${base} inline-flex items-center gap-1 bg-muted text-ink-3`}>
      <ArrowRight aria-hidden="true" className="size-3.5" />
      <span className="sr-only">今日の分は解答済みです</span>
    </span>
  );
}
