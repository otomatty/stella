// このファイルは書き換えないでください
import source from "../src/q01-01-add-tax.ts?raw";
import { declaration, usedConstants } from "./syntax";
import { expect, test } from "vitest";
import { addTax } from "../src/q01-01-add-tax";
test("問1 addTax", () => {
  expect(addTax(1000)).toBe(1100);
  expect(addTax(980)).toBe(1078);
  expect(addTax(5)).toBe(5);
});

test("0円と税額が1円変わる境目", () => {
  expect(addTax(0)).toBe(0);
  expect(addTax(19)).toBe(20);
  expect(addTax(20)).toBe(22);
});

test("指定された変数と処理を addTax で使う", () => {
  const body = declaration(source, "addTax").body;
  expect(usedConstants(body)).toBeGreaterThanOrEqual(1);
});
