// このファイルは書き換えないでください
import source from "../src/q05-12-map-record.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { mapRecord } from "../src/q05-12-map-record";
test("問12 mapRecord", () => {
  expect(mapRecord({ a: 1, b: 2 }, (n) => n * 10)).toEqual({ a: 10, b: 20 });
  expectTypeOf(mapRecord).parameters.toEqualTypeOf<
    [Record<string, number>, (n: number) => number]
  >();
  expectTypeOf(mapRecord).returns.toEqualTypeOf<Record<string, number>>();
});

test("境界と組み合わせ", () => {
  expect(mapRecord(Object.freeze({ a: 1, b: 0 }), (n) => n * n - 1)).toStrictEqual({ a: 0, b: -1 });
  expect(mapRecord({ ["__proto__"]: 1 }, (n) => n + 3)).toStrictEqual({ ["__proto__"]: 4 });
});

test("指定された型の作り方を確認する", () => {
  const tagsmapRecord = typeOperators(source, "mapRecord");
  expect(tagsmapRecord, "mapRecord").toContain("Record");
});
