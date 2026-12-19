// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Account } from "../src/q02-01-account";

test("問1 Account", () => {
  const account = new Account("A-1");
  expect(account.id).toBe("A-1");
  void (() => {
    // @ts-expect-error id は読み取り専用
    account.id = "B";
  });
  expectTypeOf(Account).constructorParameters.toEqualTypeOf<[id: string]>();
});

test("境界と組み合わせ", () => {
  expect(new Account("X").id).toBe("X");
});
