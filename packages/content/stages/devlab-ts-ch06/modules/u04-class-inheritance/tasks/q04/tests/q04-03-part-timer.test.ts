// このファイルは書き換えないでください
import source from "../src/q04-03-part-timer.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Staff, PartTimer } from "../src/q04-03-part-timer";

test("問3 PartTimer", () => {
  expect(new Staff("山田", 300000).pay()).toBe(300000);
  expect(new PartTimer("鈴木", 1200, 10).pay()).toBe(12000);
  expect(new PartTimer("鈴木", 1200, 10).name).toBe("鈴木");
  expectTypeOf(PartTimer).constructorParameters.toEqualTypeOf<
    [name: string, hourly: number, hours: number]
  >();
});

test("境界と組み合わせ", () => {
  const p = new PartTimer("林", 870, 0);
  expect(p.salary).toBe(0);
  expect(p.pay()).toBe(0);
});

test("親クラスを継承する宣言", () => {
  expect(concrete(source, "PartTimer").parent).toBe("Staff");
});
