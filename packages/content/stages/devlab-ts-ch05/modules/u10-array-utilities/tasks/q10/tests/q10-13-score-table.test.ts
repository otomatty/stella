// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { scoreTable, type Student, mergeTables } from "../src/q10-13-score-table";
test("問13 scoreTable", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "佐藤", grade: 2, score: 95 },
  ];
  expect(scoreTable(list)).toEqual({ 山田: 80, 佐藤: 95 });
  expectTypeOf(scoreTable).parameters.toEqualTypeOf<[readonly Student[]]>();
  expectTypeOf(scoreTable).returns.toEqualTypeOf<{ [name: string]: number }>();
});

test("境界と組み合わせ", () => {
  expect(
    scoreTable([
      { name: "海", grade: 1, score: 30 },
      { name: "海", grade: 2, score: 90 },
      { name: "星", grade: 2, score: 0 },
    ]),
  ).toStrictEqual({ 海: 90, 星: 0 });
});

test("mergeTables の確認", () => {
  expect(
    mergeTables(
      Object.freeze([
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ]),
      [{ name: "空", grade: 1, score: 0 }],
    ),
  ).toStrictEqual({ 空: 0, 海: 90, 山: 90 });
  expect(mergeTables()).toStrictEqual({});
  expectTypeOf(mergeTables).toEqualTypeOf<
    (...groups: (readonly Student[])[]) => { [name: string]: number }
  >();
});
