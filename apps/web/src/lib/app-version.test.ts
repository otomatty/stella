import { describe, expect, it } from "vitest";
import { APP_VERSION, formatAppVersion } from "./app-version";

describe("formatAppVersion", () => {
  it("コミットがあれば版の後ろに表示する", () => {
    expect(formatAppVersion("1.2.0", "abc1234")).toBe("v1.2.0 (abc1234)");
  });

  it("コミットがなければ版だけを表示する", () => {
    expect(formatAppVersion("1.2.0", null)).toBe("v1.2.0");
  });
});

it("テスト環境でも空でない版の文字列を返す", () => {
  expect(APP_VERSION).toMatch(/\S/);
});
