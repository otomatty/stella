import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SrsTrainingQuestion, SrsTrainingSummary } from "@stella/shared/srs/types";
import { getSrsTraining, getSrsTrainingToday } from "@/lib/srs-api";
import type { TrainingAnswerRecord } from "@/lib/training-view";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { StreakLegend } from "./StreakDots";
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
        <Skeleton className="h-56 w-full" />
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
