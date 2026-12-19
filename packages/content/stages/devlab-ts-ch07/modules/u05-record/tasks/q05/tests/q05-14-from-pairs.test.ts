// このファイルは書き換えないでください
import source from "../src/q05-14-from-pairs.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { fromPairs, readColumns } from "../src/q05-14-from-pairs";
test("問14 fromPairs", () => {
  expect(
    fromPairs([
      ["a", 1],
      ["b", 2],
      ["a", 3],
    ]),
  ).toEqual({ a: 3, b: 2 });
  expectTypeOf(fromPairs).parameters.toEqualTypeOf<[readonly [string, number][]]>();
  expectTypeOf(fromPairs).returns.toEqualTypeOf<Record<string, number>>();
});

test("境界と組み合わせ", () => {
  expect(
    fromPairs([
      ["__proto__", 2],
      ["x", 3],
      ["x", 0],
    ]),
  ).toStrictEqual({ ["__proto__"]: 2, x: 0 });
});

test("readColumns の確認", () => {
  expect(
    readColumns(
      [
        ["b", 2],
        ["a", 0],
        ["b", 3],
      ],
      ["a", "x", "b", "a"],
    ),
  ).toStrictEqual([0, null, 3, 0]);
  expect(readColumns([], ["__proto__", "toString"])).toStrictEqual([null, null]);
  expect(readColumns([["__proto__", 5]], ["__proto__", "constructor"])).toStrictEqual([5, null]);
  expect(readColumns([["c", 1]], [])).toStrictEqual([]);
  expectTypeOf(readColumns).toEqualTypeOf<
    (pairs: readonly [string, number][], keys: readonly string[]) => (number | null)[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsfromPairs = typeOperators(source, "fromPairs");
  expect(tagsfromPairs, "fromPairs").toContain("Record");
});
