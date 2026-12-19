// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { divmod, timePair } from "../src/q06-11-divmod";
test("問11 divmod", () => {
  expect(divmod(17, 5)).toEqual([3, 2]);
  expect(divmod(10, 5)).toEqual([2, 0]);
  expectTypeOf(divmod).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(divmod).returns.toEqualTypeOf<[number, number]>();
});

test("timePair の確認", () => {
  expect(timePair(125)).toStrictEqual(["05", 2]);
  expect(timePair(60)).toStrictEqual(["00", 1]);
  expect(timePair(0)).toStrictEqual(["00", 0]);
  expectTypeOf(timePair).toEqualTypeOf<(seconds: number) => [string, number]>();
});
