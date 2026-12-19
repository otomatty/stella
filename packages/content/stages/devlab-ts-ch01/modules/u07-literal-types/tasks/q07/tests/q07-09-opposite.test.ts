// このファイルは書き換えないでください
import source from "../src/q07-09-opposite.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { opposite } from "../src/q07-09-opposite";
test("問9 opposite", () => {
  expect(opposite("north")).toBe("south");
  expect(opposite("east")).toBe("west");
  expect(opposite("west")).toBe("east");
  expectTypeOf(opposite).parameters.toEqualTypeOf<["north" | "south" | "east" | "west"]>();
  expectTypeOf(opposite).returns.toEqualTypeOf<"north" | "south" | "east" | "west">();
});

test("南から北への向きと往復", () => {
  expect(opposite("south")).toBe("north");
  expect(opposite(opposite("east"))).toBe("east");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["opposite"]) {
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
