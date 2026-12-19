// このファイルは書き換えないでください
import source from "../src/q07-14-read-mode.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { readMode } from "../src/q07-14-read-mode";
test("問14 readMode", () => {
  expect(readMode(" AuTo ", true)).toBe("dark");
  expect(readMode("AUTO", false)).toBe("light");
  expect(readMode(" Light ", true)).toBe("light");
  expect(readMode("DARK", false)).toBe("dark");
  expect(readMode(" ab ", true)).toBe("invalid");
  expectTypeOf(readMode).toEqualTypeOf<
    (text: string, night: boolean) => "light" | "dark" | "invalid"
  >();
});

test("引数と戻り値を明示する", () => {
  for (const name of ["readMode"]) {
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
