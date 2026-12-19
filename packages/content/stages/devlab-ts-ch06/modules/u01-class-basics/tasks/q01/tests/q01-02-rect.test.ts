// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Rect } from "../src/q01-02-rect";

test("問2 Rect", () => {
  expect(new Rect(3, 4).area()).toBe(12);
  expectTypeOf(Rect).constructorParameters.toEqualTypeOf<[width: number, height: number]>();
  expectTypeOf<Rect["area"]>().toEqualTypeOf<() => number>();
});

test("境界と組み合わせ", () => {
  expect(new Rect(0, 7).area()).toBe(0);
  expect(new Rect(0.5, 7).area()).toBe(3.5);
});
