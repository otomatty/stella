// このファイルは書き換えないでください
import source from "../src/q03-19-empty-patch.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { emptyPatch, type Options, undoPatch } from "../src/q03-19-empty-patch";
test("問19 emptyPatch", () => {
  expect(emptyPatch()).toEqual({});
  expectTypeOf(emptyPatch).parameters.toEqualTypeOf<[]>();
  expectTypeOf(emptyPatch).returns.toEqualTypeOf<Partial<Options>>();
});

test("undoPatch の確認", () => {
  expect(
    undoPatch(
      Object.freeze({ size: 0, color: "", bold: false }),
      { size: 4, color: "青" },
      { bold: true, color: "" },
    ),
  ).toStrictEqual({ size: 0, bold: false });
  expect(
    undoPatch({ size: 12, color: "red", bold: true }, { color: "黒" }, { color: "red" }),
  ).toStrictEqual({});
  expect(undoPatch({ size: 0, color: "", bold: false })).toStrictEqual({});
  expect(
    undoPatch({ size: 12, color: "red", bold: true }, { size: 0, color: "", bold: false }),
  ).toStrictEqual({ size: 12, color: "red", bold: true });
  expectTypeOf(undoPatch).toEqualTypeOf<
    (original: Readonly<Options>, ...patches: Partial<Options>[]) => Partial<Options>
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsemptyPatch = typeOperators(source, "emptyPatch");
  expect(tagsemptyPatch, "emptyPatch").toContain("Partial");
});
