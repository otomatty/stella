// このファイルは書き換えないでください
import source from "../src/q04-12-roles.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { User, Admin, roles } from "../src/q04-12-roles";

test("問12 roles", () => {
  expect(roles([new User("山田"), new Admin("佐藤")])).toEqual(["山田: 一般", "佐藤: 管理者"]);
});

test("境界と組み合わせ", () => {
  class Guest extends User {
    override role(): string {
      return "ゲスト";
    }
  }
  expect(roles(Object.freeze([new Admin("海"), new Guest("花"), new User("海")]))).toStrictEqual([
    "海: 管理者",
    "花: ゲスト",
    "海: 一般",
  ]);
  expect(roles([])).toStrictEqual([]);
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "Admin").parent).toBe("User");
});
