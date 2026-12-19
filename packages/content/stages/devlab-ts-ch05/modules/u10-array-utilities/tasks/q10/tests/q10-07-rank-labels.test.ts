// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { rankLabels, type Student } from "../src/q10-07-rank-labels";
test("問7 rankLabels", () => {
  const list = [
    { name: "山田", grade: 1, score: 80 },
    { name: "佐藤", grade: 2, score: 95 },
  ];
  expect(rankLabels(list)).toEqual(["1位 佐藤", "2位 山田"]);
  expectTypeOf(rankLabels).parameters.toEqualTypeOf<[readonly Student[]]>();
  expectTypeOf(rankLabels).returns.toEqualTypeOf<string[]>();
});

test("境界と組み合わせ", () => {
  expect(
    rankLabels(
      Object.freeze([
        { name: "空", grade: 1, score: 60 },
        { name: "海", grade: 2, score: 90 },
        { name: "山", grade: 1, score: 90 },
      ]),
    ),
  ).toStrictEqual(["1位 海", "2位 山", "3位 空"]);
});
