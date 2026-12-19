// このファイルは書き換えないでください
import source from "../src/q03-07-origin.ts?raw";
import { contract } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type FixedPoint, origin, shiftPoint } from "../src/q03-07-origin";

test("問7 origin", () => {
  const p = origin();
  expect(p).toEqual({ x: 0, y: 0 });
  void (() => {
    // @ts-expect-error x は読み取り専用なので代入できない
    p.x = 1;
  });
  expectTypeOf<FixedPoint>().toEqualTypeOf<{ readonly x: number; readonly y: number }>();
  expectTypeOf(origin).parameters.toEqualTypeOf<[]>();
  expectTypeOf(origin).returns.toEqualTypeOf<FixedPoint>();
});

test("shiftPoint の確認", () => {
  expect(shiftPoint(origin(), -1, 2)).toStrictEqual({ x: -1, y: 2 });
  expect(shiftPoint(Object.freeze({ x: 4, y: -1 }), -4, 1)).toStrictEqual({ x: 0, y: 0 });
  expectTypeOf(shiftPoint).toEqualTypeOf<(p: FixedPoint, dx: number, dy: number) => FixedPoint>();
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "FixedPoint")).toBe(true);
});
