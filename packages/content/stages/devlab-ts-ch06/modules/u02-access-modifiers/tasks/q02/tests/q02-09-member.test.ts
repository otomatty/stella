// このファイルは書き換えないでください
import source from "../src/q02-09-member.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Member } from "../src/q02-09-member";

test("問9 Member", () => {
  const m = new Member("山田");
  expect(m.name).toBe("山田");
  expect(m.login()).toBe(1);
  expect(m.login()).toBe(2);
  void (() => {
    // @ts-expect-error name は読み取り専用
    m.name = "佐藤";
  });
  expectTypeOf<Member["login"]>().toEqualTypeOf<() => number>();
});

test("境界と組み合わせ", () => {
  const a = new Member("A");
  a.login();
  expect(a.login()).toBe(2);
  expect(new Member("A").login()).toBe(1);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Member").privateFields).toBeGreaterThanOrEqual(1);
});
