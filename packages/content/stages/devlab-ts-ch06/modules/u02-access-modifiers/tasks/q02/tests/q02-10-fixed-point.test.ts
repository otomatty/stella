// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { FixedPoint } from "../src/q02-10-fixed-point";

test("問10 FixedPoint", () => {
  const p = new FixedPoint(1, 2);
  const q = p.moved(3, 3);
  expect([q.x, q.y]).toEqual([4, 5]);
  expect([p.x, p.y]).toEqual([1, 2]);
  void (() => {
    // @ts-expect-error x は読み取り専用なので代入できない
    p.x = 0;
  });
  expectTypeOf<FixedPoint["moved"]>().toEqualTypeOf<(dx: number, dy: number) => FixedPoint>();
});

test("境界と組み合わせ", () => {
  const p = new FixedPoint(1, 2);
  expect(p.moved(0, 0)).not.toBe(p);
  expect(p.moved(-2, 3).x).toBe(-1);
  void (() => {
    // @ts-expect-error y も読み取り専用
    p.y = 0;
  });
});
