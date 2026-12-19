// このファイルは書き換えないでください
import source from "../src/q03-07-complete-profile.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { completeProfile, type Profile } from "../src/q03-07-complete-profile";
test("問7 completeProfile", () => {
  expect(completeProfile({ name: "山田" })).toEqual({ name: "山田", email: "", age: 0 });
  expect(completeProfile({ name: "山田", email: "y@example.com", age: 30 })).toEqual({
    name: "山田",
    email: "y@example.com",
    age: 30,
  });
  expectTypeOf(completeProfile).parameters.toEqualTypeOf<[Profile]>();
  expectTypeOf(completeProfile).returns.toEqualTypeOf<Required<Profile>>();
});

test("境界と組み合わせ", () => {
  expect(completeProfile({ name: "海", email: "a" })).toStrictEqual({
    name: "海",
    email: "a",
    age: 0,
  });
  expect(completeProfile({ name: "月", age: 20 })).toStrictEqual({
    name: "月",
    email: "",
    age: 20,
  });
});

test("指定された型の作り方を確認する", () => {
  const tagscompleteProfile = typeOperators(source, "completeProfile");
  expect(tagscompleteProfile, "completeProfile").toContain("Required");
});
