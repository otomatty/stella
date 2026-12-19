// このファイルは書き換えないでください
import source from "../src/q04-05-overdraft-account.ts?raw";
import { concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { Wallet, OverdraftAccount } from "../src/q04-05-overdraft-account";

test("問5 OverdraftAccount", () => {
  expect(() => new Wallet(100).withdraw(300)).toThrow("残高が足りません");
  const account = new OverdraftAccount(100, 500);
  expect(account.withdraw(300)).toBe(-200);
  expect(() => account.withdraw(400)).toThrow("残高が足りません");
});

test("境界と組み合わせ", () => {
  const a = new OverdraftAccount(2, 3);
  expect(() => a.withdraw(6)).toThrow("残高が足りません");
  expect(a.withdraw(5)).toBe(-3);
  expect(() => a.withdraw(1)).toThrow("残高が足りません");
  expect(new Wallet(5).withdraw(5)).toBe(0);
  class ReadWallet extends Wallet {
    read(): number {
      return this.balance;
    }
  }
  expect(new ReadWallet(1).read()).toBe(1);
  // @ts-expect-error balance は外から読めない
  expectTypeOf<Wallet>().toHaveProperty("balance");
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "OverdraftAccount").parent).toBe("Wallet");
});
