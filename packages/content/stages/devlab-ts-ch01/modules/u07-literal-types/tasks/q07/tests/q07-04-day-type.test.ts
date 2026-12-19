// このファイルは書き換えないでください
import source from "../src/q07-04-day-type.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { dayType } from "../src/q07-04-day-type";
test("問4 dayType", () => {
  expect(dayType(0)).toBe("休日");
  expect(dayType(3)).toBe("平日");
  expectTypeOf(dayType).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(dayType).returns.toEqualTypeOf<"平日" | "休日">();
});

test("金曜から月曜までの切り替わり", () => {
  expect(dayType(5)).toBe("平日");
  expect(dayType(6)).toBe("休日");
  expect(dayType(1)).toBe("平日");
});

test("引数と戻り値を明示する", () => {
  for (const name of ["dayType"]) {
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
