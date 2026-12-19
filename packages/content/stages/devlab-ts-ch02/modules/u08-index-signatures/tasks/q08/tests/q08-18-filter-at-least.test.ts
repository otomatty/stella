// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { filterAtLeast, honors } from "../src/q08-18-filter-at-least";
test("問18 filterAtLeast", () => {
  expect(filterAtLeast({ a: 1, b: 5, c: 3 }, 3)).toEqual({ b: 5, c: 3 });
  expectTypeOf(filterAtLeast).parameters.toEqualTypeOf<[{ [key: string]: number }, number]>();
  expectTypeOf(filterAtLeast).returns.toEqualTypeOf<{ [key: string]: number }>();
});

test("honors の確認", () => {
  expect(honors(Object.freeze({ a: 65, b: 90, c: 90, d: 60 }), 65)).toStrictEqual([
    ["b", 90],
    ["c", 90],
    ["a", 65],
  ]);
  expect(honors({ x: 0, y: -1 }, 0)).toStrictEqual([["x", 0]]);
  expect(honors({}, 1)).toStrictEqual([]);
  expectTypeOf(honors).toEqualTypeOf<
    (scores: { [name: string]: number }, min: number) => [string, number][]
  >();
});

test("ちょうど境界の項目を含める", () => {
  expect(filterAtLeast({ ["__proto__"]: 3, a: 2 }, 3)).toStrictEqual({ ["__proto__"]: 3 });
});
