// このファイルは書き換えないでください
import source from "../src/q07-05-levels.ts?raw";
import { constLiteral } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { LEVELS, isLevel } from "../src/q07-05-levels";
test("問5 LEVELS", () => {
  expect(LEVELS).toEqual([1, 2, 3]);
  expectTypeOf<typeof LEVELS>().toEqualTypeOf<readonly [1, 2, 3]>();
});

test("isLevel の確認", () => {
  expect(isLevel(1)).toBe(true);
  expect(isLevel(2)).toBe(true);
  expect(isLevel(3)).toBe(true);
  expect(isLevel(0)).toBe(false);
  expect(isLevel(2.5)).toBe(false);
  expectTypeOf(isLevel).toEqualTypeOf<(value: number) => boolean>();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "LEVELS")).toBe(true);
});
