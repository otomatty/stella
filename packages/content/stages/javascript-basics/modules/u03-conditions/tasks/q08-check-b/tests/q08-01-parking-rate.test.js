import { describe, expect, test } from "vitest";
import { parkingRate } from "../src/q08-01-parking-rate.js";

describe("parkingRate", () => {
  test("駐車券を紛失した場合 (20, true, false)", () => {
    expect(parkingRate(20, true, false)).toBe("lost-ticket");
  });

  test("駐車券を紛失した場合 (60, false, false)", () => {
    expect(parkingRate(60, false, false)).toBe("lost-ticket");
  });

  test("駐車券を紛失した場合 (180, false, false)", () => {
    expect(parkingRate(180, false, false)).toBe("lost-ticket");
  });

  test("駐車券を紛失した場合 (180, true, false)", () => {
    expect(parkingRate(180, true, false)).toBe("lost-ticket");
  });

  test("駐車券がある場合 (0, true, true)", () => {
    expect(parkingRate(0, true, true)).toBe("free");
  });

  test("駐車券がある場合 (29, true, true)", () => {
    expect(parkingRate(29, true, true)).toBe("free");
  });

  test("駐車券がある場合 (30, true, true)", () => {
    expect(parkingRate(30, true, true)).toBe("free");
  });

  test("駐車券がある場合 (31, true, true)", () => {
    expect(parkingRate(31, true, true)).toBe("standard");
  });

  test("駐車券がある場合 (30, false, true)", () => {
    expect(parkingRate(30, false, true)).toBe("standard");
  });

  test("駐車券がある場合 (179, false, true)", () => {
    expect(parkingRate(179, false, true)).toBe("standard");
  });

  test("駐車券がある場合 (180, false, true)", () => {
    expect(parkingRate(180, false, true)).toBe("daily");
  });

  test("駐車券がある場合 (181, true, true)", () => {
    expect(parkingRate(181, true, true)).toBe("daily");
  });

  test("駐車券がある場合 (179, true, true)", () => {
    expect(parkingRate(179, true, true)).toBe("standard");
  });

  test("駐車券がある場合 (180, true, true)", () => {
    expect(parkingRate(180, true, true)).toBe("daily");
  });
});
