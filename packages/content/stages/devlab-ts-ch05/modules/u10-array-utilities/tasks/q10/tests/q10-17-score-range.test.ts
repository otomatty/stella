// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { scoreRange, type Student, rangeByGrade } from "../src/q10-17-score-range";
test("問17 scoreRange", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "佐藤", grade: 2, score: 95 },
    { name: "鈴木", grade: 1, score: 60 },
  ];
  expect(scoreRange(list)).toEqual([60, 95]);
  expect(() => scoreRange([])).toThrow(Error);
  expectTypeOf(scoreRange).parameters.toEqualTypeOf<[readonly Student[]]>();
  expectTypeOf(scoreRange).returns.toEqualTypeOf<[number, number]>();
});

test("rangeByGrade の確認", () => {
  expect(
    rangeByGrade(
      1,
      [
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
      ],
      [{ name: "山", grade: 1, score: 90 }],
    ),
  ).toStrictEqual([60, 90]);
  expect(rangeByGrade(2, [{ name: "星", grade: 2, score: 0 }])).toStrictEqual([0, 0]);
  expect(
    rangeByGrade(3, [
      { name: "空", grade: 1, score: 60 },
      { name: "海", grade: 2, score: 90 },
      { name: "山", grade: 1, score: 90 },
    ]),
  ).toBeUndefined();
  expectTypeOf(rangeByGrade).toEqualTypeOf<
    (grade: number, ...groups: (readonly Student[])[]) => [number, number] | undefined
  >();
});
