import { describe, expect, test } from "vitest";
import { readCacheUsage } from "../src/q01-02-read-cache-usage.js";

describe("readCacheUsage", () => {
  test("キャッシュから読み込んだときは hit にし、入力の合計を 3 つの和にする", () => {
    expect(
      readCacheUsage({
        input_tokens: 50,
        cache_creation_input_tokens: 0,
        cache_read_input_tokens: 30000,
      }),
    ).toEqual({
      totalInput: 30050,
      read: 30000,
      written: 0,
      uncached: 50,
      status: "hit",
    });
  });

  test("書き込んだだけのときは write にする", () => {
    expect(
      readCacheUsage({
        input_tokens: 50,
        cache_creation_input_tokens: 30000,
        cache_read_input_tokens: 0,
      }),
    ).toEqual({
      totalInput: 30050,
      read: 0,
      written: 30000,
      uncached: 50,
      status: "write",
    });
  });

  test("読み込みも書き込みもなければ none にする", () => {
    expect(
      readCacheUsage({
        input_tokens: 400,
        cache_creation_input_tokens: 0,
        cache_read_input_tokens: 0,
      }).status,
    ).toBe("none");
  });

  test("キャッシュの値が null や省略のときは 0 として数える", () => {
    expect(
      readCacheUsage({
        input_tokens: 400,
        cache_creation_input_tokens: null,
      }),
    ).toEqual({
      totalInput: 400,
      read: 0,
      written: 0,
      uncached: 400,
      status: "none",
    });
  });
});
