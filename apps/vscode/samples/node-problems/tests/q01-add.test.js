import { expect, test } from "vitest";
import { add } from "../src/q01-add.js";

test("2つの数を足す", () => {
  expect(add(2, 3)).toBe(5);
});
