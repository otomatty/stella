// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { firstOr, selectLabel } from "../src/q02-19-first-or";
test("問19 firstOr", () => {
  expect(firstOr(["a"], "なし")).toBe("a");
  expect(firstOr([], "なし")).toBe("なし");
  expectTypeOf(firstOr).parameters.toEqualTypeOf<[readonly string[], string]>();
  expectTypeOf(firstOr).returns.toEqualTypeOf<string>();
});

test("selectLabel の確認", () => {
  expect(selectLabel([" a "], { name: "a" }, "予備")).toBe(false);
  expect(selectLabel([], { name: "A" }, "B")).toBe(true);
  expectTypeOf(selectLabel).toEqualTypeOf<
    (labels: readonly string[], target: { name: string }, fallback: string) => boolean
  >();
  const obj = { name: "x" };
  expect(selectLabel([" ", " a ", "b"], obj, "z")).toBe(true);
  expect(obj.name).toBe("a");
  expect(selectLabel([" "], obj, "z")).toBe(true);
  expect(obj.name).toBe("z");
});
