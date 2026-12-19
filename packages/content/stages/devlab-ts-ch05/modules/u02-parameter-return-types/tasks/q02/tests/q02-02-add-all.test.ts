// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { addAll } from "../src/q02-02-add-all";
test("問2 addAll", () => {
  const target = [0];
  addAll(target, [1, 2]);
  expect(target).toEqual([0, 1, 2]);
  expectTypeOf(addAll).parameters.toEqualTypeOf<[number[], readonly number[]]>();
  expectTypeOf(addAll).returns.toBeVoid();
});

test("境界と組み合わせ", () => {
  const target = [0];
  const source = Object.freeze([2, 3]);
  addAll(target, source);
  addAll(target, []);
  expect(target).toStrictEqual([0, 2, 3]);
});
