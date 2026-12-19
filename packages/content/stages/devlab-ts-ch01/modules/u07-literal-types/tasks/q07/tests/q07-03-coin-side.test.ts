// このファイルは書き換えないでください
import source from "../src/q07-03-coin-side.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { coinSide } from "../src/q07-03-coin-side";
test("問3 coinSide", () => {
  expect(coinSide(4)).toBe("表");
  expect(coinSide(3)).toBe("裏");
  expectTypeOf(coinSide).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(coinSide).returns.toEqualTypeOf<"表" | "裏">();
});

test("負の数と0", () => {
  expect(coinSide(-2)).toBe("表");
  expect(coinSide(-3)).toBe("裏");
  expect(coinSide(0)).toBe("表");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["coinSide"]) {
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
