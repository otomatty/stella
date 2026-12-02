import { expect, test } from "vitest";
import { double } from "../src/q02-double.js";

test("受け取った数を2倍にする", () => {
  expect(double(4)).toBe(8);
});
