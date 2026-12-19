// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { everyonePassed, type Student, passedGrades } from "../src/q10-15-everyone-passed";
test("問15 everyonePassed", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "鈴木", grade: 1, score: 60 },
  ];
  expect(everyonePassed(list, 60)).toBe(true);
  expect(everyonePassed(list, 70)).toBe(false);
  expectTypeOf(everyonePassed).parameters.toEqualTypeOf<[readonly Student[], number]>();
  expectTypeOf(everyonePassed).returns.toEqualTypeOf<boolean>();
});

test("passedGrades の確認", () => {
  expect(
    passedGrades(
      Object.freeze([
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ]),
      80,
    ),
  ).toStrictEqual([2]);
  expect(
    passedGrades(
      [
        { name: "海", grade: 2, score: 90 },
        { name: "空", grade: 1, score: 60 },
        { name: "山", grade: 1, score: 90 },
      ],
      60,
    ),
  ).toStrictEqual([2, 1]);
  expect(passedGrades([], 0)).toStrictEqual([]);
  expectTypeOf(passedGrades).toEqualTypeOf<
    (students: readonly Student[], border: number) => number[]
  >();
});
