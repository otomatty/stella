import source from "../src/q01-typeof.ts?raw";
import { typeOperators } from "./syntax";
import { describe, expect, expectTypeOf, test } from "vitest";
import {
  type Config,
  type Theme,
  DEFAULT_CONFIG,
  isTheme,
  mergeConfig,
  buildConfig,
} from "../src/q01-typeof";

describe("Config", () => {
  test("DEFAULT_CONFIG の型になっている", () => {
    expectTypeOf<Config>().toEqualTypeOf<{
      host: string;
      port: number;
      debug: boolean;
      features: { chat: boolean; video: boolean };
    }>();
  });
});

describe("mergeConfig", () => {
  test("DEFAULT_CONFIG に重ねる", () => {
    expect(mergeConfig({ port: 8080 })).toEqual({ ...DEFAULT_CONFIG, port: 8080 });
    expect(mergeConfig({})).toEqual(DEFAULT_CONFIG);
    expect(mergeConfig({ host: "example.com", debug: true })).toEqual({
      host: "example.com",
      port: 3000,
      debug: true,
      features: { chat: true, video: false },
    });
  });

  test("DEFAULT_CONFIG は変えない", () => {
    mergeConfig({ port: 1 });
    expect(DEFAULT_CONFIG.port).toBe(3000);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(mergeConfig).parameters.toEqualTypeOf<
      [{ host?: string; port?: number; debug?: boolean }]
    >();
    expectTypeOf(mergeConfig).returns.toEqualTypeOf<Config>();
  });
});

describe("Theme と isTheme", () => {
  test("Theme の型", () => {
    expectTypeOf<Theme>().toEqualTypeOf<"light" | "dark" | "system">();
  });

  test("Theme のどれかなら true", () => {
    expect(isTheme("dark")).toBe(true);
    expect(isTheme("blue")).toBe(false);
  });

  test("型ガード関数になっている", () => {
    expectTypeOf(isTheme).parameters.toEqualTypeOf<[string]>();
    expectTypeOf(isTheme).guards.toEqualTypeOf<Theme>();
  });
});

test("buildConfig の確認", () => {
  expect(buildConfig({ theme: "blue" })).toBeUndefined();
  expect(buildConfig({ theme: "light", port: 0 })).toBeUndefined();
  expect(buildConfig({ theme: "system", port: 1.2 })).toBeUndefined();
  expect(buildConfig({ theme: "dark", port: 65536 })).toBeUndefined();
  expectTypeOf(buildConfig).toEqualTypeOf<
    (input: {
      theme: string;
      host?: string;
      port?: number;
      debug?: boolean;
    }) => { theme: Theme; settings: Config } | undefined
  >();
  const cfg = buildConfig({ theme: "dark", port: 1, debug: false });
  expect(cfg).toStrictEqual({ theme: "dark", settings: { ...DEFAULT_CONFIG, port: 1 } });
  expect(cfg?.settings.features).not.toBe(DEFAULT_CONFIG.features);
  expect(buildConfig({ theme: "system", port: 65535 })?.settings.port).toBe(65535);
});

test("指定された型の作り方を確認する", () => {
  const tagsConfig = typeOperators(source, "Config");
  expect(tagsConfig, "Config").toContain("typeof DEFAULT_CONFIG");
  const tagsTheme = typeOperators(source, "Theme");
  expect(tagsTheme, "Theme").toContain("typeof THEMES");
  expect(tagsTheme, "Theme").toContain("[]");
});
