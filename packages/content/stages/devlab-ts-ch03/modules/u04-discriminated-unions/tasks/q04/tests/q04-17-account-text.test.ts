// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { accountText, type Account, activeLabels } from "../src/q04-17-account-text";
test("問17 accountText", () => {
  expectTypeOf<Account>().toEqualTypeOf<{ plan: "free" } | { plan: "paid"; until: string }>();
  expect(accountText({ plan: "free" })).toBe("無料");
  expect(accountText({ plan: "paid", until: "2026-12-31" })).toBe("有料（2026-12-31まで）");
  expectTypeOf(accountText).parameters.toEqualTypeOf<[Account]>();
  expectTypeOf(accountText).returns.toEqualTypeOf<string>();
});

test("activeLabels の確認", () => {
  expect(
    activeLabels(
      [
        { plan: "paid", until: "2026-01-01" },
        { plan: "free" },
        { plan: "paid", until: "2026-02-01" },
      ],
      "2026-02-01",
    ),
  ).toStrictEqual(["無料", "有料（2026-02-01まで）"]);
  expect(activeLabels([{ plan: "paid", until: "2027-01-01" }], "2026-12-31")).toStrictEqual([
    "有料（2027-01-01まで）",
  ]);
  expect(activeLabels([], "2026-12-31")).toStrictEqual([]);
  expectTypeOf(activeLabels).toEqualTypeOf<
    (accounts: readonly Account[], today: string) => string[]
  >();
});
