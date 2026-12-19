// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { Lamp } from "../src/q01-19-lamp";

test("問19 Lamp", () => {
  const lamp = new Lamp();
  expect(lamp.on).toBe(false);
  expect(lamp.toggle()).toBe(true);
  expect(lamp.toggle()).toBe(false);
  expectTypeOf<Lamp["on"]>().toEqualTypeOf<boolean>();
  expectTypeOf<Lamp["toggle"]>().toEqualTypeOf<() => boolean>();
});

test("状態の変化と境界", () => {
  const l = new Lamp();
  l.toggle();
  expect(l.run("toggle", "undo", "undo", "undo")).toStrictEqual([false, true, false, false]);
  expect(l.run("toggle")).toStrictEqual([true]);
  expect(new Lamp().on).toBe(false);
  expect(l.run("toggle", "reset", "undo")).toStrictEqual([false, false, false]);
  expect(l.run()).toStrictEqual([]);
});
