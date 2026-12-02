import type { SrsAnswerMode, SrsTodaySummary } from "@stella/shared/srs/types";

type ReviewQuestion = SrsTodaySummary["questions"][number];

export interface ReviewQueueEntry {
  question: ReviewQuestion;
  mode: SrsAnswerMode;
}

/** 今日の復習の出題順。夜の解き直し (朝の誤答) を先に出す。 */
export function buildReviewQueue(questions: readonly ReviewQuestion[]): ReviewQueueEntry[] {
  const entries = questions.map(
    (question): ReviewQueueEntry => ({
      question,
      mode: question.relearn ? "relearn" : "daily",
    }),
  );
  return [
    ...entries.filter((entry) => entry.mode === "relearn"),
    ...entries.filter((entry) => entry.mode !== "relearn"),
  ];
}

export function queueRetry(
  queue: ReviewQueueEntry[],
  entry: ReviewQueueEntry,
  correct: boolean,
  inTraining: boolean,
): ReviewQueueEntry[] {
  if (correct || entry.mode === "retry") return queue;
  return [...queue, { question: { ...entry.question, in_training: inTraining }, mode: "retry" }];
}
