// このファイルは書き換えないでください
import source from "../src/q03-18-fill-profile.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { fillProfile, type Profile, profiles } from "../src/q03-18-fill-profile";
test("問18 fillProfile", () => {
  expect(fillProfile({ name: "山田" }, { name: "", email: "-", age: 0 })).toEqual({
    name: "山田",
    email: "-",
    age: 0,
  });
  expectTypeOf(fillProfile).parameters.toEqualTypeOf<[Profile, Required<Profile>]>();
  expectTypeOf(fillProfile).returns.toEqualTypeOf<Required<Profile>>();
});

test("profiles の確認", () => {
  expectTypeOf(profiles).toEqualTypeOf<
    (
      rows: readonly Profile[],
      defaults: Required<Profile>,
      key: "name" | "age",
    ) => Readonly<Required<Profile>>[]
  >();
  const d = { name: "初期", email: "なし", age: 40 };
  const a = { name: "空", email: "", age: 0 };
  const b = { name: "山" };
  const p = profiles(Object.freeze([b, a]), d, "age");
  expect(p).toStrictEqual([a, { name: "山", age: 40, email: "なし" }]);
  expect(p[0]).not.toBe(a);
  expect(p.every((x) => Object.isFrozen(x))).toBe(true);
  expect(profiles([{ name: "B" }, { name: "A" }], d, "name").map((x) => x.name)).toStrictEqual([
    "A",
    "B",
  ]);
  expect(profiles([], d, "age")).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagsfillProfile = typeOperators(source, "fillProfile");
  expect(tagsfillProfile, "fillProfile").toContain("Required");
});
