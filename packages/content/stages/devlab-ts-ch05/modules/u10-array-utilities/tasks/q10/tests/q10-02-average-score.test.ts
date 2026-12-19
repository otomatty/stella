// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { averageScore, type Student } from "../src/q10-02-average-score";
test("問2 averageScore", () => {
  expect(
    averageScore([
      { name: "山田", grade: 1, score: 80 },
      { name: "佐藤", grade: 2, score: 90 },
    ]),
  ).toBe(85);
  expect(averageScore([])).toBe(0);
  expectTypeOf(averageScore).parameters.toEqualTypeOf<[readonly Student[]]>();
  expectTypeOf(averageScore).returns.toEqualTypeOf<number>();
});

test("同名の生徒、0点、境界の得点と空配列", () => {
  const a = Object.freeze({ name: "空", grade: 2, score: 0 });
  const b = Object.freeze({ name: "海", grade: 1, score: 90 });
  const c = Object.freeze({ name: "空", grade: 2, score: 60 });
  const students = Object.freeze([a, b, c]);
  expect(averageScore(students)).toStrictEqual(50);
  expect(averageScore([])).toStrictEqual(0);
});
