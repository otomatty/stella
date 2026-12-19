// このファイルは書き換えないでください
import source from "../src/q05-08-all-true.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { allTrue, allApproved } from "../src/q05-08-all-true";
test("問8 allTrue", () => {
  expect(allTrue(true, true)).toBe(true);
  expect(allTrue(true, false)).toBe(false);
  expect(allTrue()).toBe(true);
  expectTypeOf(allTrue).parameters.toEqualTypeOf<boolean[]>();
  expectTypeOf(allTrue).returns.toEqualTypeOf<boolean>();
});

test("先頭と末尾の判定を取りこぼさない", () => {
  expect(allTrue(false, true, true)).toBe(false);
  expect(allTrue(true, true, false)).toBe(false);
  expect(allTrue(true)).toBe(true);
});

test("allApproved の確認", () => {
  expect(allApproved(2, true, true)).toBe(true);
  expect(allApproved(2, true)).toBe(false);
  expect(allApproved(1)).toBe(false);
  expect(allApproved(1, true, false)).toBe(false);
  expectTypeOf(allApproved).toEqualTypeOf<(min: number, ...flags: boolean[]) => boolean>();
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "allTrue").params.some((p) => p.type === "RestElement")).toBe(true);
});
