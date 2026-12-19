// このファイルは書き換えないでください
import source from "../src/q02-18-ticket.ts?raw";
import { concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { Ticket } from "../src/q02-18-ticket";

test("問18 Ticket", () => {
  const t = new Ticket(1);
  expect(t.isUsed()).toBe(false);
  t.use();
  expect(t.isUsed()).toBe(true);
  expect(() => {
    t.use();
  }).toThrow("使用済みです");
  // @ts-expect-error 使ったかどうかは private
  expectTypeOf<Ticket>().toHaveProperty("used");
});

test("状態の変化と境界", () => {
  const t = new Ticket(0);
  expect(t.enter(" ")).toStrictEqual([]);
  expect(t.isUsed()).toBe(false);
  const a = t.enter(" 山", "山", "海");
  expect(a).toStrictEqual(["山", "海"]);
  a.pop();
  expect(t.enter("空")).toStrictEqual([]);
  t.names().pop();
  expect(t.names()).toStrictEqual(["山", "海"]);
  expect(new Ticket(1).names()).toStrictEqual([]);
});

test("アクセス修飾子で内部の値を守る", () => {
  expect(concrete(source, "Ticket").privateFields).toBeGreaterThanOrEqual(2);
});
