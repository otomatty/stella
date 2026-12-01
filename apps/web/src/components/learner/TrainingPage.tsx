import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { MASTERY_STREAK_DAYS } from "@stella/shared/srs/training";
import type {
  SrsTrainingGroup,
  SrsTrainingQuestion,
  SrsTrainingSummary,
} from "@stella/shared/srs/types";
import { getSrsTraining, getSrsTrainingQuestions } from "@/lib/srs-api";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { InlineMarkdown } from "./InlineMarkdown";
import { ReviewMaterialLinks, ReviewQuestionRunner } from "./ReviewQuestionRunner";

interface TrainingPageProps {
  enabled: boolean;
  onAnswered: () => void;
}

type TrainingSession = {
  group: SrsTrainingGroup;
  questions: SrsTrainingQuestion[];
};

type TrainingList =
  | { status: "loading" }
  | { status: "ready"; summary: SrsTrainingSummary }
  | { status: "error"; message: string };

export function TrainingPage({ enabled, onAnswered }: TrainingPageProps) {
  const [list, setList] = useState<TrainingList>({ status: "loading" });
  const [session, setSession] = useState<TrainingSession | null>(null);
  const [startingId, setStartingId] = useState<string | null>(null);
  const [startError, setStartError] = useState<string | null>(null);
  const pendingList = useRef<AbortController | null>(null);
  const pendingQuestions = useRef<AbortController | null>(null);

  const loadList = useCallback(async () => {
    if (!enabled) return;
    pendingList.current?.abort();
    const controller = new AbortController();
    pendingList.current = controller;
    setList({ status: "loading" });
    try {
      const summary = await getSrsTraining(controller.signal);
      if (!controller.signal.aborted) setList({ status: "ready", summary });
    } catch (err) {
      if (!controller.signal.aborted) {
        setList({
          status: "error",
          message: err instanceof Error ? err.message : "取得できませんでした",
        });
      }
    }
  }, [enabled]);

  useEffect(() => {
    void loadList();
    return () => {
      pendingList.current?.abort();
      pendingQuestions.current?.abort();
    };
  }, [loadList]);

  async function start(group: SrsTrainingGroup) {
    if (pendingQuestions.current) return;
    const controller = new AbortController();
    pendingQuestions.current = controller;
    setStartingId(group.quiz_lesson_id);
    setStartError(null);
    try {
      const { questions } = await getSrsTrainingQuestions(group.quiz_lesson_id, controller.signal);
      if (controller.signal.aborted) return;
      if (questions.length === 0) {
        setStartError("このまとまりの特訓を終えています。");
        void loadList();
        return;
      }
      setSession({ group, questions });
    } catch (err) {
      if (!controller.signal.aborted) {
        const message = err instanceof Error ? err.message : "取得できませんでした";
        setStartError(`特訓の問題を取得できませんでした。${message}`);
      }
    } finally {
      if (!controller.signal.aborted) {
        pendingQuestions.current = null;
        setStartingId(null);
      }
    }
  }

  return (
    <>
      <PageHeader
        title="特訓"
        sub={
          session
            ? `${session.group.stage_title} / ${session.group.quiz_lesson_title}`
            : `何度か間違えた問題を、教材に戻って見直しながら解き直します。別の日に ${MASTERY_STREAK_DAYS} 回続けて正解すると、できるようになった問題に移ります。`
        }
      />
      {session ? (
        <ReviewQuestionRunner
          questions={session.questions}
          mode="training"
          onAnswered={onAnswered}
          onComplete={loadList}
          resultTitle="このまとまりの特訓が完了しました"
          resultActions={
            <Button variant="accent" onClick={() => setSession(null)}>
              特訓の一覧へ戻る
            </Button>
          }
        />
      ) : (
        <div className="space-y-5">
          {startError ? (
            <p role="status" className="text-sm text-destructive">
              {startError}
            </p>
          ) : null}
          {!enabled ? (
            <p className="text-sm text-muted-foreground">特訓中の問題はありません。</p>
          ) : list.status === "loading" ? (
            <Skeleton className="h-40 w-full" />
          ) : list.status === "error" ? (
            <div className="space-y-3">
              <p role="alert" className="text-sm text-destructive">
                特訓を取得できませんでした。{list.message}
              </p>
              <Button variant="outline" onClick={loadList}>
                読み込み直す
              </Button>
            </div>
          ) : (
            <>
              {list.summary.groups.map((group) => (
                <TrainingGroupCard
                  key={group.quiz_lesson_id}
                  group={group}
                  startingId={startingId}
                  onStart={() => void start(group)}
                />
              ))}
              <Card>
                <CardHeader>
                  <CardTitle>できるようになった問題 {list.summary.mastered_total} 問</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {list.summary.mastered_recent.length > 0 ? (
                    <ul className="divide-y divide-border">
                      {list.summary.mastered_recent.map((item) => (
                        <li key={item.question_id} className="min-w-0 py-2 text-sm">
                          <p className="text-xs text-muted-foreground">{item.stage_title}</p>
                          <p className="line-clamp-2 wrap-break-word">
                            <InlineMarkdown>{item.prompt}</InlineMarkdown>
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {list.summary.training_total === 0 ? (
                    <>
                      <p className="text-sm text-muted-foreground">
                        {list.summary.mastered_total > 0
                          ? "特訓で身につけたことを、今日の復習で振り返りましょう。"
                          : "いま特訓中の問題はありません。今日の復習で、学んだことを振り返りましょう。"}
                      </p>
                      <Button asChild variant="outline">
                        <Link to="/review">今日の復習へ</Link>
                      </Button>
                    </>
                  ) : null}
                </CardContent>
              </Card>
            </>
          )}
        </div>
      )}
    </>
  );
}

function TrainingGroupCard({
  group,
  startingId,
  onStart,
}: {
  group: SrsTrainingGroup;
  startingId: string | null;
  onStart: () => void;
}) {
  const materialIds = new Set(group.materials.map((material) => material.lesson_id));
  return (
    <Card>
      <CardHeader className="flex-col items-stretch">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{group.stage_title}</p>
            <CardTitle className="mt-1">{group.quiz_lesson_title}</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">特訓中 {group.items.length} 問</p>
          </div>
          <Button variant="accent" disabled={startingId !== null} onClick={onStart}>
            {startingId === group.quiz_lesson_id ? "読み込み中…" : "このまとまりを特訓する"}
          </Button>
        </div>
        <ReviewMaterialLinks materials={group.materials} label="教材を見直す" />
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-border">
          {group.items.map((item) => {
            const sameMaterials =
              item.materials.length === materialIds.size &&
              item.materials.every((material) => materialIds.has(material.lesson_id));
            return (
              <li key={item.question_id} className="min-w-0 py-3 text-sm">
                <p className="line-clamp-2 wrap-break-word">
                  <InlineMarkdown>{item.prompt}</InlineMarkdown>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  あと {MASTERY_STREAK_DAYS - item.streak_days} 日正解すると、できるようになります
                </p>
                {sameMaterials ? null : (
                  <ReviewMaterialLinks materials={item.materials} label="この問題の教材を見直す" />
                )}
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
