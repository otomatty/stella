// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { higherPriority, type Priority, highest } from "../src/q07-13-higher-priority";
test("問13 higherPriority", () => {
  expect(higherPriority("low", "middle")).toBe("middle");
  expect(higherPriority("high", "middle")).toBe("high");
  expect(higherPriority("low", "low")).toBe("low");
  expectTypeOf(higherPriority).parameters.toEqualTypeOf<[Priority, Priority]>();
  expectTypeOf(higherPriority).returns.toEqualTypeOf<Priority>();
});

test("highest の確認", () => {
  expect(highest([null, "low", "high", "middle"])).toBe("high");
  expect(highest([null])).toBe(null);
  expect(highest(["middle", "low"])).toBe("middle");
  expectTypeOf(highest).toEqualTypeOf<(items: readonly (Priority | null)[]) => Priority | null>();
});
