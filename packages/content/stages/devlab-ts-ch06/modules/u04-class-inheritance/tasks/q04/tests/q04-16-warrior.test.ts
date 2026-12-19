// このファイルは書き換えないでください
import source from "../src/q04-16-warrior.ts?raw";
import { concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import { Character, Warrior, battle } from "../src/q04-16-warrior";

test("問16 Warrior", () => {
  const c = new Character(100);
  c.damage(30);
  expect(c.hp).toBe(70);
  const w = new Warrior(100);
  w.damage(30);
  expect(w.hp).toBe(85);
  w.damage(500);
  expect(w.hp).toBe(0);
});

test("battle の確認", () => {
  expectTypeOf(battle).toEqualTypeOf<
    (group: readonly Character[], ...hits: number[]) => number[][]
  >();
  const a = new Character(8);
  const b = new Warrior(8);
  expect(battle([a, b], 3, 8, 4)).toStrictEqual([
    [5, 7],
    [0, 3],
    [0, 1],
  ]);
  expect(a.hp).toBe(0);
  expect(b.hp).toBe(1);
  expect(battle([b])).toStrictEqual([]);
  expect(battle([], 2)).toStrictEqual([[]]);
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "Warrior").parent).toBe("Character");
});
