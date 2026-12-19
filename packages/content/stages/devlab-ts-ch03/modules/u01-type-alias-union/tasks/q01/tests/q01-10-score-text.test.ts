// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { scoreText, type Score, scoreLine } from "../src/q01-10-score-text";
test("問10 scoreText", () => {
  expectTypeOf<Score>().toEqualTypeOf<number | "欠席">();
  expect(scoreText(80)).toBe("80点");
  expect(scoreText("欠席")).toBe("欠席");
  expectTypeOf(scoreText).parameters.toEqualTypeOf<[Score]>();
  expectTypeOf(scoreText).returns.toEqualTypeOf<string>();
});

test("scoreLine の確認", () => {
  expect(scoreLine({ name: " 空 ", score: 0 })).toBe("空：0点");
  expect(scoreLine({ name: "月", score: "欠席" })).toBe("月：欠席");
  expectTypeOf(scoreLine).toEqualTypeOf<(row: { name: string; score: Score }) => string>();
});
