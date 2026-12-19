// このファイルは書き換えないでください
import source from "../src/q05-10-invert-record.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { invertRecord } from "../src/q05-10-invert-record";
test("問10 invertRecord", () => {
  expect(invertRecord({ a: "x", b: "y" })).toEqual({ x: "a", y: "b" });
  expectTypeOf(invertRecord).parameters.toEqualTypeOf<[Record<string, string>]>();
  expectTypeOf(invertRecord).returns.toEqualTypeOf<Record<string, string>>();
});

test("境界と組み合わせ", () => {
  expect(invertRecord({ a: "x", b: "x" })).toStrictEqual({ x: "b" });
  expect(invertRecord({ a: "__proto__" })).toStrictEqual({ ["__proto__"]: "a" });
  expect(invertRecord({})).toStrictEqual({});
});

test("指定された型の作り方を確認する", () => {
  const tagsinvertRecord = typeOperators(source, "invertRecord");
  expect(tagsinvertRecord, "invertRecord").toContain("Record");
});
