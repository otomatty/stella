// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { totalScore, type Student, meanOf } from "../src/q10-16-total-score";
test("問16 totalScore", () => {
  expect(
    totalScore([
      { name: "山田", grade: 1, score: 80 },
      { name: "佐藤", grade: 2, score: 95 },
    ]),
  ).toBe(175);
  expect(totalScore([])).toBe(0);
  expectTypeOf(totalScore).parameters.toEqualTypeOf<[readonly Student[]]>();
  expectTypeOf(totalScore).returns.toEqualTypeOf<number>();
});

test("meanOf の確認", () => {
  expect(
    meanOf(
      Object.freeze([
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ]),
      (s) => s.grade === 1,
    ),
  ).toBe(75);
  expect(
    meanOf(
      [
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ],
      (s) => s.score === 0,
    ),
  ).toBeUndefined();
  expect(meanOf([{ name: "星", grade: 2, score: 0 }], () => true)).toBe(0);
  expectTypeOf(meanOf).toEqualTypeOf<
    (students: readonly Student[], accept: (student: Student) => boolean) => number | undefined
  >();
  const names: string[] = [];
  expect(
    meanOf(
      Object.freeze([
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ]),
      (s) => {
        names.push(s.name);
        return true;
      },
    ),
  ).toBe(80);
  expect(names).toStrictEqual(["空", "海", "山"]);
});
