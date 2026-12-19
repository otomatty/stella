// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { greetUser } from "../src/q02-01-greet-user";
test("問1 greetUser", () => {
  expect(greetUser({ name: "山田太郎", nickname: "たろう" })).toBe("こんにちは、たろうさん");
  expect(greetUser({ name: "佐藤花子" })).toBe("こんにちは、佐藤花子さん");
  expectTypeOf(greetUser).parameters.toEqualTypeOf<[{ name: string; nickname?: string }]>();
  expectTypeOf(greetUser).returns.toEqualTypeOf<string>();
});

test("空文字の愛称は省略と区別する", () => {
  expect(greetUser({ name: "春", nickname: "" })).toBe("こんにちは、さん");
  expect(greetUser(Object.freeze({ name: "春" }))).toBe("こんにちは、春さん");
});
