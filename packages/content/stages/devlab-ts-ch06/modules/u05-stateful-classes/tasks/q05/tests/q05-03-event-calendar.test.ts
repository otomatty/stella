// このファイルは書き換えないでください
import source from "../src/q05-03-event-calendar.ts?raw";
import { concrete } from "./syntax";
import { expect, test } from "vitest";
import { EventCalendar } from "../src/q05-03-event-calendar";

test("問3 EventCalendar", () => {
  const cal = new EventCalendar();
  cal.add("2026-12-01", "会議");
  cal.add("2026-12-01", "勉強会");
  expect(cal.on("2026-12-01")).toEqual(["会議", "勉強会"]);
  expect(cal.on("2026-12-02")).toEqual([]);
  cal.on("2026-12-01").push("いたずら");
  expect(cal.on("2026-12-01")).toHaveLength(2);
});

test("境界と組み合わせ", () => {
  const c = new EventCalendar();
  c.add("4/1", "入学");
  c.add("4/2", "準備");
  c.add("4/1", "式");
  c.on("4/1").pop();
  expect(c.on("4/1")).toStrictEqual(["入学", "式"]);
  expect(c.on("4/2")).toStrictEqual(["準備"]);
});

test("内部の記録とクラスの宣言", () => {
  expect(concrete(source, "EventCalendar").privateFields).toBeGreaterThan(0);
});
