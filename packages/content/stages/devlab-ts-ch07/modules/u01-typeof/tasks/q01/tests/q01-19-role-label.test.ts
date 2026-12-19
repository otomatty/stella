// このファイルは書き換えないでください
import source from "../src/q01-19-role-label.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { roleLabel, groupRoles, ROLE_LABELS } from "../src/q01-19-role-label";
test("問19 roleLabel", () => {
  expect(roleLabel("admin")).toBe("管理者");
  expect(roleLabel("member")).toBe("一般");
  expectTypeOf(roleLabel).parameters.toEqualTypeOf<["admin" | "member"]>();
  expectTypeOf(roleLabel).returns.toEqualTypeOf<string>();
});

test("groupRoles の確認", () => {
  expect(
    groupRoles(
      [
        { name: "A", role: "member" },
        { name: "B", role: "admin" },
        { name: "C", role: "member" },
      ],
      () => true,
    ),
  ).toStrictEqual(["一般: A、C", "管理者: B"]);
  expect(
    groupRoles(
      [
        { name: "A", role: "member" },
        { name: "B", role: "admin" },
      ],
      (r) => r === "admin",
    ),
  ).toStrictEqual(["管理者: B"]);
  expect(groupRoles([], () => true)).toStrictEqual([]);
  expectTypeOf(groupRoles).toEqualTypeOf<
    (
      people: readonly { name: string; role: keyof typeof ROLE_LABELS }[],
      filter: (role: keyof typeof ROLE_LABELS) => boolean,
    ) => string[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsroleLabel = typeOperators(source, "roleLabel");
  expect(tagsroleLabel, "roleLabel").toContain("typeof ROLE_LABELS");
  expect(tagsroleLabel, "roleLabel").toContain("keyof");
});
