// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { setScore } from "../src/q08-03-set-score";
test("問3 setScore", () => {
  const scores = { 山田: 80 };
  expect(setScore(scores, "佐藤", 70)).toEqual({ 山田: 80, 佐藤: 70 });
  expect(setScore(scores, "山田", 90)).toEqual({ 山田: 90 });
  expect(scores).toEqual({ 山田: 80 });
  expectTypeOf(setScore).parameters.toEqualTypeOf<[{ [name: string]: number }, string, number]>();
  expectTypeOf(setScore).returns.toEqualTypeOf<{ [name: string]: number }>();
});

test("同じキーを更新しても元の記録を壊さない", () => {
  expect(setScore(Object.freeze({ a: 2 }), "a", 0)).toStrictEqual({ a: 0 });
  expect(setScore({}, "__proto__", 1)).toStrictEqual({ ["__proto__"]: 1 });
});
