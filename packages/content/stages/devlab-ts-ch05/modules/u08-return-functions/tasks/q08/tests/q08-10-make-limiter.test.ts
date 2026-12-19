// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeLimiter, limitedId } from "../src/q08-10-make-limiter";
test("問10 makeLimiter", () => {
  const allow = makeLimiter(2);
  expect(allow()).toBe(true);
  expect(allow()).toBe(true);
  expect(allow()).toBe(false);
  expectTypeOf(makeLimiter).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(makeLimiter).returns.toEqualTypeOf<() => boolean>();
});

test("limitedId の確認", () => {
  expectTypeOf(limitedId).toEqualTypeOf<
    (prefix: string, max: number) => () => string | undefined
  >();
  const a = limitedId("A", 2);
  const b = limitedId("B", 1);
  expect([a(), b(), a(), b(), a()]).toStrictEqual(["A-1", "B-1", "A-2", undefined, undefined]);
  expect(limitedId("X", 0)()).toBeUndefined();
});
