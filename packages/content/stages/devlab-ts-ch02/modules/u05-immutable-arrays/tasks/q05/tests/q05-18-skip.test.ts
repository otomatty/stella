// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { skip, page } from "../src/q05-18-skip";
test("問18 skip", () => {
  expect(skip([1, 2, 3, 4], 2)).toEqual([3, 4]);
  expect(skip([1], 5)).toEqual([]);
  expectTypeOf(skip).parameters.toEqualTypeOf<[readonly number[], number]>();
  expectTypeOf(skip).returns.toEqualTypeOf<number[]>();
});

test("page の確認", () => {
  expect(page(Object.freeze([1, 2, 3, 4]), {})).toStrictEqual({ items: [1, 2, 3], more: true });
  expect(page([1, 2, 3, 4], { page: 2, size: 2 })).toStrictEqual({ items: [3, 4], more: false });
  expect(page([2], { page: 2 })).toStrictEqual({ items: [], more: false });
  expect(() => page([1], { size: 0 })).toThrow(Error);
  expect(() => page([1], { page: 0 })).toThrow(Error);
  expect(() => page([], { page: 1.2 })).toThrow(Error);
  expectTypeOf(page).toEqualTypeOf<
    (
      numbers: readonly number[],
      options: { page?: number; size?: number },
    ) => { items: number[]; more: boolean }
  >();
});
