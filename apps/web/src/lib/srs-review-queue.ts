import type { SrsAnswerMode, SrsTodaySummary } from "@stella/shared/srs/types";

type ReviewQuestion = SrsTodaySummary["questions"][number];
export type ReviewMode = Extract<SrsAnswerMode, "daily" | "training">;

export interface ReviewQueueEntry {
  question: ReviewQuestion;
  mode: SrsAnswerMode;
}

export function buildReviewQueue(
  questions: readonly ReviewQuestion[],
  mode: ReviewMode,
): ReviewQueueEntry[] {
  const entries = questions.map(
    (question): ReviewQueueEntry => ({
      question,
      mode: mode === "daily" && question.relearn ? "relearn" : mode,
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
