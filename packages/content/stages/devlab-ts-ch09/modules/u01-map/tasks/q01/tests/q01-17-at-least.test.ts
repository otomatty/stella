// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { atLeast, splitScores } from "../src/q01-17-at-least";
test("問17 atLeast", () => {
  const scores = new Map([
    ["山田", 80],
    ["佐藤", 65],
    ["鈴木", 70],
  ]);
  expect([...atLeast(scores, 70).keys()]).toEqual(["山田", "鈴木"]);
  expect(scores.size).toBe(3);
  expectTypeOf(atLeast).parameters.toEqualTypeOf<[Map<string, number>, number]>();
  expectTypeOf(atLeast).returns.toEqualTypeOf<Map<string, number>>();
});

test("splitScores の確認", () => {
  expectTypeOf(splitScores).toEqualTypeOf<
    (
      scores: Map<string, number>,
      min: number,
    ) => { passed: Map<string, number>; other: Map<string, number>; total: number }
  >();
  const m = new Map<string, number>([
    ["a", 3],
    ["b", -2],
    ["x", 0],
  ]);
  const out = splitScores(m, 0);
  expect([...out.passed]).toStrictEqual([
    ["a", 3],
    ["x", 0],
  ]);
  expect([...out.other]).toStrictEqual([["b", -2]]);
  expect(out.total).toBe(3);
  out.other.clear();
  expect(m.size).toBe(3);
  expect(splitScores(m, 4).passed.size).toBe(0);
  expect(splitScores(new Map(), 0).total).toBe(0);
});
