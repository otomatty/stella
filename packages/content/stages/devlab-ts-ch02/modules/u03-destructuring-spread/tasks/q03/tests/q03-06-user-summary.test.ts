// このファイルは書き換えないでください
import source from "../src/q03-06-user-summary.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { userSummary, type User } from "../src/q03-06-user-summary";
test("問6 userSummary", () => {
  expect(userSummary({ id: 1, name: "山田", age: 30, email: "y@example.com" })).toBe("山田（30）");
  expectTypeOf(userSummary).parameters.toEqualTypeOf<[User]>();
  expectTypeOf(userSummary).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(userSummary(Object.freeze({ id: 7, name: "花", age: 0, email: "a@b" }))).toBe("花（0）");
});

test("分割代入で取り出す", () => {
  const fn = declaration(source, "userSummary");
  expect(nodes([fn.params, fn.body], "ObjectPattern").length).toBeGreaterThan(0);
});
