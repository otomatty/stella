// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { scoreTotal, scoreGrade } from "../src/q01-16-score-total";
test("問16 scoreTotal", () => {
  expect(scoreTotal({ math: 80, english: 70, science: 90 })).toBe(240);
  expectTypeOf(scoreTotal).parameters.toEqualTypeOf<
    [{ math: number; english: number; science: number }]
  >();
  expectTypeOf(scoreTotal).returns.toEqualTypeOf<number>();
});

test("scoreGrade の確認", () => {
  expect(scoreGrade({ math: 80, english: 80, science: 79 })).toBe("A");
  expect(scoreGrade({ math: 70, english: 60, science: 50 })).toBe("B");
  expect(scoreGrade({ math: 60, english: 59, science: 59 })).toBe("C");
  expectTypeOf(scoreGrade).toEqualTypeOf<
    (score: { math: number; english: number; science: number }) => "A" | "B" | "C"
  >();
});
