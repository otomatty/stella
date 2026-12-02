import { expect, test } from "vitest";
import { shouldReorder } from "../src/v01-01-reorder-stock.js";

test("使用数 (0)", () => {
  expect(shouldReorder(0)).toBe(false);
});

test("使用数 (19)", () => {
  expect(shouldReorder(19)).toBe(false);
});

test("使用数 (20)", () => {
  expect(shouldReorder(20)).toBe(true);
});

test("使用数 (21)", () => {
  expect(shouldReorder(21)).toBe(true);
});
