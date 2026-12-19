// このファイルは書き換えないでください
import source from "../src/q05-13-filter-record.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { filterRecord, sumAbove } from "../src/q05-13-filter-record";
test("問13 filterRecord", () => {
  expect(filterRecord({ a: 1, b: 5 }, 3)).toEqual({ b: 5 });
  expectTypeOf(filterRecord).parameters.toEqualTypeOf<[Record<string, number>, number]>();
  expectTypeOf(filterRecord).returns.toEqualTypeOf<Record<string, number>>();
});

test("境界と組み合わせ", () => {
  expect(filterRecord(Object.freeze({ a: 0, b: -1, ["__proto__"]: 1 }), 0)).toStrictEqual({
    a: 0,
    ["__proto__"]: 1,
  });
});

test("sumAbove の確認", () => {
  expect(
    sumAbove(
      [
        { a: 1, b: 2 },
        { a: 3, b: 1 },
      ],
      1,
    ),
  ).toBe(7);
  expect(sumAbove([{ a: 1 }, { a: 3 }], 2)).toBe(3);
  expect(sumAbove([], 0)).toBe(0);
  expectTypeOf(sumAbove).toEqualTypeOf<
    (tables: readonly Record<string, number>[], min: number) => number
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsfilterRecord = typeOperators(source, "filterRecord");
  expect(tagsfilterRecord, "filterRecord").toContain("Record");
});
