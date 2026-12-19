// このファイルは書き換えないでください
import source from "../src/q02-19-user-labels.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { USER_LABELS, type UserLabels, labeledDiff, type User } from "../src/q02-19-user-labels";
test("問19 UserLabels", () => {
  expectTypeOf<UserLabels>().toEqualTypeOf<{
    id: string;
    name: string;
    email: string;
    age: string;
  }>();
  expect(USER_LABELS.email).toBe("メール");
});

test("labeledDiff の確認", () => {
  expect(
    labeledDiff(
      { id: 7, name: "空", age: 0, email: "a" },
      { id: 5, name: "水", age: 3, email: "b" },
      ["age", "id", "age", "name"],
    ),
  ).toStrictEqual(["年齢: 0 → 3", "ID: 7 → 5", "名前: 空 → 水"]);
  expect(
    labeledDiff(
      { id: 5, name: "水", age: 3, email: "b" },
      { id: 6, name: "海", age: 3, email: "b" },
      ["age", "email"],
    ),
  ).toStrictEqual([]);
  expect(
    labeledDiff(
      { id: 5, name: "水", age: 3, email: "b" },
      { id: 7, name: "空", age: 0, email: "a" },
      [],
    ),
  ).toStrictEqual([]);
  expectTypeOf(labeledDiff).toEqualTypeOf<
    (a: User, b: User, keys: readonly (keyof UserLabels)[]) => string[]
  >();
  expect(USER_LABELS).toStrictEqual({ id: "ID", name: "名前", email: "メール", age: "年齢" });
});

test("指定された型の作り方を確認する", () => {
  const tagsUserLabels = typeOperators(source, "UserLabels");
  expect(tagsUserLabels, "UserLabels").toContain("Record");
  expect(tagsUserLabels, "UserLabels").toContain("keyof");
});
