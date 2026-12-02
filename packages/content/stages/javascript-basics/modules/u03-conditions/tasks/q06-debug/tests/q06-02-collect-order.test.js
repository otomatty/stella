import { describe, expect, test } from "vitest";
import { canCollectOrder } from "../src/q06-02-collect-order.js";

describe("canCollectOrder", () => {
  test("支払いと準備の組合せ (true, true)", () => {
    expect(canCollectOrder(true, true)).toBe(true);
  });

  test("支払いと準備の組合せ (true, false)", () => {
    expect(canCollectOrder(true, false)).toBe(false);
  });

  test("支払いと準備の組合せ (false, true)", () => {
    expect(canCollectOrder(false, true)).toBe(false);
  });

  test("支払いと準備の組合せ (false, false)", () => {
    expect(canCollectOrder(false, false)).toBe(false);
  });
});
