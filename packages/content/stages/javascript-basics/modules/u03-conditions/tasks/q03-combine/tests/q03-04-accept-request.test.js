import { describe, expect, test } from "vitest";
import { canAcceptRequest } from "../src/q03-04-accept-request.js";

describe("canAcceptRequest", () => {
  test("課題文の例", () => {
    expect(canAcceptRequest(true, 3)).toBe(true);
  });

  test("境界 (true, 0)", () => {
    expect(canAcceptRequest(true, 0)).toBe(false);
  });

  test("境界 (true, 1)", () => {
    expect(canAcceptRequest(true, 1)).toBe(true);
  });

  test("境界 (true, 2)", () => {
    expect(canAcceptRequest(true, 2)).toBe(true);
  });

  test("例外的な入力 (false, 50)", () => {
    expect(canAcceptRequest(false, 50)).toBe(false);
  });

  test("例外的な入力 (false, 0)", () => {
    expect(canAcceptRequest(false, 0)).toBe(false);
  });
});
