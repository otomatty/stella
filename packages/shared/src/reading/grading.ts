import type { ReadingQuestion } from "./question.js";

export const READING_PASS_SCORE = 70;

/**
 * 設問 1 問の採点規則: 正解集合と選択集合の完全一致 (順不同・重複無視)。
 */
export function isExactSelection<T>(correct: ReadonlySet<T>, selected: ReadonlySet<T>): boolean {
  return correct.size === selected.size && [...correct].every((id) => selected.has(id));
}

interface ReadingAnswerResult {
  questionId: string;
  selected: number[];
  correct: boolean;
  correctOptions: number[];
  explanation: string;
}

type ReadingGradeResult = { ok: true; value: ReadingAnswerResult[] } | { ok: false; error: string };

export function gradeReadingAnswers(
  raw: unknown,
  questions: readonly ReadingQuestion[],
): ReadingGradeResult {
  if (
    !questions.length ||
    !raw ||
    typeof raw !== "object" ||
    !("answers" in raw) ||
    !Array.isArray(raw.answers) ||
    raw.answers.length !== questions.length
  ) {
    return { ok: false, error: "すべての問題に回答してください" };
  }
  const byId = new Map(questions.map((question) => [question.id, question]));
  const results: ReadingAnswerResult[] = [];
  const invalidAnswer = { ok: false, error: "クイズの回答を確認してください" } as const;
  const answers: unknown[] = raw.answers;
  for (const answer of answers) {
    if (
      !answer ||
      typeof answer !== "object" ||
      !("questionId" in answer) ||
      typeof answer.questionId !== "string" ||
      !("selected" in answer) ||
      !Array.isArray(answer.selected) ||
      !answer.selected.length
    ) {
      return invalidAnswer;
    }
    const question = byId.get(answer.questionId);
    const selected: unknown[] = answer.selected;
    if (
      !question ||
      (question.kind === "single" && selected.length !== 1) ||
      new Set(selected).size !== selected.length ||
      !selected.every(
        (index: unknown): index is number =>
          typeof index === "number" &&
          Number.isInteger(index) &&
          index >= 0 &&
          index < question.options.length,
      )
    ) {
      return invalidAnswer;
    }
    byId.delete(question.id);
    const correctOptions = question.options.flatMap(({ correct }, index) =>
      correct ? [index] : [],
    );
    results.push({
      questionId: question.id,
      selected,
      correct: isExactSelection(new Set(correctOptions), new Set(selected)),
      correctOptions,
      explanation: question.explanation,
    });
  }
  return { ok: true, value: results };
}

export function readingScore(results: readonly Pick<ReadingAnswerResult, "correct">[]) {
  if (!results.length) return { score: 0, passed: false };
  const correctCount = results.filter(({ correct }) => correct).length;
  const score = Math.round((100 * correctCount) / results.length);
  return { score, passed: score >= READING_PASS_SCORE };
}
