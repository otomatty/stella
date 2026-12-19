// このファイルは書き換えないでください
import source from "../src/q01-07-role-labels.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type RoleLabels, type MemberLabel } from "../src/q01-07-role-labels";
test("問7 RoleLabels", () => {
  expectTypeOf<RoleLabels>().toEqualTypeOf<{ readonly admin: "管理者"; readonly member: "一般" }>();
});

test("MemberLabel の型", () => {
  expectTypeOf<MemberLabel>().toEqualTypeOf<"一般">();
});

test("指定された型の作り方を確認する", () => {
  const tagsRoleLabels = typeOperators(source, "RoleLabels");
  expect(tagsRoleLabels, "RoleLabels").toContain("typeof ROLE_LABELS");
});
