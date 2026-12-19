import { describe, expect, expectTypeOf, test } from "vitest";
import { type Config, addOrigin, setMaxUsers, changeConfig } from "../src/e01-nested-readonly";

const base = (): Config => ({
  name: "agora",
  allowedOrigins: ["https://example.com"],
  limits: { maxUsers: 50, maxRooms: 5 },
});

describe("Config", () => {
  test("Config の型", () => {
    expectTypeOf<Config>().toEqualTypeOf<{
      readonly name: string;
      readonly allowedOrigins: readonly string[];
      readonly limits: { readonly maxUsers: number; readonly maxRooms: number };
    }>();
  });

  test("中まで書き換えられない", () => {
    const config = base();
    // @ts-expect-error 読み取り専用の配列は、書き換えられる配列に入れられない
    const origins: string[] = config.allowedOrigins;
    expect(origins).toHaveLength(1);
    void (() => {
      // @ts-expect-error limits の中のプロパティも読み取り専用
      config.limits.maxUsers = 999;
    });
  });
});

describe("addOrigin", () => {
  test("origin を足した新しい Config を返し、元は変えない", () => {
    const config = base();
    expect(addOrigin(config, "https://example.org").allowedOrigins).toEqual([
      "https://example.com",
      "https://example.org",
    ]);
    expect(config).toEqual(base());
  });

  test("すでに含まれていれば、そのまま返す", () => {
    const config = base();
    expect(addOrigin(config, "https://example.com")).toBe(config);
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(addOrigin).parameters.toEqualTypeOf<[Config, string]>();
    expectTypeOf(addOrigin).returns.toEqualTypeOf<Config>();
  });
});

describe("setMaxUsers", () => {
  test("limits.maxUsers だけを変えた新しい Config を返し、元は変えない", () => {
    const config = base();
    const updated = setMaxUsers(config, 100);
    expect(updated).toEqual({ ...base(), limits: { maxUsers: 100, maxRooms: 5 } });
    expect(updated.limits).not.toBe(config.limits);
    expect(config).toEqual(base());
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(setMaxUsers).parameters.toEqualTypeOf<[Config, number]>();
    expectTypeOf(setMaxUsers).returns.toEqualTypeOf<Config>();
  });
});

test("changeConfig の確認", () => {
  expect(
    changeConfig(
      { name: "会場", allowedOrigins: ["a"], limits: { maxUsers: 2, maxRooms: 1 } },
      ["a", "b", "b"],
      { maxUsers: 0 },
    ),
  ).toStrictEqual({
    name: "会場",
    allowedOrigins: ["a", "b"],
    limits: { maxUsers: 0, maxRooms: 1 },
  });
  expectTypeOf(changeConfig).toEqualTypeOf<
    (config: Config, origins: readonly string[], options: { maxUsers?: number }) => Config
  >();
  const cfg = Object.freeze({
    name: "会場",
    allowedOrigins: Object.freeze(["a"]),
    limits: Object.freeze({ maxUsers: 2, maxRooms: 1 }),
  });
  expect(changeConfig(cfg, ["a"], {})).toBe(cfg);
  expect(changeConfig(cfg, [], { maxUsers: 2 })).toBe(cfg);
  expect(changeConfig(cfg, ["b"], {}).allowedOrigins).toStrictEqual(["a", "b"]);
  expect(changeConfig(cfg, [], { maxUsers: 3 }).limits).toStrictEqual({ maxUsers: 3, maxRooms: 1 });
});
