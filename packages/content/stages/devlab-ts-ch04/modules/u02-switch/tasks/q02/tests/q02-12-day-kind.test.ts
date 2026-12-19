// このファイルは書き換えないでください
import source from "../src/q02-12-day-kind.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { dayKind, busPrice } from "../src/q02-12-day-kind";
test("問12 dayKind", () => {
  expect(dayKind("月")).toBe("平日");
  expect(dayKind("金")).toBe("平日");
  expect(dayKind("土")).toBe("週末");
  expect(dayKind("日")).toBe("週末");
  expect(() => dayKind("祝")).toThrow(Error);
  expectTypeOf(dayKind).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(dayKind).returns.toEqualTypeOf<"平日" | "週末">();
});

test("busPrice の確認", () => {
  expect(busPrice("日", 12)).toBe(60);
  expect(busPrice("月", 13)).toBe(240);
  expect(busPrice("金", 5)).toBe(0);
  expect(() => busPrice("?", 4)).toThrow(Error);
  expectTypeOf(busPrice).toEqualTypeOf<(day: string, age: number) => number>();
});

test("引数を switch で分岐する", () => {
  for (const name of ["dayKind"]) {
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
