// このファイルは書き換えないでください
import source from "../src/q05-16-push-all.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { pushAll, appendRange } from "../src/q05-16-push-all";
test("問16 pushAll", () => {
  const target = [0];
  expect(pushAll(target, 1, 2)).toBe(3);
  expect(target).toEqual([0, 1, 2]);
  expectTypeOf(pushAll).parameters.toEqualTypeOf<[number[], ...number[]]>();
  expectTypeOf(pushAll).returns.toEqualTypeOf<number>();
});

test("appendRange の確認", () => {
  expect(appendRange([], [0, 2], 0, 2, 3)).toBe(2);
  expect(appendRange([1], [0, 5])).toBe(1);
  expect(() => appendRange([], [3, 2], 3)).toThrow(Error);
  expectTypeOf(appendRange).toEqualTypeOf<
    (target: number[], bounds: [number, number], ...values: number[]) => number
  >();
  const target = [7];
  expect(appendRange(target, [0, 2], -1, 2, 1, 2)).toBe(4);
  expect(target).toStrictEqual([7, 2, 1, 2]);
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "pushAll").params.some((p) => p.type === "RestElement")).toBe(true);
});
