import { describe, expect, it } from "vitest";
import type { SrsTodaySummary } from "@stella/shared/srs/types";
import { buildReviewQueue, queueRetry } from "./srs-review-queue";

const question = (id: string, relearn = false): SrsTodaySummary["questions"][number] => ({
  id,
  prompt: id,
  kind: "single",
  order: 0,
  points: 1,
  options: [],
  relearn,
  in_training: false,
});

describe("復習と特訓の出題順", () => {
  it("夜の解き直しは先に出し、特訓では training で送る", () => {
    const questions = [question("daily"), question("morning-miss", true)];
    expect(buildReviewQueue(questions, "daily").map(({ mode }) => mode)).toEqual([
      "relearn",
      "daily",
    ]);
    expect(buildReviewQueue(questions, "training").map(({ mode }) => mode)).toEqual([
      "training",
      "training",
    ]);
  });

  it("誤答だけを末尾に足し、もう一度の誤答では増やさない", () => {
    const queue = buildReviewQueue([question("a", true), question("b"), question("c")], "daily");
    const first = queueRetry(queue, queue[0], false, true);
    expect(queueRetry(first, queue[1], true, false)).toBe(first);
    const last = queueRetry(first, queue[2], false, false);
    expect(last.map(({ question, mode }) => [question.id, mode, question.in_training])).toEqual([
      ["a", "relearn", false],
      ["b", "daily", false],
      ["c", "daily", false],
      ["a", "retry", true],
      ["c", "retry", false],
    ]);
    expect(queueRetry(last, last[3], false, true)).toBe(last);
  });
});
