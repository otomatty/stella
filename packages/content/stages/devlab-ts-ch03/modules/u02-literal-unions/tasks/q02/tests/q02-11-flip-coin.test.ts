// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { flipCoin, type Coin, playCoin } from "../src/q02-11-flip-coin";
test("問11 flipCoin", () => {
  expectTypeOf<Coin>().toEqualTypeOf<"表" | "裏">();
  expect(flipCoin("表")).toBe("裏");
  expect(flipCoin("裏")).toBe("表");
  expectTypeOf(flipCoin).parameters.toEqualTypeOf<[Coin]>();
  expectTypeOf(flipCoin).returns.toEqualTypeOf<Coin>();
});

test("playCoin の確認", () => {
  expect(playCoin("表", [true, false, true])).toBe("表");
  expect(playCoin("裏", Object.freeze([false, true]))).toBe("表");
  expect(playCoin("裏", [])).toBe("裏");
  expect(playCoin("表", [false, true, false])).toBe("裏");
  expectTypeOf(playCoin).toEqualTypeOf<(coin: Coin, turns: readonly boolean[]) => Coin>();
});
