// このファイルは書き換えないでください
import source from "../src/q05-03-point.ts?raw";
import { bindings } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Point } from "../src/q05-03-point";
test("問3 Point", () => {
  expectTypeOf<Point>().toEqualTypeOf<{ x: number; y: number }>();
});

test("境界と組み合わせ", () => {
  const p: Point = { x: -1, y: 0 };
  expect(p.x).toBe(-1);
  expectTypeOf<Point["y"]>().toEqualTypeOf<number>();
});

test("指定した方法とファイルで読み込み・公開する", () => {
  const actual = bindings(source);
  for (const key of ["export Point"]) {
    expect(actual, key).toContain(key);
  }
});
