// このファイルは書き換えないでください
import source from "../src/q08-11-map-values.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { mapValues, eachGroup } from "../src/q08-11-map-values";
test("問11 mapValues", () => {
  const record: Record<string, number> = { a: 1, b: 2 };
  expect(mapValues(record, (n) => String(n))).toEqual({ a: "1", b: "2" });
  expectTypeOf(mapValues(record, (n) => n > 1)).toEqualTypeOf<Record<string, boolean>>();
});

test("境界と組み合わせ", () => {
  expect(mapValues({ ["__proto__"]: false, a: true }, (x) => (x ? "yes" : "no"))).toStrictEqual({
    ["__proto__"]: "no",
    a: "yes",
  });
  expect(mapValues({}, () => 0)).toStrictEqual({});
});

test("eachGroup の確認", () => {
  const tags = typeOperators(source, "eachGroup");
  expect(tags).toContain("ReturnType");
  expect(tags.some((tag) => tag.startsWith("typeof "))).toBe(true);
  const unusual = eachGroup({ ["__proto__"]: [2], constructor: [3] }, (x) => ({ n: x * 2 }));
  expect(Object.keys(unusual).sort()).toStrictEqual(["__proto__", "constructor"]);
  expect(Object.entries(unusual)).toContainEqual(["__proto__", [{ n: 4 }]]);
  expect(Object.entries(unusual)).toContainEqual(["constructor", [{ n: 6 }]]);
  expect(eachGroup({ a: [1, 3], b: [] }, (n) => String(n + 1))).toStrictEqual({
    a: ["2", "4"],
    b: [],
  });
  expect(eachGroup({ x: ["ab", "c"] }, (s) => s.length > 1)).toStrictEqual({ x: [true, false] });
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(mapValues).toEqualTypeOf<
    <T, U>(record: Record<string, T>, fn: (value: T) => U) => Record<string, U>
  >();
  expectTypeOf(mapValues<number, string>).returns.toEqualTypeOf<Record<string, string>>();
  expectTypeOf(mapValues<{ id: number; active: boolean }, boolean>).returns.toEqualTypeOf<
    Record<string, boolean>
  >();
  expectTypeOf(eachGroup).toEqualTypeOf<
    <T, U>(record: Record<string, T[]>, fn: (row: T) => U) => Record<string, U[]>
  >();
  expectTypeOf(eachGroup<number, string>).returns.toEqualTypeOf<Record<string, string[]>>();
  expectTypeOf(eachGroup<{ id: number; active: boolean }, boolean>).returns.toEqualTypeOf<
    Record<string, boolean[]>
  >();
});
