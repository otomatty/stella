// このファイルは書き換えないでください
import source from "../src/q04-18-child-ticket.ts?raw";
import { contract, concrete } from "./syntax";
import { expectTypeOf, expect, test } from "vitest";
import {
  AdmissionTicket,
  ChildTicket,
  type Discount,
  ticketTotal,
} from "../src/q04-18-child-ticket";

test("問18 ChildTicket", () => {
  expect(new AdmissionTicket(1500).finalPrice()).toBe(1500);
  expect(new ChildTicket(1500).finalPrice()).toBe(750);
  expect(new ChildTicket(999).finalPrice()).toBe(499);
});

test("ticketTotal の確認", () => {
  expect(
    ticketTotal(
      [new AdmissionTicket(21), new ChildTicket(21)],
      [{ apply: (n) => n - 2 }, { apply: (n) => Math.floor(n / 2) }],
    ),
  ).toBe(13);
  expect(ticketTotal([new ChildTicket(1)], [])).toBe(0);
  expect(ticketTotal([], [])).toBe(0);
  expectTypeOf(ticketTotal).toEqualTypeOf<
    (tickets: readonly AdmissionTicket[], discounts: readonly Discount[]) => number
  >();
});

test("親クラスを継承する宣言", () => {
  expect(contract(source, "Discount")).toBe(true);
  expect(concrete(source, "ChildTicket").parent).toBe("AdmissionTicket");
});
