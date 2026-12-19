// このファイルは書き換えないでください
import source from "../src/q03-13-time-of-day.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { timeOfDay } from "../src/q03-13-time-of-day";
test("問13 timeOfDay", () => {
  expect(timeOfDay(0)).toBe("午前");
  expect(timeOfDay(11)).toBe("午前");
  expect(timeOfDay(12)).toBe("午後");
  expect(timeOfDay(23)).toBe("午後");
  expect(timeOfDay(24)).toBeUndefined();
  expect(timeOfDay(-1)).toBeUndefined();

  expectTypeOf(timeOfDay).returns.toEqualTypeOf<"午前" | "午後" | undefined>();
});

test("関数の戻り値と中間の変数は推論に任せる", () => {
  for (const name of ["timeOfDay"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeFalsy();
    for (const variable of nodes(fn.body, "VariableDeclarator")) {
      expect(nodes(variable.id, "TSTypeAnnotation"), name).toHaveLength(0);
    }
  }
});
