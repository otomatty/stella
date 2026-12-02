import { describe, expect, test } from "vitest";
import { canSendNotice } from "../src/q03-02-send-notice.js";

describe("canSendNotice", () => {
  test("課題文の例", () => {
    expect(canSendNotice(false, 21)).toBe(true);
  });

  test("境界 (false, 17)", () => {
    expect(canSendNotice(false, 17)).toBe(false);
  });

  test("境界 (false, 18)", () => {
    expect(canSendNotice(false, 18)).toBe(true);
  });

  test("境界 (false, 19)", () => {
    expect(canSendNotice(false, 19)).toBe(true);
  });

  test("例外的な入力 (true, 0)", () => {
    expect(canSendNotice(true, 0)).toBe(true);
  });

  test("例外的な入力 (false, 0)", () => {
    expect(canSendNotice(false, 0)).toBe(false);
  });

  test("例外的な入力 (true, 18)", () => {
    expect(canSendNotice(true, 18)).toBe(true);
  });
});
