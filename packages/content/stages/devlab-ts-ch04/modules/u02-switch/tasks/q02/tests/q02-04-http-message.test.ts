// このファイルは書き換えないでください
import source from "../src/q02-04-http-message.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { httpMessage } from "../src/q02-04-http-message";
test("問4 httpMessage", () => {
  expect(httpMessage(200)).toBe("OK");
  expect(httpMessage(201)).toBe("Created");
  expect(httpMessage(404)).toBe("Not Found");
  expect(httpMessage(500)).toBe("Internal Server Error");
  expect(httpMessage(418)).toBe("Unknown");
  expectTypeOf(httpMessage).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(httpMessage).returns.toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  expect(httpMessage(403)).toBe("Unknown");
});

test("引数を switch で分岐する", () => {
  for (const name of ["httpMessage"]) {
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
