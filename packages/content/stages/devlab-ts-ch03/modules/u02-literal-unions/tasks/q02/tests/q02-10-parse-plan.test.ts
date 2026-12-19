// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parsePlan, type Plan, nextPlan } from "../src/q02-10-parse-plan";
test("問10 parsePlan", () => {
  expect(parsePlan("Pro")).toBe("pro");
  expect(parsePlan("FREE")).toBe("free");
  expect(parsePlan("premium")).toBeUndefined();
  expectTypeOf(parsePlan).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parsePlan).returns.toEqualTypeOf<Plan | undefined>();
});

test("nextPlan の確認", () => {
  expect(nextPlan(" Free ")).toBe("pro");
  expect(nextPlan("PRO")).toBe("enterprise");
  expect(nextPlan("enterprise")).toBe("enterprise");
  expect(nextPlan("paid")).toBe("不明");
  expectTypeOf(nextPlan).toEqualTypeOf<(text: string) => Plan | "不明">();
});
