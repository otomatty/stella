import type { LearnerQuizQuestion } from "@stella/shared/cms/types";
import { quizOptionOutcome, quizOptionOutcomeLabel } from "@/lib/quiz-option-outcome";
import { cn } from "@/lib/utils";
import { InlineMarkdown } from "./InlineMarkdown";

interface QuizChoicesProps {
  question: Pick<LearnerQuizQuestion, "kind" | "options">;
  selected: readonly string[];
  /** 解答のあとに受け取った正解。解答前は null。 */
  correctOptionIds: readonly string[] | null;
  disabled: boolean;
  onToggle: (optionId: string) => void;
}

/** 復習と特訓の選択肢。解答のあとは選んだ・選び忘れた・誤って選んだを色と言葉で示す。 */
export function QuizChoices({
  question,
  selected,
  correctOptionIds,
  disabled,
  onToggle,
}: QuizChoicesProps) {
  return (
    <>
      {question.kind === "multiple" ? (
        <p className="text-xs text-muted-foreground mb-2">当てはまるものをすべて選択</p>
      ) : null}
      <fieldset className="flex flex-col gap-2 border-0 p-0 m-0" aria-label="選択肢">
        {question.options.map((o) => {
          const isSelected = selected.includes(o.id);
          const outcome = correctOptionIds
            ? quizOptionOutcome(isSelected, correctOptionIds.includes(o.id))
            : undefined;
          return (
            <button
              key={o.id}
              data-testid="review-option"
              data-outcome={outcome}
              type="button"
              disabled={correctOptionIds != null || disabled}
              onClick={() => onToggle(o.id)}
              aria-pressed={isSelected}
              className={cn(
                "flex gap-3 text-left text-sm rounded-md border border-border px-3 py-2 transition-colors",
                !correctOptionIds && isSelected && "border-primary bg-primary/10",
                outcome === "hit" && "border-success bg-success/10",
                outcome === "missed" && "border-dashed border-success",
                outcome === "wrong" && "border-destructive bg-destructive/10",
              )}
            >
              <span className="flex-1">
                <InlineMarkdown>{o.label}</InlineMarkdown>
              </span>
              {outcome && outcome !== "none" ? (
                <span
                  className={cn(
                    "shrink-0 self-center text-[11px]",
                    outcome === "missed" && "text-success font-semibold",
                    outcome === "hit" && "text-success",
                    outcome === "wrong" && "text-destructive",
                  )}
                >
                  {quizOptionOutcomeLabel(outcome, question.kind)}
                </span>
              ) : null}
            </button>
          );
        })}
      </fieldset>
    </>
  );
}

/** 単一選択は選び直し、複数選択は付け外しする。 */
export function toggleChoice(
  selected: readonly string[],
  optionId: string,
  multiple: boolean,
): string[] {
  if (!multiple) return [optionId];
  return selected.includes(optionId)
    ? selected.filter((id) => id !== optionId)
    : [...selected, optionId];
}
