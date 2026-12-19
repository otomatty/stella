// このファイルは書き換えないでください
import source from "../src/q07-03-roles.ts?raw";
import { constLiteral } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { ROLES, canEdit } from "../src/q07-03-roles";
test("問3 ROLES", () => {
  expect(ROLES).toEqual(["admin", "editor", "viewer"]);
  expectTypeOf<typeof ROLES>().toEqualTypeOf<readonly ["admin", "editor", "viewer"]>();
});

test("canEdit の確認", () => {
  expect(canEdit("admin")).toBe(true);
  expect(canEdit("editor")).toBe(true);
  expect(canEdit("viewer")).toBe(false);
  expectTypeOf(canEdit).toEqualTypeOf<(role: "admin" | "editor" | "viewer") => boolean>();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "ROLES")).toBe(true);
});
