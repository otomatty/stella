// このファイルは書き換えないでください
import source from "../src/q06-02-area-of.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { areaOf } from "../src/q06-02-area-of";
test("問2 areaOf", () => {
  expect(areaOf({ width: 3, height: 4 })).toBe(12);
  expectTypeOf(areaOf).parameters.toEqualTypeOf<[{ width: number; height: number }]>();
  expectTypeOf(areaOf).returns.toEqualTypeOf<number>();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "areaOf").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
