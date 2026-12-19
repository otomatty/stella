// このファイルは書き換えないでください
import source from "../src/q04-03-safe-user.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type SafeUser } from "../src/q04-03-safe-user";
test("問3 SafeUser", () => {
  expectTypeOf<SafeUser>().toEqualTypeOf<{
    id: number;
    name: string;
    email: string;
    age: number;
  }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsSafeUser = typeOperators(source, "SafeUser");
  expect(tagsSafeUser, "SafeUser").toContain("Omit");
});
