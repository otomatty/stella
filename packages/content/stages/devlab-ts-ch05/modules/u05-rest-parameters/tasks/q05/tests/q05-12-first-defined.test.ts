// このファイルは書き換えないでください
import source from "../src/q05-12-first-defined.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { firstDefined, nameFrom } from "../src/q05-12-first-defined";
test("問12 firstDefined", () => {
  expect(firstDefined(undefined, "a", "b")).toBe("a");
  expect(firstDefined(undefined)).toBeUndefined();
  expectTypeOf(firstDefined).parameters.toEqualTypeOf<(string | undefined)[]>();
  expectTypeOf(firstDefined).returns.toEqualTypeOf<string | undefined>();
});

test("nameFrom の確認", () => {
  expect(nameFrom("匿名", undefined, " ", " 海 ", "星")).toBe("海");
  expect(nameFrom("なし")).toBe("なし");
  expect(nameFrom("なし", "  ", undefined)).toBe("なし");
  expectTypeOf(nameFrom).toEqualTypeOf<
    (fallback: string, ...names: (string | undefined)[]) => string
  >();
});

test("境界と組み合わせ", () => {
  expect(firstDefined(undefined, "", "a")).toBe("");
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "firstDefined").params.some((p) => p.type === "RestElement")).toBe(
    true,
  );
});
