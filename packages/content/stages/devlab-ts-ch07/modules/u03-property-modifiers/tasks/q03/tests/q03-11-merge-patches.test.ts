// このファイルは書き換えないでください
import source from "../src/q03-11-merge-patches.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { mergePatches, type Options, preview } from "../src/q03-11-merge-patches";
test("問11 mergePatches", () => {
  expect(mergePatches({ size: 1 }, { size: 2, bold: true })).toEqual({ size: 2, bold: true });
  expect(mergePatches()).toEqual({});
  expectTypeOf(mergePatches).parameters.toEqualTypeOf<Partial<Options>[]>();
  expectTypeOf(mergePatches).returns.toEqualTypeOf<Partial<Options>>();
});

test("preview の確認", () => {
  expectTypeOf(preview).toEqualTypeOf<
    (base: Readonly<Options>, ...patches: Partial<Options>[]) => Readonly<Options>
  >();
  const original = { size: 12, color: "red", bold: true };
  const a = preview(original, { size: 3 }, { size: 0, bold: false });
  expect(a).toStrictEqual({ size: 0, color: "red", bold: false });
  expect(Object.isFrozen(a)).toBe(true);
  expect(preview(original)).not.toBe(original);
  expect(Object.isFrozen(original)).toBe(false);
});

test("指定された型の作り方を確認する", () => {
  const tagsmergePatches = typeOperators(source, "mergePatches");
  expect(tagsmergePatches, "mergePatches").toContain("Partial");
});
