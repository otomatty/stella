// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Tally } from "../src/q01-04-tally";

test("問4 Tally", () => {
  const t = new Tally();
  expect(t.count).toBe(0);
  expect(t.increment()).toBe(1);
  expect(t.increment()).toBe(2);
  expectTypeOf<Tally["count"]>().toEqualTypeOf<number>();
  expectTypeOf<Tally["increment"]>().toEqualTypeOf<() => number>();
});

test("境界と組み合わせ", () => {
  const a = new Tally();
  const b = new Tally();
  a.increment();
  expect(a.increment()).toBe(2);
  expect(b.count).toBe(0);
});
