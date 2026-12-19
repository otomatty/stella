// このファイルは書き換えないでください
import source from "../src/q02-18-key-name.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { keyName, readKeys } from "../src/q02-18-key-name";
test("問18 keyName", () => {
  expect(keyName(13)).toBe("Enter");
  expect(keyName(27)).toBe("Escape");
  expect(keyName(32)).toBe("Space");
  expect(keyName(65)).toBe("Other");
  expectTypeOf(keyName).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(keyName).returns.toEqualTypeOf<string>();
});

test("readKeys の確認", () => {
  expect(readKeys([13, 1, 32, 27, 13])).toStrictEqual(["Enter", "Space"]);
  expect(readKeys([27, 32])).toStrictEqual([]);
  expect(readKeys([0, 13, 13])).toStrictEqual(["Enter", "Enter"]);
  expect(readKeys([])).toStrictEqual([]);
  expectTypeOf(readKeys).toEqualTypeOf<(codes: readonly number[]) => string[]>();
});

test("引数を switch で分岐する", () => {
  for (const name of ["keyName"]) {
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
