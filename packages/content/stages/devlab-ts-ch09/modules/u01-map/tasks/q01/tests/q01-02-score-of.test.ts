// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { scoreOf } from "../src/q01-02-score-of";
test("問2 scoreOf", () => {
  const scores = new Map([["山田", 80]]);
  expect(scoreOf(scores, "山田")).toBe(80);
  expect(scoreOf(scores, "鈴木")).toBe(0);
  expectTypeOf(scoreOf).parameters.toEqualTypeOf<[Map<string, number>, string]>();
  expectTypeOf(scoreOf).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  expect(
    scoreOf(
      new Map<string, number>([
        ["a", 3],
        ["b", -2],
        ["x", 0],
      ]),
      "b",
    ),
  ).toBe(-2);
  expect(scoreOf(new Map<string, number>(), "x")).toBe(0);
});
