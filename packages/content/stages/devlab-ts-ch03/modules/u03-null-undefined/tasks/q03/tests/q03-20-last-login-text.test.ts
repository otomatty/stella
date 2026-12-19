// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { lastLoginText, loginSummary } from "../src/q03-20-last-login-text";
test("問20 lastLoginText", () => {
  expect(lastLoginText({ lastLoginAt: new Date("2026-12-01T09:00:00Z") })).toBe("2026-12-01");
  expect(lastLoginText({ lastLoginAt: null })).toBe("未ログイン");
  expectTypeOf(lastLoginText).parameters.toEqualTypeOf<[{ lastLoginAt: Date | null }]>();
  expectTypeOf(lastLoginText).returns.toEqualTypeOf<string>();
});

test("loginSummary の確認", () => {
  expect(
    loginSummary([
      { name: " 海 ", lastLoginAt: null },
      { name: "A", lastLoginAt: new Date("2026-01-01T01:00:00+09:00") },
    ]),
  ).toStrictEqual({ latest: "2025-12-31", missing: ["海"] });
  expect(
    loginSummary([
      { name: "A", lastLoginAt: new Date("2026-02-01T00:00:00Z") },
      { name: "B", lastLoginAt: new Date("2025-12-31T22:00:00Z") },
    ]),
  ).toStrictEqual({ latest: "2026-02-01", missing: [] });
  expect(
    loginSummary([
      { name: "B", lastLoginAt: null },
      { name: "A", lastLoginAt: null },
    ]),
  ).toStrictEqual({ latest: null, missing: ["B", "A"] });
  expect(loginSummary([])).toStrictEqual({ latest: null, missing: [] });
  expectTypeOf(loginSummary).toEqualTypeOf<
    (users: readonly { name: string; lastLoginAt: Date | null }[]) => {
      latest: string | null;
      missing: string[];
    }
  >();
});
