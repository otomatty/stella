// このファイルは書き換えないでください
import source from "../src/q06-07-first-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { firstOf, firstName } from "../src/q06-07-first-of";
test("問7 firstOf", () => {
  expect(firstOf(["a", "b"])).toBe("a");
  expect(firstOf([])).toBeUndefined();
  expectTypeOf(firstOf).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(firstOf).returns.toEqualTypeOf<string | undefined>();
});

test("firstName の確認", () => {
  expect(firstName([" 空 ", "次"])).toBe("空");
  expect(firstName([])).toBe("匿名");
  expect(firstName([""])).toBe("");

  expectTypeOf(firstName).toEqualTypeOf<(names: readonly string[]) => string>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "firstOf").params.filter((p) => p.type === "ArrayPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
