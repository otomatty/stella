import { useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { shuffleLearnerQuizQuestions } from "@stella/shared/quiz/shuffle";
import type { SrsAnswerResult, SrsMaterialLink, SrsTodaySummary } from "@stella/shared/srs/types";
import { buildReviewQueue, queueRetry } from "@/lib/srs-review-queue";
import { submitSrsAnswer } from "@/lib/srs-api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { ExplanationMarkdown } from "./ExplanationMarkdown";
import { SrsSourceLine, SrsSourceReviewLink } from "./SrsSourceLink";
import { InlineMarkdown } from "./InlineMarkdown";
import { LessonMarkdown } from "./MarkdownSlides";
import { QuizChoices, toggleChoice } from "./QuizChoices";

export function ReviewMaterialLinks({
  materials,
  label,
}: {
  materials: SrsMaterialLink[];
  label: string;
}) {
  if (!materials.length) return null;
  return (
    <div className="mt-2 text-sm">
      <p className="font-medium">{label}</p>
      <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
        {materials.map((material) => (
          <li key={material.lesson_id}>
            <Link
              className="text-primary underline underline-offset-4"
              to="/stages/$stageId/lessons/$lessonId"
              params={{ stageId: material.stage_id, lessonId: material.lesson_id }}
            >
              {material.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ReviewQuestionRunnerProps {
  questions: SrsTodaySummary["questions"];
  resultTitle: string;
  resultActions: ReactNode;
  onAnswered: () => void;
  onComplete?: () => void;
  slotEndsAt?: string;
  onSlotEnded?: () => void;
}

export function ReviewQuestionRunner({
  questions,
  resultTitle,
  resultActions,
  onAnswered,
  onComplete,
  slotEndsAt,
  onSlotEnded,
}: ReviewQuestionRunnerProps) {
  const [queue, setQueue] = useState(() =>
    buildReviewQueue(shuffleLearnerQuizQuestions(questions)),
  );
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<SrsAnswerResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const pending = useRef(false);
  const [slotEnded, setSlotEnded] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [retryCorrectCount, setRetryCorrectCount] = useState(0);
  const entry = queue[index];
  const question = entry?.question;
  // 出どころが本・記事の問題は、記事・本のクイズと同じ Markdown で描く。
  const fromReading = question?.source !== undefined && question.source.kind !== "stage";

  function toggle(optionId: string) {
    if (!question || feedback || pending.current) return;
    setSelected((prev) => toggleChoice(prev, optionId, question.kind === "multiple"));
  }

  async function submit() {
    if (!entry || feedback || pending.current) return;
    if (entry.mode !== "retry" && slotEndsAt && Date.now() >= Date.parse(slotEndsAt)) {
      setSlotEnded(true);
      return;
    }
    pending.current = true;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const result = await submitSrsAnswer(entry.question.id, selected, entry.mode);
      setFeedback(result);
      setQueue((current) => queueRetry(current, entry, result.correct, result.in_training));
      if (result.correct) {
        if (entry.mode === "retry") setRetryCorrectCount((n) => n + 1);
        else setCorrectCount((n) => n + 1);
      }
      onAnswered();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "送信に失敗しました");
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }

  function next() {
    if (!feedback) return;
    setIndex(index + 1);
    setSelected([]);
    setFeedback(null);
    if (index + 1 === queue.length) onComplete?.();
  }

  if (!entry || !question) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>{resultTitle}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground">
            最初の解答で {questions.length} 問中 {correctCount} 問正解
          </p>
          {queue.length > questions.length ? (
            <p className="text-sm text-muted-foreground">
              もう一度で正解した問題 {retryCorrectCount} 問
            </p>
          ) : null}
          {resultActions}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex-col items-stretch">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>
            {index + 1} / {queue.length} 問
          </span>
          {entry.mode === "relearn" ? <Badge>朝の復習で間違えた問題</Badge> : null}
          {entry.mode === "retry" ? <Badge>もう一度</Badge> : null}
          {(feedback?.in_training ?? question.in_training) ? <Badge>特訓中</Badge> : null}
        </div>
        <SrsSourceLine source={feedback?.source ?? question.source} />
        {fromReading ? (
          // 本・記事の問題はコードフェンスなどを含むので、記事・本のクイズと同じ描き方にする。
          // 見出し要素の中にブロック要素が入らないよう div にする。
          <div className="text-[13px] font-semibold tracking-tight">
            <ExplanationMarkdown bookContent>{question.prompt}</ExplanationMarkdown>
          </div>
        ) : (
          <CardTitle>
            <InlineMarkdown>{question.prompt}</InlineMarkdown>
          </CardTitle>
        )}
        {question.body ? (
          <div className="prose-lms w-full min-w-0 overflow-x-auto">
            <LessonMarkdown>{question.body}</LessonMarkdown>
          </div>
        ) : null}
      </CardHeader>
      <CardContent>
        <Progress value={Math.round((index / queue.length) * 100)} className="mb-4" tone="brand" />
        <QuizChoices
          question={question}
          selected={selected}
          correctOptionIds={feedback?.correct_option_ids ?? null}
          disabled={submitting}
          onToggle={toggle}
        />

        {feedback ? (
          <div data-testid="review-feedback" className="mt-4">
            <p
              className={cn(
                "text-sm font-medium",
                feedback.correct ? "text-success" : "text-destructive",
              )}
            >
              {feedback.correct ? "正解!" : "不正解"}
            </p>
            {feedback.explanation ? (
              <ExplanationMarkdown
                bookContent={fromReading}
                className="text-sm text-muted-foreground mt-1"
              >
                {feedback.explanation}
              </ExplanationMarkdown>
            ) : null}
            {feedback.became_mastered ? (
              <p role="status" className="mt-2 text-sm font-semibold text-success">
                できるようになりました!
              </p>
            ) : null}
            <ReviewMaterialLinks
              materials={feedback.materials ?? []}
              label="この問題の教材を見直す"
            />
            {feedback.source && feedback.source.kind !== "stage" ? (
              <div className="mt-2 text-sm">
                <p className="font-medium">この問題の出どころを見直す</p>
                <p className="mt-1">
                  <SrsSourceReviewLink source={feedback.source} newTab />
                </p>
              </div>
            ) : null}
            <Button variant="accent" className="mt-4" onClick={next}>
              {index + 1 < queue.length ? "次の問題へ" : "結果を見る"}
            </Button>
          </div>
        ) : slotEnded ? (
          <div className="mt-4 space-y-2">
            <p role="status" className="text-sm">
              復習の回が切り替わりました。
            </p>
            <Button variant="accent" onClick={onSlotEnded}>
              今の回を開く
            </Button>
          </div>
        ) : (
          <div className="mt-4">
            {submitError ? <p className="text-sm text-destructive mb-2">{submitError}</p> : null}
            <Button
              variant="accent"
              disabled={selected.length === 0 || submitting}
              data-testid="review-submit"
              onClick={() => void submit()}
            >
              回答する
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
