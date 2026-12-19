// このファイルは書き換えないでください
import source from "../src/q03-09-pick-id-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { pickIdName, type User } from "../src/q03-09-pick-id-name";
test("問9 pickIdName", () => {
  expect(pickIdName({ id: 1, name: "山田", age: 30, email: "y@example.com" })).toEqual({
    id: 1,
    name: "山田",
  });
  expectTypeOf(pickIdName).parameters.toEqualTypeOf<[User]>();
  expectTypeOf(pickIdName).returns.toEqualTypeOf<{ id: number; name: string }>();
});

test("公開する項目だけを返す", () => {
  expect(pickIdName({ id: 42, name: "空", age: 25, email: "a@b" })).toStrictEqual({
    id: 42,
    name: "空",
  });
});

test("分割代入で取り出す", () => {
  const fn = declaration(source, "pickIdName");
  expect(nodes([fn.params, fn.body], "ObjectPattern").length).toBeGreaterThan(0);
});
