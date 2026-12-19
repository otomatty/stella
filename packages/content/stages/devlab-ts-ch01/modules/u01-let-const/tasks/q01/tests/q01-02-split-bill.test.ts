// このファイルは書き換えないでください
import source from "../src/q01-02-split-bill.ts?raw";
import { declaration, usedConstants } from "./syntax";
import { expect, test } from "vitest";
import { splitBill } from "../src/q01-02-split-bill";
test("問2 splitBill", () => {
  expect(splitBill(10000, 3)).toBe(3400);
  expect(splitBill(9000, 3)).toBe(3000);
  expect(splitBill(1000, 4)).toBe(300);
});

test("100円の境目と合計0円", () => {
  expect(splitBill(301, 3)).toBe(200);
  expect(splitBill(300, 3)).toBe(100);
  expect(splitBill(0, 2)).toBe(0);
});

test("指定された変数と処理を splitBill で使う", () => {
  const body = declaration(source, "splitBill").body;
  expect(usedConstants(body)).toBeGreaterThanOrEqual(1);
});
