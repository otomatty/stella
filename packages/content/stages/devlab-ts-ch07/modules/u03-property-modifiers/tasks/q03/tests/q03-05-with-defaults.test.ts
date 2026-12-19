// このファイルは書き換えないでください
import source from "../src/q03-05-with-defaults.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { withDefaults, type Options } from "../src/q03-05-with-defaults";
test("問5 withDefaults", () => {
  expect(withDefaults({ size: 20 })).toEqual({ size: 20, color: "black", bold: false });
  expect(withDefaults({})).toEqual({ size: 12, color: "black", bold: false });
  expectTypeOf(withDefaults).parameters.toEqualTypeOf<[Partial<Options>]>();
  expectTypeOf(withDefaults).returns.toEqualTypeOf<Options>();
});

test("境界と組み合わせ", () => {
  expect(withDefaults({ size: 0, color: "", bold: false })).toStrictEqual({
    size: 0,
    color: "",
    bold: false,
  });
  expect(withDefaults({})).not.toBe(withDefaults({}));
});

test("指定された型の作り方を確認する", () => {
  const tagswithDefaults = typeOperators(source, "withDefaults");
  expect(tagswithDefaults, "withDefaults").toContain("Partial");
});
