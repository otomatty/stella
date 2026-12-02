import { describe, expect, test } from "vitest";
import { ticketPrice } from "../src/q05-01-ticket-price.js";

describe("ticketPrice", () => {
  test("年齢別の料金 (11, true, true)", () => {
    expect(ticketPrice(11, true, true)).toBe(1000);
  });

  test("年齢別の料金 (12, true, true)", () => {
    expect(ticketPrice(12, true, true)).toBe(1400);
  });

  test("年齢別の料金 (13, true, true)", () => {
    expect(ticketPrice(13, true, true)).toBe(1400);
  });

  test("年齢別の料金 (63, true, true)", () => {
    expect(ticketPrice(63, true, true)).toBe(1400);
  });

  test("年齢別の料金 (64, true, true)", () => {
    expect(ticketPrice(64, true, true)).toBe(1400);
  });

  test("年齢別の料金 (65, true, true)", () => {
    expect(ticketPrice(65, true, true)).toBe(1200);
  });

  test("年齢別の料金 (66, true, true)", () => {
    expect(ticketPrice(66, true, true)).toBe(1200);
  });

  test("年齢別の料金 (0, false, false)", () => {
    expect(ticketPrice(0, false, false)).toBe(1000);
  });

  test("年齢別の料金 (65, true, false)", () => {
    expect(ticketPrice(65, true, false)).toBe(1200);
  });

  test("年齢別の料金 (80, false, true)", () => {
    expect(ticketPrice(80, false, true)).toBe(1200);
  });

  test("年齢別の料金 (11, true, false)", () => {
    expect(ticketPrice(11, true, false)).toBe(1000);
  });

  test("年齢別の料金 (11, false, true)", () => {
    expect(ticketPrice(11, false, true)).toBe(1000);
  });

  test("年齢別の料金 (65, false, false)", () => {
    expect(ticketPrice(65, false, false)).toBe(1200);
  });

  test("12〜64 歳の曜日と会員区分 (30, true, true)", () => {
    expect(ticketPrice(30, true, true)).toBe(1400);
  });

  test("12〜64 歳の曜日と会員区分 (30, true, false)", () => {
    expect(ticketPrice(30, true, false)).toBe(1800);
  });

  test("12〜64 歳の曜日と会員区分 (30, false, true)", () => {
    expect(ticketPrice(30, false, true)).toBe(1800);
  });

  test("12〜64 歳の曜日と会員区分 (30, false, false)", () => {
    expect(ticketPrice(30, false, false)).toBe(1800);
  });
});
