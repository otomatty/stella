// このファイルは書き換えないでください
import source from "../src/q05-04-parking-lot.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { ParkingLot } from "../src/q05-04-parking-lot";

test("問4 ParkingLot", () => {
  const lot = new ParkingLot(1);
  expect(lot.park("A")).toBe(true);
  expect(lot.park("B")).toBe(false);
  expect(lot.free()).toBe(0);
  lot.leave("A");
  expect(lot.free()).toBe(1);
});

test("境界と組み合わせ", () => {
  const p = new ParkingLot(2);
  expect(p.park("A")).toBe(true);
  expect(p.park("A")).toBe(false);
  expect(p.free()).toBe(1);
  p.leave("B");
  expect(p.park("B")).toBe(true);
  expect(p.free()).toBe(0);
  expect(new ParkingLot(0).park("A")).toBe(false);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "ParkingLot").privateFields).toBeGreaterThan(0);
});
