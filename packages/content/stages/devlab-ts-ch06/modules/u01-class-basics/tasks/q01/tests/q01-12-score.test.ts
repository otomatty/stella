// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Score } from "../src/q01-12-score";

test("問12 Score", () => {
  const s = new Score();
  s.add(10);
  s.add(5);
  expect(s.points).toBe(15);
  s.reset();
  expect(s.points).toBe(0);
  expectTypeOf<Score["add"]>().toEqualTypeOf<(n: number) => void>();
  expectTypeOf<Score["reset"]>().toEqualTypeOf<() => void>();
});

test("状態の変化と境界", () => {
  const a = new Score();
  a.add(5);
  a.add(-2);
  expect(a.undo()).toBe(true);
  expect(a.points).toBe(5);
  expect(a.undo()).toBe(true);
  expect(a.points).toBe(0);
  expect(a.undo()).toBe(false);
  a.add(3);
  a.reset();
  expect(a.undo()).toBe(false);
});
