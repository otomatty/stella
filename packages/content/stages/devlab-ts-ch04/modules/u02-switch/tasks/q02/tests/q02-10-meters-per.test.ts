// このファイルは書き換えないでください
import source from "../src/q02-10-meters-per.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { metersPer, routeMeters } from "../src/q02-10-meters-per";
test("問10 metersPer", () => {
  expect(metersPer("mm")).toBe(0.001);
  expect(metersPer("cm")).toBe(0.01);
  expect(metersPer("m")).toBe(1);
  expect(metersPer("km")).toBe(1000);
  expectTypeOf(metersPer).parameters.toEqualTypeOf<["mm" | "cm" | "m" | "km"]>();
  expectTypeOf(metersPer).returns.toEqualTypeOf<number>();
});

test("routeMeters の確認", () => {
  expect(
    routeMeters([
      { amount: 1, unit: "km" },
      { amount: 60, unit: "cm" },
      { amount: 200, unit: "mm" },
    ]),
  ).toBeCloseTo(1000.8);
  expect(() => routeMeters([{ amount: -1, unit: "m" }])).toThrow(Error);
  expect(routeMeters([])).toBe(0);
  expectTypeOf(routeMeters).toEqualTypeOf<
    (parts: readonly { amount: number; unit: "mm" | "cm" | "m" | "km" }[]) => number
  >();
});

test("引数を switch で分岐する", () => {
  for (const name of ["metersPer"]) {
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
