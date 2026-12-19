// このファイルは書き換えないでください
import source from "../src/q02-08-roman-digit.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { romanDigit, sectionHeading } from "../src/q02-08-roman-digit";
test("問8 romanDigit", () => {
  expect(romanDigit(1)).toBe("I");
  expect(romanDigit(4)).toBe("IV");
  expect(romanDigit(5)).toBe("V");
  expect(romanDigit(6)).toBe("");
  expectTypeOf(romanDigit).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(romanDigit).returns.toEqualTypeOf<string>();
});

test("sectionHeading の確認", () => {
  expect(sectionHeading(4, " 検査 ")).toBe("IV. 検査");
  expect(sectionHeading(5, "   ")).toBe("未設定");
  expect(sectionHeading(6, "期末")).toBe("未設定");
  expect(sectionHeading(1, "最初")).toBe("I. 最初");
  expectTypeOf(sectionHeading).toEqualTypeOf<(n: number, title: string) => string>();
});

test("引数を switch で分岐する", () => {
  for (const name of ["romanDigit"]) {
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
