// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { average2, boundedAverage } from "../src/q04-14-average2";
test("問14 average2", () => {
  expect(average2(3, 8)).toBe(5.5);
  expect(average2(-2, 2)).toBe(0);
  expectTypeOf(average2).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(average2).returns.toEqualTypeOf<number>();
});

test("boundedAverage の確認", () => {
  expect(boundedAverage(-50, 30)).toBe(15);
  expect(boundedAverage(125, 1)).toBe(51);
  expect(boundedAverage(79, 80)).toBe(80);
  expectTypeOf(boundedAverage).toEqualTypeOf<(a: number, b: number) => number>();
});
