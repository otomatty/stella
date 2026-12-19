// このファイルは書き換えないでください
import source from "../src/q04-13-square-rect.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Rectangle, SquareRect, largestRect } from "../src/q04-13-square-rect";

test("問13 SquareRect", () => {
  expect(new Rectangle(2, 3).area()).toBe(6);
  expect(new SquareRect(4).area()).toBe(16);
  expect(new SquareRect(4).width).toBe(4);
  expectTypeOf(SquareRect).constructorParameters.toEqualTypeOf<[size: number]>();
});

test("largestRect の確認", () => {
  expectTypeOf(largestRect).toEqualTypeOf<(items: readonly Rectangle[]) => Rectangle | undefined>();
  const a = new Rectangle(1, 4);
  const b = new SquareRect(2);
  expect(largestRect([a, b])).toBe(a);
  expect(largestRect([new Rectangle(3, 1), b])).toBe(b);
  expect(largestRect([])).toBeUndefined();
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "SquareRect").parent).toBe("Rectangle");
});
