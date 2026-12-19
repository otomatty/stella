// このファイルは書き換えないでください
import source from "../src/q04-20-to-rows.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toRows, type User, type UserRow, type SortKey, updatedRows } from "../src/q04-20-to-rows";
test("問20 toRows", () => {
  const users: User[] = [
    { id: 2, name: "佐藤", email: "s@example.com", password: "x", age: 41 },
    { id: 1, name: "山田", email: "y@example.com", password: "y", age: 30 },
  ];
  expect(toRows(users)).toStrictEqual([
    { id: 1, name: "山田", age: 30 },
    { id: 2, name: "佐藤", age: 41 },
  ]);
  expectTypeOf(toRows).parameters.toEqualTypeOf<[readonly User[]]>();
  expectTypeOf(toRows).returns.toEqualTypeOf<UserRow[]>();
});

test("updatedRows の確認", () => {
  expectTypeOf(updatedRows).toEqualTypeOf<
    (
      users: readonly User[],
      edits: readonly (Pick<User, "id"> & Partial<Pick<User, "name" | "age">>)[],
      key: "id" | "age",
    ) => Readonly<UserRow>[]
  >();
  const data = Object.freeze([
    Object.freeze({ id: 2, name: "太郎", email: "a", age: 0, password: "x" }),
    Object.freeze({ id: 1, name: "花", email: "b", age: 30, password: "y" }),
  ]);
  const edit = { id: 1, age: 0, password: "余分" };
  const result = updatedRows(data, [{ id: 1, name: "風" }, { id: 9, name: "追加" }, edit], "age");
  expect(result).toStrictEqual([
    { id: 1, name: "風", age: 0 },
    { id: 2, name: "太郎", age: 0 },
  ]);
  expect(result.every((x) => Object.isFrozen(x))).toBe(true);
  expect(updatedRows(data, [], "age").map((x) => x.id)).toStrictEqual([2, 1]);
  expect(updatedRows(data, [], "id").map((x) => x.id)).toStrictEqual([1, 2]);
  expect(updatedRows([], [], "id")).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  expectTypeOf<SortKey>().toEqualTypeOf<"id" | "age">();
  const operators = typeOperators(source, "SortKey");
  for (const tag of ["keyof", "Omit", "ReturnType", "typeof toRows", "[]"]) {
    expect(operators, "SortKey").toContain(tag);
  }
  expect(typeOperators(source, "updatedRows")).toContain("SortKey");
  const tagsUserRow = typeOperators(source, "UserRow");
  expect(tagsUserRow, "UserRow").toContain("Pick");
});
