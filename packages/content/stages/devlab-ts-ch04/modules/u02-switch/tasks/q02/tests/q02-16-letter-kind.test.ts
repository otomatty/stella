// このファイルは書き換えないでください
import source from "../src/q02-16-letter-kind.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { letterKind, letters } from "../src/q02-16-letter-kind";
test("問16 letterKind", () => {
  expect(letterKind("a")).toBe("母音");
  expect(letterKind("u")).toBe("母音");
  expect(letterKind("b")).toBe("子音");
  expectTypeOf(letterKind).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(letterKind).returns.toEqualTypeOf<"母音" | "子音">();
});

test("letters の確認", () => {
  expect(letters(" Bee! 3 ")).toStrictEqual({ vowels: 2, consonants: 1 });
  expect(letters("AEIOUxyz")).toStrictEqual({ vowels: 5, consonants: 3 });
  expect(letters("!? あ")).toStrictEqual({ vowels: 0, consonants: 0 });
  expectTypeOf(letters).toEqualTypeOf<(text: string) => { vowels: number; consonants: number }>();
});

test("引数を switch で分岐する", () => {
  for (const name of ["letterKind"]) {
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
