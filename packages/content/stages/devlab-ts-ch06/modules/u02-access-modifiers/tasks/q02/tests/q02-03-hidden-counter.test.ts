// このファイルは書き換えないでください
import source from "../src/q02-03-hidden-counter.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { HiddenCounter } from "../src/q02-03-hidden-counter";

test("問3 HiddenCounter", () => {
  const c = new HiddenCounter();
  c.increment();
  expect(c.increment()).toBe(2);
  expect(c.current()).toBe(2);
  // @ts-expect-error count は private
  expectTypeOf<HiddenCounter>().toHaveProperty("count");
  expectTypeOf<HiddenCounter["increment"]>().toEqualTypeOf<() => number>();
  expectTypeOf<HiddenCounter["current"]>().toEqualTypeOf<() => number>();
});

test("境界と組み合わせ", () => {
  const a = new HiddenCounter();
  a.increment();
  a.increment();
  expect(a.current()).toBe(2);
  expect(new HiddenCounter().current()).toBe(0);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "HiddenCounter").privateFields).toBeGreaterThanOrEqual(1);
});
