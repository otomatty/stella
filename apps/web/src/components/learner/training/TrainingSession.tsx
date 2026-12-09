import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  ExternalLink,
  FileText,
  PenLine,
  PlayCircle,
  Presentation,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import { shuffleLearnerQuizQuestions } from "@stella/shared/quiz/shuffle";
import type {
  SrsAnswerResult,
  SrsMaterialLink,
  SrsQuestionSource,
  SrsTrainingPlanItem,
  SrsTrainingQuestion,
} from "@stella/shared/srs/types";
import { submitSrsAnswer } from "@/lib/srs-api";
import {
  answerEffect,
  streakAfter,
  streakDots,
  trainingTopic,
  type StreakDot,
  type TrainingAnswerEffect,
  type TrainingAnswerRecord,
} from "@/lib/training-view";
import { srsReviewTarget } from "@/lib/srs-source-link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ExplanationMarkdown } from "../ExplanationMarkdown";
import { InlineMarkdown } from "../InlineMarkdown";
import { LessonMarkdown } from "../MarkdownSlides";
import { QuizChoices, toggleChoice } from "../QuizChoices";
import { SrsSourceLine, SrsSourceReviewLink } from "../SrsSourceLink";
import { MasteredStar, StreakDots } from "./StreakDots";

type Step = "review" | "answer" | "result";

interface TrainingSessionProps {
  questions: SrsTrainingQuestion[];
  /** 一覧の問題 (連続正解の日数・教材)。出題に無い問題も含んでよい。 */
  items: ReadonlyMap<string, SrsTrainingPlanItem>;
  onAnswered: () => void;
  onComplete: (records: TrainingAnswerRecord[]) => void;
}

/**
 * 今日の特訓。1 問ずつ「見直す → 解く → 結果」と進む。
 * 間違えてもその場では解き直さない (進まない回答を増やさない)。代わりに教材へ戻る。
 */
export function TrainingSession({
  questions,
  items,
  onAnswered,
  onComplete,
}: TrainingSessionProps) {
  const [queue] = useState(() => shuffleLearnerQuizQuestions(questions));
  const [index, setIndex] = useState(0);
  const question = queue[index];
  const item = question ? items.get(question.id) : undefined;
  const materials = item?.materials ?? [];
  const source = question?.source ?? item?.source;
  const hasReview = materials.length > 0 || srsReviewTarget(source) !== null;
  const [step, setStep] = useState<Step>(() => firstStep(queue[0], items.get(queue[0]?.id ?? "")));
  const [selected, setSelected] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<SrsAnswerResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [records, setRecords] = useState<TrainingAnswerRecord[]>([]);
  const pending = useRef(false);

  if (!question) return null;
  // 出どころが本・記事の問題は、記事・本のクイズと同じ Markdown で描く。
  const fromReading = source !== undefined && source.kind !== "stage";
  const streakBefore = item?.streak_days ?? 0;
  const topic = item
    ? trainingTopic({ ...item, source })
    : trainingTopic({ materials: [], prompt: question.prompt, source });

  async function submit() {
    if (!question || feedback || pending.current) return;
    pending.current = true;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const result = await submitSrsAnswer(question.id, selected, "training");
      setFeedback(result);
      setStep("result");
      setRecords((prev) => [
        ...prev,
        { questionId: question.id, topic, streakBefore, effect: answerEffect(result) },
      ]);
      onAnswered();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "送信に失敗しました");
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }

  function next() {
    if (index + 1 >= queue.length) {
      onComplete(records);
      return;
    }
    setIndex(index + 1);
    setStep(firstStep(queue[index + 1], items.get(queue[index + 1]?.id ?? "")));
    setSelected([]);
    setFeedback(null);
  }

  const effect = feedback ? answerEffect(feedback) : null;
  return (
    <div className="mx-auto w-full max-w-3xl space-y-5">
      <SessionProgress total={queue.length} index={index} records={records} />
      <Stepper step={step} hasReview={hasReview} />

      {step === "review" ? (
        <section
          aria-label="教材を見直す"
          className="space-y-4 rounded-2xl border border-border-2 bg-card p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-lg font-semibold">{topic}</h2>
            <StreakDots dots={streakDots(streakBefore, "today")} />
          </div>
          <SrsSourceLine source={source} />
          <MaterialLinks materials={materials} />
          <SourceLink source={source} />
          <div className="flex justify-center pt-2">
            <Button
              variant="accent"
              size="lg"
              className="h-12 px-8 text-base"
              onClick={() => setStep("answer")}
            >
              問題を解く
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </section>
      ) : (
        <>
          {effect ? <ResultBanner effect={effect} streakBefore={streakBefore} /> : null}
          <section
            aria-label="問題"
            className="flex flex-col gap-4 rounded-2xl border border-border-2 bg-card p-6"
          >
            <SrsSourceLine source={feedback?.source ?? source} />
            {fromReading ? (
              // 本・記事の問題は記事・本のクイズと同じ描き方にする (コードフェンスの改行・字下げを保つ)。
              // 見出し要素の中にブロック要素が入らないよう div にする。
              <div className="text-[17px] font-semibold leading-relaxed">
                <ExplanationMarkdown bookContent>{question.prompt}</ExplanationMarkdown>
              </div>
            ) : (
              <h2 className="text-[17px] font-semibold leading-relaxed">
                <InlineMarkdown>{question.prompt}</InlineMarkdown>
              </h2>
            )}
            {question.body ? (
              <div className="prose-lms w-full min-w-0 overflow-x-auto">
                <LessonMarkdown>{question.body}</LessonMarkdown>
              </div>
            ) : null}
            <QuizChoices
              question={question}
              selected={selected}
              correctOptionIds={feedback?.correct_option_ids ?? null}
              disabled={submitting}
              onToggle={(optionId) =>
                setSelected((prev) => toggleChoice(prev, optionId, question.kind === "multiple"))
              }
            />
            {feedback?.explanation ? (
              <ExplanationMarkdown bookContent={fromReading} className="text-sm text-ink-2">
                {feedback.explanation}
              </ExplanationMarkdown>
            ) : null}
          </section>
          {effect === "reset" ? (
            <>
              <MaterialLinks materials={feedback?.materials ?? materials} />
              <SourceLink source={feedback?.source ?? source} />
            </>
          ) : null}
          {submitError ? (
            <p role="alert" className="text-center text-sm text-destructive">
              {submitError}
            </p>
          ) : null}
          <div className="flex justify-center">
            {feedback ? (
              <Button variant="accent" size="lg" className="h-12 px-8 text-base" onClick={next}>
                {index + 1 < queue.length ? "次の問題へ" : "結果を見る"}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            ) : (
              <Button
                variant="accent"
                size="lg"
                className="h-12 px-8 text-base"
                disabled={selected.length === 0 || submitting}
                data-testid="training-submit"
                onClick={() => void submit()}
              >
                回答する
              </Button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function firstStep(
  question: SrsTrainingQuestion | undefined,
  item: SrsTrainingPlanItem | undefined,
): Step {
  const hasReview =
    (item?.materials.length ?? 0) > 0 || srsReviewTarget(question?.source ?? item?.source) !== null;
  return hasReview ? "review" : "answer";
}

function SessionProgress({
  total,
  index,
  records,
}: {
  total: number;
  index: number;
  records: readonly TrainingAnswerRecord[];
}) {
  return (
    <div className="flex items-center gap-4">
      <div
        role="img"
        aria-label={`${total} 問中 ${index + 1} 問目`}
        className="grid flex-1 gap-1.5"
        style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: total }, (_, i) => {
          const effect = records[i]?.effect;
          return (
            <span
              // 何問目かが識別子。
              // biome-ignore lint/suspicious/noArrayIndexKey: 位置が識別子
              key={i}
              className={cn(
                "h-1.5 rounded-full bg-muted",
                (effect === "advanced" || effect === "mastered") && "bg-success",
                (effect === "reset" || effect === "unchanged") && "bg-ink-3",
                !effect && i === index && "bg-brand",
              )}
            />
          );
        })}
      </div>
      <span className="font-display text-sm font-bold text-ink-2">
        {index + 1}/{total}
      </span>
    </div>
  );
}

const STEPS: Array<{ step: Step; label: string; icon: LucideIcon }> = [
  { step: "review", label: "見直す", icon: BookOpen },
  { step: "answer", label: "解く", icon: PenLine },
  { step: "result", label: "結果", icon: Check },
];

function Stepper({ step, hasReview }: { step: Step; hasReview: boolean }) {
  const current = STEPS.findIndex((s) => s.step === step);
  return (
    <ol aria-label="手順" className="flex items-center justify-center gap-2.5">
      {STEPS.filter((s) => hasReview || s.step !== "review").map((s, i) => {
        const at = STEPS.indexOf(s);
        const done = at < current;
        const active = at === current;
        const Icon = done ? Check : s.icon;
        return (
          <li
            key={s.step}
            aria-current={active ? "step" : undefined}
            className="flex items-center gap-2.5"
          >
            {i > 0 ? (
              <span
                aria-hidden="true"
                className={cn("h-0.5 w-6", done || active ? "bg-success" : "bg-border-2")}
              />
            ) : null}
            <span
              className={cn(
                "flex items-center gap-2 rounded-full py-1 pr-3 pl-1 text-sm",
                active ? "bg-brand-soft font-bold text-brand-ink" : "text-ink-3",
                done && "text-success",
              )}
            >
              <span
                className={cn(
                  "grid size-7 place-items-center rounded-full border-2 border-border-2",
                  active && "border-brand bg-brand text-brand-foreground",
                  done && "border-transparent bg-success-soft",
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
              </span>
              {s.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function ResultBanner({
  effect,
  streakBefore,
}: {
  effect: TrainingAnswerEffect;
  streakBefore: number;
}) {
  const after = streakAfter(streakBefore, effect);
  const dotsAfter: StreakDot[] = streakDots(after, "later");
  if (effect === "mastered") {
    return (
      <section
        role="status"
        className="flex flex-col items-center gap-4 rounded-2xl border-[1.5px] border-success/50 bg-success-soft p-7"
      >
        <div className="flex items-center gap-5">
          <StreakDots dots={dotsAfter} size="lg" />
          <ArrowRight aria-hidden="true" className="size-7 text-ink-4" />
          <span className="grid size-20 place-items-center rounded-3xl bg-success-soft ring-2 ring-success">
            <MasteredStar className="size-12" />
          </span>
        </div>
        <p className="text-2xl font-bold text-success">できるようになりました！</p>
      </section>
    );
  }
  if (effect === "advanced") {
    return (
      <section
        role="status"
        aria-label="正解"
        className="flex items-center justify-center gap-4 rounded-2xl border-[1.5px] border-success/50 bg-success-soft p-6"
      >
        <StreakDots dots={dotsAfter} size="lg" />
        <span className="font-display text-xl font-extrabold text-recent">+1</span>
      </section>
    );
  }
  if (effect === "reset") {
    return (
      <section
        role="status"
        aria-label="不正解"
        className="flex flex-wrap items-center justify-center gap-5 rounded-2xl border border-border-2 bg-card p-6"
      >
        <span className="flex items-center gap-4">
          <StreakDots dots={streakDots(streakBefore, "later")} size="lg" className="opacity-50" />
          <RotateCcw aria-hidden="true" className="size-7 text-ink-3" />
          <StreakDots dots={dotsAfter} size="lg" />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-sm text-ink-2">
          <CalendarDays aria-hidden="true" className="size-4" />
          明日もう一度
        </span>
      </section>
    );
  }
  return (
    <p role="status" className="text-center text-sm text-ink-3">
      今日の分は解答済みです
    </p>
  );
}

/** 本の章・記事の見直し先。特訓を続けられるよう、別のタブで開く。 */
function SourceLink({ source }: { source: SrsQuestionSource | undefined }) {
  if (!srsReviewTarget(source)) return null;
  return (
    <p className="rounded-xl border-[1.5px] border-brand/45 bg-brand-soft px-4 py-3 font-semibold">
      <SrsSourceReviewLink source={source} newTab className="text-brand-ink no-underline" />
    </p>
  );
}

const MATERIAL_ICONS: Record<string, LucideIcon> = {
  video: PlayCircle,
  slides: Presentation,
  text: FileText,
};

/** 教材のカード。特訓を続けられるよう、別のタブで開く。 */
function MaterialLinks({ materials }: { materials: readonly SrsMaterialLink[] }) {
  if (materials.length === 0) return null;
  return (
    <ul className="space-y-2">
      {materials.map((material) => {
        const Icon = MATERIAL_ICONS[material.type] ?? BookOpen;
        return (
          <li key={material.lesson_id}>
            <Link
              to="/stages/$stageId/lessons/$lessonId"
              params={{ stageId: material.stage_id, lessonId: material.lesson_id }}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-14 items-center gap-3.5 rounded-xl border-[1.5px] border-brand/45 bg-brand-soft px-4 py-3 text-ink no-underline hover:border-brand"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand text-brand-foreground">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="min-w-0 flex-1 font-semibold">{material.title}</span>
              <span className="sr-only">(別のタブで開く)</span>
              <ExternalLink aria-hidden="true" className="size-4 shrink-0 text-brand-ink" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
