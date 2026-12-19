// このファイルは書き換えないでください
import source from "../src/q03-17-describe-options.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { describeOptions, type Options, descriptions } from "../src/q03-17-describe-options";
test("問17 describeOptions", () => {
  expect(describeOptions({ size: 12, color: "black", bold: true })).toBe("12px black 太字");
  expect(describeOptions({ size: 10, color: "red", bold: false })).toBe("10px red");
  expectTypeOf(describeOptions).parameters.toEqualTypeOf<[Readonly<Options>]>();
  expectTypeOf(describeOptions).returns.toEqualTypeOf<string>();
});

test("descriptions の確認", () => {
  expect(
    descriptions(Object.freeze({ size: 12, color: "red", bold: true }), [
      { size: 0 },
      {},
      { bold: false },
      { color: "黒" },
    ]),
  ).toStrictEqual(["0px red 太字", "0px red", "0px 黒"]);
  expect(descriptions({ size: 0, color: "", bold: false }, [{ bold: false }])).toStrictEqual([]);
  expect(descriptions({ size: 12, color: "red", bold: true }, [])).toStrictEqual([]);
  expectTypeOf(descriptions).toEqualTypeOf<
    (start: Readonly<Options>, changes: readonly Partial<Options>[]) => string[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsdescribeOptions = typeOperators(source, "describeOptions");
  expect(tagsdescribeOptions, "describeOptions").toContain("Readonly");
});
