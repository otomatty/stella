import { describe, expect, test } from "vitest";
import { stockStatus } from "../src/q02-05-stock-status.js";

describe("stockStatus", () => {
  test("課題文の例", () => {
    expect(stockStatus(3)).toBe("残りわずか");
  });

  test("境界 (-1)", () => {
    expect(stockStatus(-1)).toBe("売り切れ");
  });

  test("境界 (0)", () => {
    expect(stockStatus(0)).toBe("売り切れ");
  });

  test("境界 (1)", () => {
    expect(stockStatus(1)).toBe("残りわずか");
  });

  test("境界 (4)", () => {
    expect(stockStatus(4)).toBe("残りわずか");
  });

  test("境界 (5)", () => {
    expect(stockStatus(5)).toBe("在庫あり");
  });

  test("境界 (6)", () => {
    expect(stockStatus(6)).toBe("在庫あり");
  });

  test("例外的な入力 (-50)", () => {
    expect(stockStatus(-50)).toBe("売り切れ");
  });

  test("例外的な入力 (200)", () => {
    expect(stockStatus(200)).toBe("在庫あり");
  });
});
