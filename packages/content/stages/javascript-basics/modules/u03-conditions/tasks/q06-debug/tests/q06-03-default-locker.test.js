import { describe, expect, test } from "vitest";
import { isDefaultLocker } from "../src/q06-03-default-locker.js";

describe("isDefaultLocker", () => {
  test("ロッカーの指定 (0)", () => {
    expect(isDefaultLocker(0)).toBe(true);
  });

  test("ロッカーの指定 (\"0\")", () => {
    expect(isDefaultLocker("0")).toBe(false);
  });

  test("ロッカーの指定 (1)", () => {
    expect(isDefaultLocker(1)).toBe(false);
  });

  test("ロッカーの指定 (\"\")", () => {
    expect(isDefaultLocker("")).toBe(false);
  });

  test("ロッカーの指定 (\"00\")", () => {
    expect(isDefaultLocker("00")).toBe(false);
  });
});
