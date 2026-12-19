// このファイルは書き換えないでください
import source from "../src/q02-13-values-of.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { valuesOf, type User } from "../src/q02-13-values-of";
test("問13 valuesOf", () => {
  const user: User = { id: 1, name: "山田", email: "y@example.com", age: 30 };
  expect(valuesOf(user, ["name", "age"])).toEqual(["山田", 30]);
  expect(valuesOf(user, [])).toEqual([]);
  expectTypeOf(valuesOf).parameters.toEqualTypeOf<
    [User, readonly ("id" | "name" | "email" | "age")[]]
  >();
  expectTypeOf(valuesOf).returns.toEqualTypeOf<(string | number)[]>();
});

test("境界と組み合わせ", () => {
  expect(
    valuesOf({ id: 7, name: "空", age: 0, email: "a" }, ["age", "id", "age", "email"]),
  ).toStrictEqual([0, 7, 0, "a"]);
  expect(valuesOf({ id: 5, name: "水", age: 3, email: "b" }, [])).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagsvaluesOf = typeOperators(source, "valuesOf");
  expect(tagsvaluesOf, "valuesOf").toContain("keyof");
});
