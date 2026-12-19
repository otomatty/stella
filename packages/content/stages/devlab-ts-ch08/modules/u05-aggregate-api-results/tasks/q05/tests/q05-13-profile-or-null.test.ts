// このファイルは書き換えないでください
import source from "../src/q05-13-profile-or-null.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { profileOrNull, type User, type Post } from "../src/q05-13-profile-or-null";
test("問13 profileOrNull", async () => {
  const profile = await profileOrNull(2);
  expect(profile?.user.name).toBe("佐藤");
  await expect(profileOrNull(3)).resolves.toBeNull();
  await expect(profileOrNull(9)).resolves.toBeNull();
  expectTypeOf(profileOrNull).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(profileOrNull).returns.toEqualTypeOf<
    Promise<{ user: User; posts: Post[] } | null>
  >();
});

test("境界と組み合わせ", async () => {
  await expect(profileOrNull(4)).resolves.toStrictEqual({
    user: { id: 4, name: "田中" },
    posts: [],
  });
  await expect(profileOrNull(3)).resolves.toBe(null);
  await expect(profileOrNull(9)).resolves.toBe(null);
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["profileOrNull"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
