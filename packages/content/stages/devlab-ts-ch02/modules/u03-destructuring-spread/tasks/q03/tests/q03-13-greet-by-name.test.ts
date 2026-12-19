// このファイルは書き換えないでください
import source from "../src/q03-13-greet-by-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { greetByName, type User, greetAs } from "../src/q03-13-greet-by-name";
test("問13 greetByName", () => {
  expect(greetByName({ id: 1, name: "山田", age: 30, email: "y@example.com" })).toBe(
    "こんにちは、山田さん",
  );
  expectTypeOf(greetByName).parameters.toEqualTypeOf<[User]>();
  expectTypeOf(greetByName).returns.toEqualTypeOf<string>();
});

test("greetAs の確認", () => {
  expect(
    greetAs(Object.freeze({ id: 1, name: "空", age: 20, email: "a" }), { alias: " 海 " }),
  ).toBe("こんにちは、海さん");
  expect(greetAs({ id: 1, name: "空", age: 20, email: "a" }, { alias: "  " })).toBe(
    "こんにちは、空さん",
  );
  expect(greetAs({ id: 1, name: "空", age: 20, email: "a" }, {})).toBe("こんにちは、空さん");
  expectTypeOf(greetAs).toEqualTypeOf<(user: User, options: { alias?: string }) => string>();
});

test("分割代入で取り出す", () => {
  const fn = declaration(source, "greetByName");
  expect(nodes(fn.params, "ObjectPattern").length).toBeGreaterThan(0);
});
