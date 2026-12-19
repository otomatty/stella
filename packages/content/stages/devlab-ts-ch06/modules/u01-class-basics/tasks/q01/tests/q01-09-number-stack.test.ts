// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { NumberStack } from "../src/q01-09-number-stack";

test("問9 NumberStack", () => {
  const s = new NumberStack();
  s.push(1);
  s.push(2);
  expect(s.size()).toBe(2);
  expect(s.pop()).toBe(2);
  expect(s.pop()).toBe(1);
  expect(s.pop()).toBeUndefined();
  expectTypeOf<NumberStack["push"]>().toEqualTypeOf<(n: number) => void>();
  expectTypeOf<NumberStack["pop"]>().toEqualTypeOf<() => number | undefined>();
  expectTypeOf<NumberStack["size"]>().toEqualTypeOf<() => number>();
});

test("境界と組み合わせ", () => {
  const a = new NumberStack();
  const b = new NumberStack();
  a.push(0);
  expect(b.size()).toBe(0);
  expect(a.pop()).toBe(0);
  expect(a.pop()).toBeUndefined();
});
