// このファイルは書き換えないでください
import source from "../src/q01-02-point.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Point } from "../src/q01-02-point";
test("問2 Point", () => {
  expectTypeOf<Point>().toEqualTypeOf<{ x: number; y: number }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsPoint = typeOperators(source, "Point");
  expect(tagsPoint, "Point").toContain("typeof ORIGIN");
});
