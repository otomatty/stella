// このファイルは書き換えないでください
import source from "../src/q03-09-is-complete.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isComplete, type Profile } from "../src/q03-09-is-complete";
test("問9 isComplete", () => {
  expect(isComplete({ name: "山田" })).toBe(false);
  expect(isComplete({ name: "山田", email: "y@example.com", age: 30 })).toBe(true);
  expectTypeOf(isComplete).guards.toEqualTypeOf<Required<Profile>>();
});

test("境界と組み合わせ", () => {
  expect(isComplete({ name: "空", email: "", age: 0 })).toBe(true);
  expect(isComplete({ name: "海", email: "" })).toBe(false);
  expect(isComplete({ name: "海", age: 0 })).toBe(false);
});

test("指定された型の作り方を確認する", () => {
  const tagsisComplete = typeOperators(source, "isComplete");
  expect(tagsisComplete, "isComplete").toContain("Required");
});
