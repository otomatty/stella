// このファイルは書き換えないでください
import source from "../src/q03-20-reset-keys.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { resetKeys, type Options, saveSettings, type SettingKey } from "../src/q03-20-reset-keys";
test("問20 resetKeys", () => {
  expect(resetKeys({ size: 20, color: "red", bold: true }, ["size"])).toEqual({
    size: 12,
    color: "red",
    bold: true,
  });
  expect(resetKeys({ size: 20, color: "red", bold: true }, ["color", "bold"])).toEqual({
    size: 20,
    color: "black",
    bold: false,
  });
  expectTypeOf(resetKeys).parameters.toEqualTypeOf<
    [Options, readonly ("size" | "color" | "bold")[]]
  >();
  expectTypeOf(resetKeys).returns.toEqualTypeOf<Options>();
});

test("saveSettings の確認", () => {
  expectTypeOf<SettingKey>().toEqualTypeOf<"size" | "color" | "bold">();
  const keys = typeOperators(source, "SettingKey");
  expect(keys).toContain("typeof DEFAULT_OPTIONS");
  expect(keys).toContain("keyof");
  expect(typeOperators(source, "saveSettings")).toContain("SettingKey");
  expectTypeOf(saveSettings).toEqualTypeOf<
    (
      base: Readonly<Options>,
      patch: Partial<Options>,
      reset: readonly (keyof Options)[],
    ) => { value: Readonly<Required<Options>>; changed: (keyof Options)[] }
  >();
  const base = Object.freeze({ size: 12, color: "red", bold: true });
  const result = saveSettings(base, { size: 0, bold: false }, ["size", "color", "size"]);
  expect(result).toStrictEqual({
    value: { size: 12, color: "black", bold: false },
    changed: ["color", "bold"],
  });
  expect(Object.isFrozen(result.value)).toBe(true);
  expect(saveSettings(base, {}, []).value).not.toBe(base);
  expect(saveSettings(base, { size: 4 }, ["size"]).changed).toStrictEqual([]);
  expect(saveSettings(base, { size: 0, color: "", bold: false }, []).changed).toStrictEqual([
    "size",
    "color",
    "bold",
  ]);
});
