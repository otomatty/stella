// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Point } from "../src/q01-01-point";

test("問1 Point", () => {
  const p = new Point(1, 2);
  expect(p.x).toBe(1);
  expect(p.y).toBe(2);
  expect(p.label()).toBe("(1, 2)");
  expectTypeOf(Point).constructorParameters.toEqualTypeOf<[x: number, y: number]>();
  expectTypeOf<Point["label"]>().toEqualTypeOf<() => string>();
});

test("境界と組み合わせ", () => {
  expect(new Point(-1, 0).label()).toBe("(-1, 0)");
});
