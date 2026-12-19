// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { upgrade, type Plan, afterUpgrades } from "../src/q02-09-upgrade";
test("問9 upgrade", () => {
  expect(upgrade("free")).toBe("pro");
  expect(upgrade("pro")).toBe("enterprise");
  expect(upgrade("enterprise")).toBe("enterprise");
  expectTypeOf(upgrade).parameters.toEqualTypeOf<[Plan]>();
  expectTypeOf(upgrade).returns.toEqualTypeOf<Plan>();
});

test("afterUpgrades の確認", () => {
  expect(afterUpgrades("free", 2)).toBe("enterprise");
  expect(afterUpgrades("free", 0)).toBe("free");
  expect(afterUpgrades("free", 1)).toBe("pro");
  expect(afterUpgrades("enterprise", 4)).toBe("enterprise");
  expectTypeOf(afterUpgrades).toEqualTypeOf<(plan: Plan, times: number) => Plan>();
});
