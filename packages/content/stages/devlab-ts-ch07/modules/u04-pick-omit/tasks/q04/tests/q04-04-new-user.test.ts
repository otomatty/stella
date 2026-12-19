// このファイルは書き換えないでください
import source from "../src/q04-04-new-user.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type NewUser } from "../src/q04-04-new-user";
test("問4 NewUser", () => {
  expectTypeOf<NewUser>().toEqualTypeOf<{
    name: string;
    email: string;
    password: string;
    age: number;
  }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsNewUser = typeOperators(source, "NewUser");
  expect(tagsNewUser, "NewUser").toContain("Omit");
});
