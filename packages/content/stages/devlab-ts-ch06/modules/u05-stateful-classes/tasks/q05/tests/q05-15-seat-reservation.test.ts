// このファイルは書き換えないでください
import source from "../src/q05-15-seat-reservation.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { SeatReservation } from "../src/q05-15-seat-reservation";

test("問15 SeatReservation", () => {
  const r = new SeatReservation();
  r.reserve("A1", "山田");
  r.reserve("A2", "山田");
  r.reserve("B1", "佐藤");
  expect(r.seatsOf("山田")).toEqual(["A1", "A2"]);
  expect(() => {
    r.reserve("A1", "鈴木");
  }).toThrow("予約済みです: A1");
  r.cancel("A1");
  expect(r.seatsOf("山田")).toEqual(["A2"]);
});

test("状態の変化と境界", () => {
  const s = new SeatReservation();
  s.reserve("10", "海");
  s.reserve("2", "海");
  s.reserve("3", "山");
  expect(s.seatsOf("海")).toStrictEqual(["10", "2"]);
  expect(s.move("10", "3")).toBe(false);
  expect(s.move("2", "2")).toBe(false);
  expect(s.move("10", "8")).toBe(true);
  expect(s.seatsOf("海")).toStrictEqual(["8", "2"]);
  expect(s.move("10", "9")).toBe(false);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "SeatReservation").privateFields).toBeGreaterThan(0);
});
