// このファイルは書き換えないでください
import source from "../src/q02-11-field-label.ts?raw";
import { typeOperators, declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { fieldLabel, profileLines } from "../src/q02-11-field-label";
test("問11 fieldLabel", () => {
  expect(fieldLabel("id")).toBe("ID");
  expect(fieldLabel("email")).toBe("メール");
  expect(fieldLabel("age")).toBe("年齢");
  expectTypeOf(fieldLabel).parameters.toEqualTypeOf<["id" | "name" | "email" | "age"]>();
  expectTypeOf(fieldLabel).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(fieldLabel("name")).toBe("名前");
});

test("profileLines の確認", () => {
  expect(
    profileLines({ id: 1, name: "和", age: 20, email: "a@example.com" }, ["age", "name"]),
  ).toStrictEqual(["年齢：20", "名前：和"]);
  expect(profileLines({ id: 0, name: "x", age: 1, email: "y" }, ["id", "id"])).toStrictEqual([
    "ID：0",
    "ID：0",
  ]);
  expect(profileLines({ id: 1, name: "", age: 2, email: "" }, [])).toStrictEqual([]);

  expectTypeOf(profileLines).toEqualTypeOf<
    (
      user: { id: number; name: string; age: number; email: string },
      keys: readonly ("id" | "name" | "age" | "email")[],
    ) => string[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsfieldLabel = typeOperators(source, "fieldLabel");
  expect(tagsfieldLabel, "fieldLabel").toContain("keyof");
});

test("switch ですべての項目を扱う", () => {
  expect(nodes(declaration(source, "fieldLabel").body, "SwitchStatement").length).toBeGreaterThan(
    0,
  );
});
