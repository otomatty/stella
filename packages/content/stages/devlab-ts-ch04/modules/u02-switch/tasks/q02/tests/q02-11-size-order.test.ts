// このファイルは書き換えないでください
import source from "../src/q02-11-size-order.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sizeOrder, sizeChange } from "../src/q02-11-size-order";
test("問11 sizeOrder", () => {
  expect(sizeOrder("S")).toBe(1);
  expect(sizeOrder("L")).toBe(3);
  expect(sizeOrder("XL")).toBe(4);
  expectTypeOf(sizeOrder).parameters.toEqualTypeOf<["S" | "M" | "L" | "XL"]>();
  expectTypeOf(sizeOrder).returns.toEqualTypeOf<number>();
});

test("sizeChange の確認", () => {
  expect(sizeChange("M", "XL")).toBe("拡大");
  expect(sizeChange("L", "S")).toBe("縮小");
  expect(sizeChange("M", "M")).toBe("同じ");
  expectTypeOf(sizeChange).toEqualTypeOf<
    (before: "S" | "M" | "L" | "XL", after: "S" | "M" | "L" | "XL") => "拡大" | "縮小" | "同じ"
  >();
});

test("引数を switch で分岐する", () => {
  for (const name of ["sizeOrder"]) {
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
