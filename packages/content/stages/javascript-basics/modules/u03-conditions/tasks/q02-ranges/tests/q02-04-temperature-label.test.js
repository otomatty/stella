import { describe, expect, test } from "vitest";
import { temperatureLabel } from "../src/q02-04-temperature-label.js";

describe("temperatureLabel", () => {
  test("課題文の例", () => {
    expect(temperatureLabel(20)).toBe("穏やか");
  });

  test("境界 (-1)", () => {
    expect(temperatureLabel(-1)).toBe("氷点下");
  });

  test("境界 (0)", () => {
    expect(temperatureLabel(0)).toBe("寒い");
  });

  test("境界 (1)", () => {
    expect(temperatureLabel(1)).toBe("寒い");
  });

  test("境界 (14)", () => {
    expect(temperatureLabel(14)).toBe("寒い");
  });

  test("境界 (15)", () => {
    expect(temperatureLabel(15)).toBe("穏やか");
  });

  test("境界 (16)", () => {
    expect(temperatureLabel(16)).toBe("穏やか");
  });

  test("境界 (24)", () => {
    expect(temperatureLabel(24)).toBe("穏やか");
  });

  test("境界 (25)", () => {
    expect(temperatureLabel(25)).toBe("暑い");
  });

  test("境界 (26)", () => {
    expect(temperatureLabel(26)).toBe("暑い");
  });

  test("例外的な入力 (-30)", () => {
    expect(temperatureLabel(-30)).toBe("氷点下");
  });

  test("例外的な入力 (40)", () => {
    expect(temperatureLabel(40)).toBe("暑い");
  });
});
