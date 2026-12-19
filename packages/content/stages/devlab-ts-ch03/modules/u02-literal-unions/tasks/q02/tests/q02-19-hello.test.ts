// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { hello, type Lang, welcomeUsers } from "../src/q02-19-hello";
test("問19 hello", () => {
  expectTypeOf<Lang>().toEqualTypeOf<"ja" | "en">();
  expect(hello("ja")).toBe("こんにちは");
  expect(hello("en")).toBe("Hello");
  expectTypeOf(hello).parameters.toEqualTypeOf<[Lang]>();
  expectTypeOf(hello).returns.toEqualTypeOf<"こんにちは" | "Hello">();
});

test("welcomeUsers の確認", () => {
  expect(
    welcomeUsers([{ name: " 海 " }, { name: " Ann ", lang: "en" }, { name: " " }], "ja"),
  ).toStrictEqual(["こんにちは、海さん", "Hello, Ann"]);
  expect(welcomeUsers([{ name: "Ada" }], "en")).toStrictEqual(["Hello, Ada"]);
  expect(welcomeUsers([], "ja")).toStrictEqual([]);
  expectTypeOf(welcomeUsers).toEqualTypeOf<
    (users: readonly { name: string; lang?: Lang }[], fallback: Lang) => string[]
  >();
});
