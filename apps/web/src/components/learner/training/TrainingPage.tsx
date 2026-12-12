import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SrsTrainingQuestion, SrsTrainingSummary } from "@stella/shared/srs/types";
import { ArrowRight, Clock, Play, TrendingUp } from "lucide-react";
import { getSrsTraining, getSrsTrainingToday } from "@/lib/srs-api";
import type { TrainingAnswerRecord } from "@/lib/training-view";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { RadialProgress } from "@/components/ui/radial-progress";
import { Skeleton } from "@/components/ui/skeleton";
import { MasteredStar, StreakDots, StreakLegend } from "./StreakDots";
import { TrainingDone, type TrainingSummaryState } from "./TrainingDone";
import { TrainingHome } from "./TrainingHome";
import { TrainingSession } from "./TrainingSession";

interface TrainingPageProps {
  enabled: boolean;
  onAnswered: () => void;
}

type View =
  | { kind: "home" }
  | { kind: "session"; questions: SrsTrainingQuestion[]; before: SrsTrainingSummary }
  | { kind: "done"; records: TrainingAnswerRecord[]; before: SrsTrainingSummary };

/**
 * 特訓 (#424)。ホームで今日の分を確かめ、「見直す → 解く → 結果」を 1 問ずつ進め、
 * 今日の分を終えたら達成。カードを進めるのは 1 日 1 回なので、今日の分を解いたら止める。
 */
export function TrainingPage({ enabled, onAnswered }: TrainingPageProps) {
  const [summary, setSummary] = useState<TrainingSummaryState>({ status: "loading" });
  const [view, setView] = useState<View>({ kind: "home" });
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const pendingSummary = useRef<AbortController | null>(null);
  const pendingQuestions = useRef<AbortController | null>(null);

  const loadSummary = useCallback(async () => {
    if (!enabled) return;
    pendingSummary.current?.abort();
    const controller = new AbortController();
    pendingSummary.current = controller;
    try {
      const next = await getSrsTraining(controller.signal);
      if (!controller.signal.aborted) setSummary({ status: "ready", summary: next });
    } catch (err) {
      if (!controller.signal.aborted) {
        setSummary({
          status: "error",
          message: err instanceof Error ? err.message : "取得できませんでした",
        });
      }
    }
  }, [enabled]);

  useEffect(() => {
    void loadSummary();
    return () => {
      pendingSummary.current?.abort();
      pendingQuestions.current?.abort();
    };
  }, [loadSummary]);

  /** 続きの出題の取得をやめる。一覧へ戻ったあとに回答画面へ移らないようにする。 */
  function cancelStart() {
    pendingQuestions.current?.abort();
    pendingQuestions.current = null;
    setStarting(false);
  }

  async function start(before: SrsTrainingSummary) {
    if (pendingQuestions.current) return;
    const controller = new AbortController();
    pendingQuestions.current = controller;
    setStarting(true);
    setStartError(null);
    try {
      const { questions } = await getSrsTrainingToday(controller.signal);
      if (controller.signal.aborted) return;
      if (questions.length === 0) {
        setView({ kind: "home" });
        void loadSummary();
        return;
      }
      setView({ kind: "session", questions, before });
    } catch (err) {
      if (!controller.signal.aborted) {
        const message = err instanceof Error ? err.message : "取得できませんでした";
        setStartError(`特訓の問題を取得できませんでした。${message}`);
      }
    } finally {
      if (!controller.signal.aborted) {
        pendingQuestions.current = null;
        setStarting(false);
      }
    }
  }

  const ready = summary.status === "ready" ? summary.summary : null;
  const items = useMemo(
    () => new Map((ready?.items ?? []).map((item) => [item.question_id, item])),
    [ready],
  );

  return (
    <>
      <PageHeader title="特訓" actions={view.kind === "home" ? <StreakLegend /> : null} />
      {!enabled ? (
        <p className="text-sm text-muted-foreground">特訓中の問題はありません。</p>
      ) : view.kind === "session" ? (
        <TrainingSession
          questions={view.questions}
          items={items}
          onAnswered={onAnswered}
          onComplete={(records) => {
            setView({ kind: "done", records, before: view.before });
            setSummary({ status: "loading" });
            void loadSummary();
          }}
        />
      ) : view.kind === "done" ? (
        <TrainingDone
          records={view.records}
          before={view.before}
          after={summary}
          starting={starting}
          startError={startError}
          onRetry={() => {
            setSummary({ status: "loading" });
            void loadSummary();
          }}
          onHome={() => {
            cancelStart();
            setStartError(null);
            setView({ kind: "home" });
          }}
          onContinue={() => ready && void start(ready)}
        />
      ) : summary.status === "loading" ? (
        <TrainingHomeSkeleton />
      ) : summary.status === "error" ? (
        <div className="space-y-3">
          <p role="alert" className="text-sm text-destructive">
            特訓を取得できませんでした。{summary.message}
          </p>
          <Button variant="outline" onClick={() => void loadSummary()}>
            読み込み直す
          </Button>
        </div>
      ) : (
        <>
          {startError ? (
            <p role="alert" className="mb-4 text-sm text-destructive">
              {startError}
            </p>
          ) : null}
          <TrainingHome
            summary={summary.summary}
            starting={starting}
            onStart={() => void start(summary.summary)}
          />
        </>
      )}
    </>
  );
}

function TrainingHomeSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-live="polite" className="space-y-7">
      <span className="sr-only">特訓を読み込んでいます</span>
      <section
        aria-hidden="true"
        className="flex flex-wrap items-center gap-6 rounded-2xl border border-border-2 bg-card p-6 sm:p-8"
      >
        <RadialProgress size={112} thickness={10} aria-hidden="true">
          <Skeleton aria-hidden="true" className="h-5 w-12" />
        </RadialProgress>
        <div className="min-w-[200px] flex-1 space-y-2">
          <p className="text-sm text-ink-3">今日の特訓</p>
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <div className="flex h-12 items-baseline gap-1">
              <Skeleton aria-hidden="true" className="mt-1 h-10 w-12" />
              <span className="text-ink-2">問</span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-ink-2" aria-hidden="true">
              <Clock className="size-4" />約
              <Skeleton className="h-3.5 w-4" />分
            </div>
          </div>
        </div>
        <Button variant="accent" size="lg" className="h-12 px-7 text-base" disabled>
          <Play aria-hidden="true" className="size-4 fill-current" />
          始める
        </Button>
      </section>

      <div className="flex flex-wrap items-stretch gap-5" aria-hidden="true">
        <section className="min-w-0 flex-[999_1_480px] space-y-3">
          <h2 className="flex items-center gap-2 text-[15px] font-semibold">
            <TrendingUp aria-hidden="true" className="size-5 text-brand" />
            特訓中
            <span aria-hidden="true" className="flex h-7 items-center">
              <Skeleton className="h-4 w-6" />
            </span>
          </h2>
          <ul
            className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3"
            aria-hidden="true"
          >
            {[
              {
                label: "今日",
                tile: "border-brand bg-card",
                badge: "bg-brand-soft px-2 py-0.5 font-bold text-brand-ink",
              },
              {
                label: "済み",
                tile: "border-border bg-sunken",
                badge: "bg-success-soft px-2 py-0.5 font-bold text-success",
              },
              { label: "明日", tile: "border-border bg-sunken", badge: "text-ink-3" },
            ].map(({ label, tile, badge }) => (
              <li
                key={label}
                className={`flex min-h-[92px] flex-col gap-2.5 rounded-xl border px-4 py-3.5 ${tile}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <StreakDots dots={["empty", "empty", "empty"]} />
                  <span className={`inline-flex items-center gap-1 rounded-full text-xs ${badge}`}>
                    {label}
                  </span>
                </div>
                <div className="flex h-[22.75px] items-center">
                  <Skeleton className="h-3.5 w-4/5" />
                </div>
              </li>
            ))}
          </ul>
        </section>
        <ArrowRight
          aria-hidden="true"
          className="hidden size-8 shrink-0 self-center text-ink-4 sm:block"
        />
        <section className="min-w-0 flex-[1_1_240px] space-y-3">
          <h2 className="flex items-center gap-2 text-[15px] font-semibold">
            <MasteredStar className="size-5" />
            できるようになった問題
          </h2>
          <div className="rounded-xl border border-border bg-card p-6" aria-hidden="true">
            <div className="flex h-12 items-center">
              <Skeleton className="h-10 w-12" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
