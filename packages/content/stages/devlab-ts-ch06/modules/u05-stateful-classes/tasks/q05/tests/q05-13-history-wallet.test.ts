// このファイルは書き換えないでください
import source from "../src/q05-13-history-wallet.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { HistoryWallet } from "../src/q05-13-history-wallet";

test("問13 HistoryWallet", () => {
  const w = new HistoryWallet();
  expect(w.deposit(1000)).toBe(1000);
  expect(w.withdraw(300)).toBe(700);
  expect(() => w.withdraw(800)).toThrow("残高が足りません");
  expect(w.history()).toEqual(["+1000", "-300"]);
});

test("状態の変化と境界", () => {
  const w = new HistoryWallet();
  w.deposit(4);
  expect(w.apply([1, -6, 1])).toBe(false);
  expect(w.history()).toStrictEqual(["+4"]);
  expect(w.apply([-4, 0, 3])).toBe(true);
  expect(w.withdraw(3)).toBe(0);
  w.history().pop();
  expect(w.history()).toStrictEqual(["+4", "-4", "+3", "-3"]);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "HistoryWallet").privateFields).toBeGreaterThan(0);
});
