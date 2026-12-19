// このファイルは書き換えないでください
import source from "../src/q02-19-element-of.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { elementOf, elementVote } from "../src/q02-19-element-of";
test("問19 elementOf", () => {
  expect(elementOf("牡羊")).toBe("火");
  expect(elementOf("射手")).toBe("火");
  expect(elementOf("乙女")).toBe("地");
  expectTypeOf(elementOf).parameters.toEqualTypeOf<
    ["牡羊" | "獅子" | "射手" | "牡牛" | "乙女" | "山羊"]
  >();
  expectTypeOf(elementOf).returns.toEqualTypeOf<"火" | "地">();
});

test("elementVote の確認", () => {
  expect(elementVote(["牡羊", "獅子", "乙女"])).toBe("火");
  expect(elementVote(["射手", "牡牛", "山羊"])).toBe("地");
  expect(elementVote(["射手", "乙女"])).toBe("同数");
  expect(elementVote([])).toBe("同数");
  expectTypeOf(elementVote).toEqualTypeOf<
    (
      signs: readonly ("牡羊" | "獅子" | "射手" | "牡牛" | "乙女" | "山羊")[],
    ) => "火" | "地" | "同数"
  >();
});

test("引数を switch で分岐する", () => {
  for (const name of ["elementOf"]) {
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
