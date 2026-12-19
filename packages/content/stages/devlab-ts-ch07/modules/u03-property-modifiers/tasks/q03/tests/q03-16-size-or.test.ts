// このファイルは書き換えないでください
import source from "../src/q03-16-size-or.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sizeOr, type Options, selectSize } from "../src/q03-16-size-or";
test("問16 sizeOr", () => {
  expect(sizeOr({}, 16)).toBe(16);
  expect(sizeOr({ size: 10 }, 16)).toBe(10);
  expectTypeOf(sizeOr).parameters.toEqualTypeOf<[Partial<Options>, number]>();
  expectTypeOf(sizeOr).returns.toEqualTypeOf<number>();
});

test("selectSize の確認", () => {
  expect(
    selectSize([{ size: 4 }, { color: "" }, { size: 0 }, { size: 9 }], 12, (n) => n <= 4),
  ).toBe(0);
  expect(selectSize([{ size: -1 }, {}], 8, (n) => n > 0)).toBe(8);
  expect(selectSize([], 0, () => true)).toBe(0);
  expectTypeOf(selectSize).toEqualTypeOf<
    (
      patches: readonly Partial<Options>[],
      fallback: number,
      accept: (size: number) => boolean,
    ) => number
  >();
  const log: number[] = [];
  expect(
    selectSize([{}, { size: 2 }, { bold: true }, { size: 3 }], 0, (n) => {
      log.push(n);
      return true;
    }),
  ).toBe(3);
  expect(log).toStrictEqual([2, 3]);
});

test("指定された型の作り方を確認する", () => {
  const tagssizeOr = typeOperators(source, "sizeOr");
  expect(tagssizeOr, "sizeOr").toContain("Partial");
});
