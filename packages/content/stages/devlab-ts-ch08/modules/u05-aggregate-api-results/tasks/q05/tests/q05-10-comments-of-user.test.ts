// このファイルは書き換えないでください
import source from "../src/q05-10-comments-of-user.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { commentsOfUser } from "../src/q05-10-comments-of-user";
test("問10 commentsOfUser", async () => {
  await expect(commentsOfUser(1)).resolves.toEqual(["いいですね", "参考になりました", "難しそう"]);
  await expect(commentsOfUser(4)).resolves.toEqual([]);
  expectTypeOf(commentsOfUser).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(commentsOfUser).returns.toEqualTypeOf<Promise<string[]>>();
});

test("境界と組み合わせ", async () => {
  await expect(commentsOfUser(2)).resolves.toStrictEqual(["わかりやすい"]);
  await expect(commentsOfUser(3)).rejects.toThrow("投稿を取得できません");
});

test("非同期関数の宣言と待機", () => {
  for (const name of ["commentsOfUser"]) {
    const fn = declaration(source, name);
    expect(fn.async, name).toBe(true);
    expect(fn.returnType, name).toBeDefined();
    expect(nodes(fn.body, "AwaitExpression").length, name).toBeGreaterThan(0);
  }
});
