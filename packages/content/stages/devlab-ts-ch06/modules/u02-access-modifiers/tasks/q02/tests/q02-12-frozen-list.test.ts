// このファイルは書き換えないでください
import source from "../src/q02-12-frozen-list.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { FrozenList } from "../src/q02-12-frozen-list";

test("問12 FrozenList", () => {
  const source = ["a", "b"];
  const list = new FrozenList(source);
  source.push("c");
  expect(list.size()).toBe(2);
  expect(list.at(1)).toBe("b");
  expect(list.at(5)).toBeUndefined();
  // @ts-expect-error items は private
  expectTypeOf<FrozenList>().toHaveProperty("items");
  expectTypeOf(FrozenList).constructorParameters.toEqualTypeOf<[items: readonly string[]]>();
});

test("状態の変化と境界", () => {
  const src = ["a", "b", "c"];
  const x = new FrozenList(src);
  src.pop();
  expect(x.copy(1)).toStrictEqual(["b", "c"]);
  x.copy().pop();
  expect(x.copy(1, 1)).toStrictEqual(["b"]);
  expect(x.copy(0, 0)).toStrictEqual([]);
  expect(x.size()).toBe(3);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "FrozenList").privateFields).toBeGreaterThanOrEqual(1);
});
