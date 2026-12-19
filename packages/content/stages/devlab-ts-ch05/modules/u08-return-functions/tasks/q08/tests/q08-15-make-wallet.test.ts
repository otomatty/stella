// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makeWallet } from "../src/q08-15-make-wallet";
test("問15 makeWallet", () => {
  const wallet = makeWallet(1000);
  expect(wallet.withdraw(300)).toBe(700);
  expect(wallet.deposit(50)).toBe(750);
  expect(() => wallet.withdraw(1000)).toThrow("残高が足りません");
  expect(wallet.balance()).toBe(750);
  expectTypeOf(makeWallet).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(makeWallet).returns.toEqualTypeOf<{
    deposit: (n: number) => number;
    withdraw: (n: number) => number;
    balance: () => number;
  }>();
});

test("境界と組み合わせ", () => {
  const a = makeWallet(10);
  const b = makeWallet(1);
  expect(a.withdraw(10)).toBe(0);
  expect(() => a.withdraw(1)).toThrow(Error);
  expect(a.balance()).toBe(0);
  expect(b.balance()).toBe(1);
});
