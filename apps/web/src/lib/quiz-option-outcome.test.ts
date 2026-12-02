import { describe, expect, it } from "vitest";

import { quizOptionOutcome, quizOptionOutcomeLabel } from "@/lib/quiz-option-outcome";

describe("quizOptionOutcome", () => {
  it.each([
    { selected: true, correct: true, outcome: "hit" },
    { selected: false, correct: true, outcome: "missed" },
    { selected: true, correct: false, outcome: "wrong" },
    { selected: false, correct: false, outcome: "none" },
  ])("$selected / $correct → $outcome", ({ selected, correct, outcome }) => {
    expect(quizOptionOutcome(selected, correct)).toBe(outcome);
  });
});

describe("quizOptionOutcomeLabel", () => {
  it("選んだ選択肢にも正誤を言葉で添え、選び忘れは複数選択だけ「選び忘れ」と書く", () => {
    expect(quizOptionOutcomeLabel("hit", "multiple")).toBe("正解・あなたの回答");
    expect(quizOptionOutcomeLabel("wrong", "multiple")).toBe("不正解・あなたの回答");
    expect(quizOptionOutcomeLabel("missed", "multiple")).toBe("選び忘れ");
    expect(quizOptionOutcomeLabel("missed", "single")).toBe("正解");
    expect(quizOptionOutcomeLabel("none", "single")).toBeNull();
  });
});
