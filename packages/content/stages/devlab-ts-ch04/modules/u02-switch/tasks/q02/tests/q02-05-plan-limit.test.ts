// このファイルは書き換えないでください
import source from "../src/q02-05-plan-limit.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { planLimit, canInvite } from "../src/q02-05-plan-limit";
test("問5 planLimit", () => {
  expect(planLimit("free")).toBe(1);
  expect(planLimit("pro")).toBe(10);
  expect(planLimit("team")).toBe(100);
  expectTypeOf(planLimit).parameters.toEqualTypeOf<["free" | "pro" | "team"]>();
  expectTypeOf(planLimit).returns.toEqualTypeOf<number>();
});

test("canInvite の確認", () => {
  expect(canInvite("free", 0, 1)).toBe(true);
  expect(canInvite("pro", 9, 2)).toBe(false);
  expect(canInvite("team", 99, 1)).toBe(true);
  expect(canInvite("team", 5, 0)).toBe(false);
  expectTypeOf(canInvite).toEqualTypeOf<
    (plan: "free" | "pro" | "team", current: number, add: number) => boolean
  >();
});

test("引数を switch で分岐する", () => {
  for (const name of ["planLimit"]) {
    const fn = declaration(source, name);
    const params = nodes(fn.params, "Identifier").map((id) => id.name);
    const switches = nodes(fn.body, "SwitchStatement");
    expect(
      switches.some(
        (s) =>
          nodes(s.discriminant, "Identifier").some((id) => params.includes(id.name)) &&
          nodes(s.cases, "SwitchCase").filter((c) => c.test !== null).length >= 2,
      ),
      name,
    ).toBe(true);
  }
});
