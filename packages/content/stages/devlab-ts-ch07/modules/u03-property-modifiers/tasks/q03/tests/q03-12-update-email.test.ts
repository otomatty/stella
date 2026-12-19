// このファイルは書き換えないでください
import source from "../src/q03-12-update-email.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { updateEmail, type Profile, addressList } from "../src/q03-12-update-email";
test("問12 updateEmail", () => {
  const profile: Readonly<Profile> = { name: "山田" };
  expect(updateEmail(profile, "new@example.com")).toEqual({
    name: "山田",
    email: "new@example.com",
  });
  expect(profile.email).toBeUndefined();
  expectTypeOf(updateEmail).parameters.toEqualTypeOf<[Readonly<Profile>, string]>();
  expectTypeOf(updateEmail).returns.toEqualTypeOf<Readonly<Profile>>();
});

test("addressList の確認", () => {
  expectTypeOf(addressList).toEqualTypeOf<
    (people: readonly Readonly<Profile>[], fallback: string) => Readonly<Profile>[]
  >();
  const a = Object.freeze({ name: "空", email: "", age: 0 });
  const b = Object.freeze({ name: "山" });
  const out = addressList([a, b], "代替");
  expect(out).toStrictEqual([a, { name: "山", email: "代替" }]);
  expect(out[0]).not.toBe(a);
  expect(addressList([], "")).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagsupdateEmail = typeOperators(source, "updateEmail");
  expect(tagsupdateEmail, "updateEmail").toContain("Readonly");
});
