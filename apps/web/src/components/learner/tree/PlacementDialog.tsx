import { useCallback, useEffect, useRef, useState } from "react";
import { InlineMarkdown } from "@/components/learner/InlineMarkdown";
import { LessonMarkdown } from "@/components/learner/MarkdownSlides";
import { OpenInVscodeButton } from "@/components/learner/OpenInVscodeButton";
import { PcHandoffButton } from "@/components/learner/PcHandoffButton";
import { QuizChoices, toggleChoice } from "@/components/learner/QuizChoices";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useIsHandheld } from "@/hooks/useIsHandheld";
import { ApiClientError } from "@/lib/api-client";
import {
  fetchPlacement,
  type PlacementDetails,
  type PlacementQuizResult,
  submitPlacementQuiz,
} from "@/lib/placement-api";
import {
  canShowPlacementPassed,
  hasAllPlacementAnswers,
  placementPhase,
  placementRetryLabel,
} from "@/lib/placement-view";
import { getSkillMap } from "@/lib/skill-map-api";

interface PlacementDialogProps {
  stageId: string;
  title: string;
  /** 閉じたときにフォーカスを戻す星の instanceId。 */
  returnFocusId?: string;
  onClose: () => void;
  onStart: () => void;
}

const passRateFormat = new Intl.NumberFormat("ja-JP", {
  style: "percent",
  maximumFractionDigits: 2,
});

export function PlacementDialog({
  stageId,
  title,
  returnFocusId,
  onClose,
  onStart,
}: PlacementDialogProps) {
  const handheld = useIsHandheld();
  const [details, setDetails] = useState<PlacementDetails | null>(null);
  const [answers, setAnswers] = useState(new Map<string, string[]>());
  const [result, setResult] = useState<PlacementQuizResult | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const requestRef = useRef<AbortController | null>(null);
  const phase = placementPhase(details, unlocked);

  const refresh = useCallback(
    async (checkingCode: boolean) => {
      requestRef.current?.abort();
      const request = new AbortController();
      requestRef.current = request;
      setError(null);
      try {
        const next = await fetchPlacement(stageId, request.signal);
        if (!request.signal.aborted) setDetails(next);
      } catch (err) {
        if (request.signal.aborted) return;
        if (err instanceof ApiClientError && err.status === 400 && checkingCode) {
          try {
            const map = await getSkillMap();
            if (request.signal.aborted) return;
            if (canShowPlacementPassed(map.stages, stageId)) {
              setUnlocked(true);
            } else {
              setError(
                "飛び級テストを受けられなくなりました。スキルツリーを開き直して、ステージの状態を確かめてください。",
              );
            }
          } catch {
            if (request.signal.aborted) return;
            setError("飛び級テストの状況を読み込めませんでした。");
          }
        } else {
          setError(
            err instanceof ApiClientError && err.status === 409
              ? "飛び級テストを準備中です。時間をおいて、もう一度お試しください。"
              : "飛び級テストの状況を読み込めませんでした。",
          );
        }
      }
    },
    [stageId],
  );

  useEffect(() => {
    void refresh(false);
    return () => requestRef.current?.abort();
  }, [refresh]);

  useEffect(() => {
    if (phase !== "code") return;
    const onFocus = () => void refresh(true);
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [phase, refresh]);

  const retryAt = phase === "waiting" ? details?.retry_at : undefined;
  useEffect(() => {
    if (!retryAt) return;
    const at = Date.parse(retryAt);
    if (Number.isNaN(at)) return;
    // setTimeout の上限 (2^31-1 ms) を超える待ちは上限で丸める。
    const delay = Math.min(Math.max(0, at - Date.now() + 1000), 2 ** 31 - 1);
    const timer = setTimeout(() => void refresh(false), delay);
    return () => clearTimeout(timer);
  }, [retryAt, refresh]);

  const questions = [...(details?.questions ?? [])].sort((a, b) => a.order - b.order);
  const canSubmit = hasAllPlacementAnswers(questions, answers) && !submitting;

  const submit = async () => {
    if (phase !== "quiz" || !details || !canSubmit) return;
    requestRef.current?.abort();
    const request = new AbortController();
    requestRef.current = request;
    setSubmitting(true);
    setError(null);
    setNotice(null);
    try {
      const graded = await submitPlacementQuiz(
        stageId,
        questions.map(({ id }) => ({
          question_id: id,
          selected_option_ids: answers.get(id) ?? [],
        })),
        request.signal,
      );
      if (request.signal.aborted) return;
      setResult(graded);
      setDetails({
        pass_rate: details.pass_rate,
        available: graded.passed,
        status: graded.status === "code" ? "code" : undefined,
        problems: graded.problems,
        retry_at: graded.retry_at,
      });
    } catch (err) {
      if (request.signal.aborted) return;
      if (err instanceof ApiClientError && err.status === 409) {
        setAnswers(new Map());
        setNotice("別の画面で受験が進んだか、再受験までの待ち時間中です。");
        await refresh(false);
      } else {
        setError("採点の結果を受け取れませんでした。もう一度お試しください。");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="flex max-h-[90dvh] w-[min(calc(100vw-2rem),640px)] flex-col gap-0"
        onCloseAutoFocus={(event) => {
          // 開いた盤面の星にフォーカスを戻す。見つからなければ既定のまま。
          if (!returnFocusId) return;
          const star = document.querySelector<HTMLElement>(
            `[data-instance-id="${CSS.escape(returnFocusId)}"]`,
          );
          if (!star) return;
          event.preventDefault();
          star.focus();
        }}
      >
        <DialogHeader className="shrink-0 pr-12">
          <DialogTitle>飛び級テスト</DialogTitle>
          <DialogDescription>
            合格すると、前提のステージを終えていなくても「{title}
            」を始められます。前提のステージは完了になりません。
          </DialogDescription>
          {details ? (
            <p className="text-sm">クイズの合格ライン {passRateFormat.format(details.pass_rate)}</p>
          ) : null}
        </DialogHeader>

        <div className="min-h-0 space-y-4 overflow-y-auto px-6 py-4">
          {phase === "loading" && !error ? (
            <p role="status" className="text-sm text-muted-foreground">
              飛び級テストを読み込んでいます…
            </p>
          ) : null}
          {notice ? (
            <p role="status" className="text-sm">
              {notice}
            </p>
          ) : null}
          {error ? (
            <div className="space-y-2">
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
              {phase !== "quiz" ? (
                <Button variant="outline" onClick={() => void refresh(phase === "code")}>
                  再読み込み
                </Button>
              ) : null}
            </div>
          ) : null}
          {result ? (
            <p role="status" className="text-sm font-semibold">
              クイズ{result.passed ? "合格" : "不合格"}（{result.quiz_score} / {result.quiz_max}{" "}
              点）
            </p>
          ) : null}

          {phase === "quiz" ? (
            <ol className="space-y-5">
              {questions.map((question, index) => (
                <li key={question.id} className="space-y-2">
                  <h3 className="font-semibold">
                    {index + 1}. <InlineMarkdown>{question.prompt}</InlineMarkdown>
                  </h3>
                  {question.body ? (
                    <div className="prose-lms min-w-0 overflow-x-auto">
                      <LessonMarkdown>{question.body}</LessonMarkdown>
                    </div>
                  ) : null}
                  <QuizChoices
                    question={{
                      kind: question.kind,
                      options: [...question.options].sort((a, b) => a.order - b.order),
                    }}
                    selected={answers.get(question.id) ?? []}
                    correctOptionIds={null}
                    disabled={submitting}
                    onToggle={(id) =>
                      setAnswers((previous) =>
                        new Map(previous).set(
                          question.id,
                          toggleChoice(
                            previous.get(question.id) ?? [],
                            id,
                            question.kind === "multiple",
                          ),
                        ),
                      )
                    }
                  />
                </li>
              ))}
            </ol>
          ) : null}

          {phase === "waiting" && details?.retry_at ? (
            <p className="text-sm">{placementRetryLabel(details.retry_at)}</p>
          ) : null}
          {phase === "unavailable" ? (
            <p className="text-sm">現在、この飛び級テストは受験できません。</p>
          ) : null}

          {phase === "code" ? (
            <>
              <h3 className="font-semibold">コード問題</h3>
              <p className="text-sm text-muted-foreground">
                VS Code で確認して提出すると、ここに反映されます。
              </p>
              <ul className="divide-y divide-border" aria-live="polite">
                {details?.problems?.map((problem) => (
                  <li
                    key={`${problem.task_id}/${problem.problem_id}`}
                    className="flex flex-wrap items-center justify-between gap-2 py-3"
                  >
                    <div className="text-sm">
                      <p className="font-medium">{problem.title}</p>
                      <p className="text-muted-foreground">{problem.passed ? "合格" : "未提出"}</p>
                    </div>
                    {!handheld ? (
                      <OpenInVscodeButton
                        taskId={problem.task_id}
                        problemId={problem.problem_id}
                        variant="outline"
                      />
                    ) : null}
                  </li>
                ))}
              </ul>
              {handheld ? <PcHandoffButton /> : null}
            </>
          ) : null}

          {phase === "passed" ? (
            <p role="status" className="text-sm font-semibold">
              合格しました。「{title}」を始められます。
            </p>
          ) : null}
        </div>

        <DialogFooter className="shrink-0">
          <Button variant="outline" onClick={onClose}>
            閉じる
          </Button>
          {phase === "quiz" ? (
            <Button variant="accent" disabled={!canSubmit} onClick={() => void submit()}>
              {submitting ? "採点中…" : "採点する"}
            </Button>
          ) : null}
          {phase === "passed" ? (
            <Button variant="accent" onClick={onStart}>
              このステージを始める
            </Button>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
