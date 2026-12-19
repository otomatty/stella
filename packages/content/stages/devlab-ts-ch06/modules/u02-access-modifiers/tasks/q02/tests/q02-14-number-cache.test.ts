// このファイルは書き換えないでください
import source from "../src/q02-14-number-cache.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { NumberCache } from "../src/q02-14-number-cache";

test("問14 NumberCache", () => {
  const c = new NumberCache();
  c.set("a", 1);
  expect(c.get("a")).toBe(1);
  expect(c.has("a")).toBe(true);
  expect(c.has("b")).toBe(false);
  // @ts-expect-error 入れ物は private
  expectTypeOf<NumberCache>().toHaveProperty("data");
});

test("状態の変化と境界", () => {
  const c = new NumberCache();
  const keys: string[] = [];
  expect(
    c.getOrSet("a", (k) => {
      keys.push(k);
      return 0;
    }),
  ).toBe(0);
  expect(
    c.getOrSet("a", (k) => {
      keys.push(k);
      return 9;
    }),
  ).toBe(0);
  expect(c.getOrSet("bb", (k) => k.length)).toBe(2);
  expect(keys).toStrictEqual(["a"]);
  expect(c.get("bb")).toBe(2);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "NumberCache").privateFields).toBeGreaterThanOrEqual(1);
});
