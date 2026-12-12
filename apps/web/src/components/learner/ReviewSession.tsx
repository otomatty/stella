import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { SrsTodaySummary, SrsTrainingCount } from "@stella/shared/srs/types";
import { EVENING_START_HOUR } from "@stella/shared/srs/training";
import { toStudyHour } from "@stella/shared/study/activity";
import { getSrsToday } from "@/lib/srs-api";
import { reviewSlotLabel } from "@/lib/today-plan";
import { PageHeader } from "@/components/common/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ReviewQuestionRunner } from "./ReviewQuestionRunner";

interface ReviewSessionProps {
  enabled: boolean;
  trainingCount: SrsTrainingCount | null;
  onAnswered: () => void;
}

function nextReviewMessage(session: SrsTodaySummary) {
  if (session.slot === "evening") return "次は明日の朝の復習です";
  const start = Date.parse(session.next_slot_starts_at);
  const hour = Number.isFinite(start) ? toStudyHour(start) : EVENING_START_HOUR;
  return `夜の復習は ${hour} 時から解けます`;
}

export function ReviewSession({ enabled, trainingCount, onAnswered }: ReviewSessionProps) {
  const [session, setSession] = useState<SrsTodaySummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // 解答中は、取得した回の問題を固定する。
  useEffect(() => {
    let active = true;
    if (!enabled || !loading) return;
    void getSrsToday()
      .then((review) => {
        if (active) setSession(review);
      })
      .catch((err: unknown) => {
        if (active) setLoadError(err instanceof Error ? err.message : "取得できませんでした");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [enabled, loading]);

  function openCurrentSlot() {
    setLoading(true);
    setLoadError(null);
    setSession(null);
  }

  const slotLabel = session?.slot ? reviewSlotLabel(session.slot) : null;
  const nextReview = session?.slot ? nextReviewMessage(session) : null;
  const trainingTotal = trainingCount?.training_total ?? session?.training_total ?? 0;
  return (
    <>
      <PageHeader
        title="今日の復習"
        sub={slotLabel ?? "解いた問題を忘れる前に振り返ります"}
        meta={
          session && session.slot_max > 0 ? (
            <p className="text-xs text-muted-foreground">1 回につき最大 {session.slot_max} 問</p>
          ) : null
        }
      />

      {enabled && loading ? (
        <ReviewSessionSkeleton />
      ) : loadError ? (
        <p role="alert" className="text-sm text-destructive">
          今日の復習を取得できませんでした。{loadError}
        </p>
      ) : !session?.questions.length ? (
        <Card>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {session && session.answered_in_slot > 0
                ? `${slotLabel}は完了しています（${session.answered_in_slot} 問解答済み）。`
                : "この回の復習問題はありません。クイズを解くと、問題が数日おきにここへ出題されます。"}
            </p>
            {nextReview ? <p className="text-sm">{nextReview}</p> : null}
            <Button asChild variant="outline" size="sm">
              <Link to="/">ダッシュボードへ戻る</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <ReviewQuestionRunner
          questions={session.questions}
          slotEndsAt={session.slot_ends_at}
          onSlotEnded={openCurrentSlot}
          onAnswered={onAnswered}
          resultTitle={`${slotLabel ?? "今日の復習"}が完了しました`}
          resultActions={
            <>
              {nextReview ? <p className="text-sm">{nextReview}</p> : null}
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="accent">
                  <Link to="/">ダッシュボードへ戻る</Link>
                </Button>
                {trainingTotal > 0 ? (
                  <Button asChild variant="outline">
                    <Link to="/training">特訓へ</Link>
                  </Button>
                ) : null}
              </div>
            </>
          }
        />
      )}
    </>
  );
}

function ReviewSessionSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">今日の復習を読み込んでいます</span>
      <Card aria-hidden="true">
        <CardHeader className="flex-col items-stretch" aria-hidden="true">
          <div className="flex h-4 items-center">
            <Skeleton className="h-2.5 w-14" />
          </div>
          <div>
            <div className="flex h-[21px] items-center">
              <Skeleton className="h-3.5 w-4/5" />
            </div>
            <div className="flex h-[21px] items-center">
              <Skeleton className="h-3.5 w-3/5" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Skeleton aria-hidden="true" className="mb-4 h-[5px] w-full rounded-full" />
          <div className="flex flex-col gap-2" aria-hidden="true">
            {["w-3/5", "w-1/2", "w-2/3", "w-2/5"].map((width) => (
              <div key={width} className="rounded-md border border-border px-3 py-2">
                <div className="flex h-5 items-center">
                  <Skeleton className={`h-3.5 ${width}`} />
                </div>
              </div>
            ))}
          </div>
          <Button variant="accent" className="mt-4" disabled>
            回答する
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
