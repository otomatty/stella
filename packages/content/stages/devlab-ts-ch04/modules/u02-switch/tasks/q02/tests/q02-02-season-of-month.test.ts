// このファイルは書き換えないでください
import source from "../src/q02-02-season-of-month.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { seasonOfMonth } from "../src/q02-02-season-of-month";
test("問2 seasonOfMonth", () => {
  expect(seasonOfMonth(4)).toBe("春");
  expect(seasonOfMonth(8)).toBe("夏");
  expect(seasonOfMonth(9)).toBe("秋");
  expect(seasonOfMonth(1)).toBe("冬");
  expect(() => seasonOfMonth(13)).toThrow(Error);
  expectTypeOf(seasonOfMonth).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(seasonOfMonth).returns.toEqualTypeOf<"春" | "夏" | "秋" | "冬">();
});

test("境界と組み合わせ", () => {
  expect(seasonOfMonth(3)).toBe("春");
  expect(seasonOfMonth(5)).toBe("春");

  expect(seasonOfMonth(11)).toBe("秋");
  expect(seasonOfMonth(12)).toBe("冬");
  expect(seasonOfMonth(2)).toBe("冬");
  expect(() => seasonOfMonth(0)).toThrow(Error);
});

test("引数を switch で分岐する", () => {
  for (const name of ["seasonOfMonth"]) {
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
