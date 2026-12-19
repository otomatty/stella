// このファイルは書き換えないでください
import source from "../src/q03-06-patch-options.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { patchOptions, type Options } from "../src/q03-06-patch-options";
test("問6 patchOptions", () => {
  const options: Options = { size: 12, color: "red", bold: false };
  expect(patchOptions(options, { bold: true })).toEqual({ size: 12, color: "red", bold: true });
  expect(options.bold).toBe(false);
  expectTypeOf(patchOptions).parameters.toEqualTypeOf<[Options, Partial<Options>]>();
  expectTypeOf(patchOptions).returns.toEqualTypeOf<Options>();
});

test("境界と組み合わせ", () => {
  const x = Object.freeze({ size: 12, color: "red", bold: true });
  expect(patchOptions(x, { size: 0, color: "", bold: false })).toStrictEqual({
    size: 0,
    color: "",
    bold: false,
  });
  expect(patchOptions(x, {})).not.toBe(x);
});

test("指定された型の作り方を確認する", () => {
  const tagspatchOptions = typeOperators(source, "patchOptions");
  expect(tagspatchOptions, "patchOptions").toContain("Partial");
});
