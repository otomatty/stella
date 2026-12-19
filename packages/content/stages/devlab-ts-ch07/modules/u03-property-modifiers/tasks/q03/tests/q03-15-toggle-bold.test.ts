// このファイルは書き換えないでください
import source from "../src/q03-15-toggle-bold.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toggleBold, type Options, switchBold } from "../src/q03-15-toggle-bold";
test("問15 toggleBold", () => {
  expect(toggleBold({ size: 12, color: "black", bold: false }).bold).toBe(true);
  expectTypeOf(toggleBold).parameters.toEqualTypeOf<[Readonly<Options>]>();
  expectTypeOf(toggleBold).returns.toEqualTypeOf<Options>();
});

test("switchBold の確認", () => {
  expectTypeOf(switchBold).toEqualTypeOf<
    (input: Readonly<Options>, n: number) => Readonly<Options>[]
  >();
  const input = Object.freeze({ size: 12, color: "red", bold: true });
  const rows = switchBold(input, 3);
  expect(rows.map((x) => x.bold)).toStrictEqual([false, true, false]);
  expect(rows.every((x) => Object.isFrozen(x))).toBe(true);
  expect(switchBold(input, 0)).toStrictEqual([]);
  expect(input.bold).toBe(true);
});

test("指定された型の作り方を確認する", () => {
  const tagstoggleBold = typeOperators(source, "toggleBold");
  expect(tagstoggleBold, "toggleBold").toContain("Readonly");
});
