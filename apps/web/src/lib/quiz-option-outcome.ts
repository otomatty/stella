import type { QuestionKind } from "@stella/shared/cms/types";

export type QuizOptionOutcome = "hit" | "missed" | "wrong" | "none";

export function quizOptionOutcome(selected: boolean, correct: boolean): QuizOptionOutcome {
  if (correct) return selected ? "hit" : "missed";
  return selected ? "wrong" : "none";
}

/**
 * 解答のあとに選択肢へ添える言葉。選んだ選択肢も正誤を言葉で示し、色だけに頼らない
 * (読み上げでも、誤って選んだ選択肢を区別できるようにする)。
 */
export function quizOptionOutcomeLabel(
  outcome: QuizOptionOutcome,
  kind: QuestionKind,
): string | null {
  if (outcome === "hit") return "正解・あなたの回答";
  if (outcome === "wrong") return "不正解・あなたの回答";
  if (outcome === "missed") return kind === "multiple" ? "選び忘れ" : "正解";
  return null;
}
