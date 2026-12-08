import { describe, expect, it } from "vitest";
import { gradeReadingAnswers, readingScore } from "./grading.js";
import type { ReadingQuestion } from "./question.js";

const single: ReadingQuestion = {
  id: "q1",
  kind: "single",
  prompt: "問題文",
  options: [
    { label: "正解", correct: true },
    { label: "不正解", correct: false },
  ],
  explanation: "解説",
};
const multiple: ReadingQuestion = {
  ...single,
  id: "q2",
  kind: "multiple",
  options: [...single.options, { label: "もう一つの正解", correct: true }],
};
const invalidAnswer = { ok: false, error: "クイズの回答を確認してください" };

describe("gradeReadingAnswers", () => {
  it("全問正解は 100 点で合格し、結果は回答順に返す", () => {
    const result = gradeReadingAnswers(
      {
        answers: [
          { questionId: multiple.id, selected: [2, 0] },
          { questionId: single.id, selected: [0] },
        ],
      },
      [single, multiple],
    );
    expect(result).toEqual({
      ok: true,
      value: [
        {
          questionId: multiple.id,
          selected: [2, 0],
          correct: true,
          correctOptions: [0, 2],
          explanation: multiple.explanation,
        },
        {
          questionId: single.id,
          selected: [0],
          correct: true,
          correctOptions: [0],
          explanation: single.explanation,
        },
      ],
    });
    if (result.ok) expect(readingScore(result.value)).toEqual({ score: 100, passed: true });
  });

  it("回答数が一致しない場合は全問への回答を求める", () => {
    expect(gradeReadingAnswers({ answers: [] }, [single])).toEqual({
      ok: false,
      error: "すべての問題に回答してください",
    });
  });

  it("問題と回答がともに 0 件の場合は誤りにする", () => {
    expect(gradeReadingAnswers({ answers: [] }, [])).toEqual({
      ok: false,
      error: "すべての問題に回答してください",
    });
  });

  it("知らない questionId を断る", () => {
    expect(
      gradeReadingAnswers({ answers: [{ questionId: "unknown", selected: [0] }] }, [single]),
    ).toEqual(invalidAnswer);
  });

  it("同じ問題への複数の回答を断る", () => {
    const answer = { questionId: single.id, selected: [0] };
    expect(gradeReadingAnswers({ answers: [answer, answer] }, [single, multiple])).toEqual(
      invalidAnswer,
    );
  });

  it("single で 2 つ選ぶと断る", () => {
    expect(
      gradeReadingAnswers({ answers: [{ questionId: single.id, selected: [0, 1] }] }, [single]),
    ).toEqual(invalidAnswer);
  });

  it("single で誤った選択肢を 1 つ選ぶと不正解になる", () => {
    expect(
      gradeReadingAnswers({ answers: [{ questionId: single.id, selected: [1] }] }, [single]),
    ).toEqual({
      ok: true,
      value: [
        {
          questionId: single.id,
          selected: [1],
          correct: false,
          correctOptions: [0],
          explanation: single.explanation,
        },
      ],
    });
  });

  it("選択肢の番号が文字列なら断る", () => {
    expect(
      gradeReadingAnswers({ answers: [{ questionId: single.id, selected: ["0"] }] }, [single]),
    ).toEqual(invalidAnswer);
  });

  it.each([
    ["範囲外", [0, 3]],
    ["負", [-1]],
    ["小数", [0, 1.5]],
    ["重複", [0, 0]],
    ["空", []],
  ])("%s の選択を断る", (_name, selected) => {
    expect(
      gradeReadingAnswers({ answers: [{ questionId: multiple.id, selected }] }, [multiple]),
    ).toEqual(invalidAnswer);
  });

  it("multiple の正解の一部だけを選ぶと不正解になる", () => {
    expect(
      gradeReadingAnswers({ answers: [{ questionId: multiple.id, selected: [2] }] }, [multiple]),
    ).toEqual({
      ok: true,
      value: [
        {
          questionId: multiple.id,
          selected: [2],
          correct: false,
          correctOptions: [0, 2],
          explanation: multiple.explanation,
        },
      ],
    });
  });
});

describe("readingScore", () => {
  it("空の結果を 0 点の不合格にする", () => {
    expect(readingScore([])).toEqual({ score: 0, passed: false });
  });

  it.each([
    [7, 10, 70, true],
    [9, 13, 69, false],
    [11, 16, 69, false],
  ])("%i 問正解 / %i 問を %i 点に丸め、合否を判定する", (correct, total, score, passed) => {
    const results = Array.from({ length: total }, (_, index) => ({ correct: index < correct }));
    expect(readingScore(results)).toEqual({ score, passed });
  });
});
