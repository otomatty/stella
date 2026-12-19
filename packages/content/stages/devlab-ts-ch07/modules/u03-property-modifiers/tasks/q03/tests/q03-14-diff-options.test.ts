// このファイルは書き換えないでください
import source from "../src/q03-14-diff-options.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { diffOptions, type Options } from "../src/q03-14-diff-options";
test("問14 diffOptions", () => {
  const a: Options = { size: 12, color: "black", bold: false };
  expect(diffOptions(a, { ...a, size: 20 })).toEqual({ size: 20 });
  expect(diffOptions(a, a)).toEqual({});
  expectTypeOf(diffOptions).parameters.toEqualTypeOf<[Options, Options]>();
  expectTypeOf(diffOptions).returns.toEqualTypeOf<Partial<Options>>();
});

test("境界と組み合わせ", () => {
  expect(
    diffOptions({ size: 12, color: "red", bold: true }, { size: 0, color: "", bold: false }),
  ).toStrictEqual({ size: 0, color: "", bold: false });
  expect(
    diffOptions({ size: 0, color: "", bold: false }, { size: 0, color: "", bold: false }),
  ).toStrictEqual({});
});

test("指定された型の作り方を確認する", () => {
  const tagsdiffOptions = typeOperators(source, "diffOptions");
  expect(tagsdiffOptions, "diffOptions").toContain("Partial");
});
