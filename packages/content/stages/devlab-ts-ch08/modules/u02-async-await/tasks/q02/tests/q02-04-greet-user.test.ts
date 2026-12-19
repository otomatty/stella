// このファイルは書き換えないでください
import source from "../src/q02-04-greet-user.ts?raw";
import { declaration, nodes } from "./syntax";
import { afterEach, expect, expectTypeOf, test, vi } from "vitest";
import { greetUser } from "../src/q02-04-greet-user";
afterEach(() => {
  vi.useRealTimers();
});

test("問4 greetUser", async () => {
  await expect(greetUser(3)).resolves.toBe("こんにちは、鈴木さん");
  expectTypeOf(greetUser).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(greetUser).returns.toEqualTypeOf<Promise<string>>();
});

test("境界と組み合わせ", async () => {
  await expect(greetUser(4)).resolves.toBe("こんにちは、田中さん");
  await expect(greetUser(0)).rejects.toThrow("ユーザー 0 はいません");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["greetUser"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
