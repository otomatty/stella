// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { flipPair } from "../src/q06-02-flip-pair";
test("問2 flipPair", () => {
  expect(flipPair([3, "りんご"])).toEqual(["りんご", 3]);
  expectTypeOf(flipPair).parameters.toEqualTypeOf<[[number, string]]>();
  expectTypeOf(flipPair).returns.toEqualTypeOf<[string, number]>();
});

test("数値0と空文字を入れ替える", () => {
  expect(flipPair([0, ""])).toStrictEqual(["", 0]);
  expect(flipPair([-1, "青"])).toStrictEqual(["青", -1]);
});
