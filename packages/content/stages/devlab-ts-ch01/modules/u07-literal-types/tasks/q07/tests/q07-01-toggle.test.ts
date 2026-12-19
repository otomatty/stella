// このファイルは書き換えないでください
import source from "../src/q07-01-toggle.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { toggle } from "../src/q07-01-toggle";
test("問1 toggle", () => {
  expect(toggle("on")).toBe("off");
  expect(toggle("off")).toBe("on");
  expectTypeOf(toggle).parameters.toEqualTypeOf<["on" | "off"]>();
  expectTypeOf(toggle).returns.toEqualTypeOf<"on" | "off">();
});

test("2回切り替えると元に戻る", () => {
  expect(toggle(toggle("on"))).toBe("on");
  expect(toggle(toggle("off"))).toBe("off");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["toggle"]) {
    const fn = declaration(source, name);
    expect(fn.returnType, name).toBeTruthy();
    expect(
      fn.params.every(
        (p) =>
          p.type === "Identifier" && p.typeAnnotation !== null && p.typeAnnotation !== undefined,
      ),
      name,
    ).toBe(true);
  }
});
