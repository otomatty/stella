// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { hasPerfect, type Student, perfectGrades } from "../src/q10-14-has-perfect";
test("問14 hasPerfect", () => {
  expect(hasPerfect([{ name: "山田", grade: 1, score: 100 }])).toBe(true);
  expect(hasPerfect([{ name: "山田", grade: 1, score: 99 }])).toBe(false);
  expectTypeOf(hasPerfect).parameters.toEqualTypeOf<[readonly Student[]]>();
  expectTypeOf(hasPerfect).returns.toEqualTypeOf<boolean>();
});

test("perfectGrades の確認", () => {
  expect(
    perfectGrades([
      { name: "a", grade: 2, score: 100 },
      { name: "b", grade: 1, score: 100 },
      { name: "c", grade: 2, score: 100 },
    ]),
  ).toStrictEqual([1, 2]);
  expect(
    perfectGrades(
      Object.freeze([
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ]),
    ),
  ).toStrictEqual([]);
  expect(perfectGrades([])).toStrictEqual([]);
  expectTypeOf(perfectGrades).toEqualTypeOf<(students: readonly Student[]) => number[]>();
});
