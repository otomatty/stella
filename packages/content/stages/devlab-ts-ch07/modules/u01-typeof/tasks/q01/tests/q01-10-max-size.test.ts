// このファイルは書き換えないでください
import source from "../src/q01-10-max-size.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type MaxSize, sizeLimit } from "../src/q01-10-max-size";
test("問10 MaxSize", () => {
  expectTypeOf<MaxSize>().toEqualTypeOf<100>();
});

test("sizeLimit の確認", () => {
  expect(sizeLimit(100)).toBe(100);
  expect(sizeLimit(0)).toBe(100);
  expect(sizeLimit(101)).toBeUndefined();
  expect(sizeLimit(1.5)).toBeUndefined();
  expectTypeOf(sizeLimit).toEqualTypeOf<(n: number) => MaxSize | undefined>();
});

test("指定された型の作り方を確認する", () => {
  const tagsMaxSize = typeOperators(source, "MaxSize");
  expect(tagsMaxSize, "MaxSize").toContain("typeof MAX_SIZE");
});
