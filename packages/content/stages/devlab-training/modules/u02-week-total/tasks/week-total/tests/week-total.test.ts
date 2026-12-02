import { describe, expect, it } from "vitest";
// 受講者のテストも型の確認に含め、実行は Vitest の include に任せる。
import type {} from "../src/week-total/other-week.test.ts";
import { sumWeek } from "../src/week-total/sum-week.ts";
import type { WorkRecord } from "../src/shared/records.ts";

const records: WorkRecord[] = [
  {
    id: "a",
    week: "2026-W10",
    title: "設計レビュー",
    minutes: 30,
    status: "confirmed",
  },
  {
    id: "b",
    week: "2026-W10",
    title: "動作確認",
    minutes: 20,
    status: "draft",
  },
  {
    id: "c",
    week: "2026-W10",
    title: "画面調整",
    minutes: null,
    status: "draft",
  },
];

describe("指定週の合計", () => {
  it("同じ週の確定30分と下書き20分を足す", () => {
    expect(sumWeek(records, "2026-W10")).toBe(50);
  });

  it("該当する記録がなければ0分を返す", () => {
    expect(sumWeek(records, "2026-W12")).toBe(0);
  });

  it("別の週の60分を加えても指定週の合計は変わらない", () => {
    const otherWeek: WorkRecord = {
      id: "d",
      week: "2026-W11",
      title: "資料整理",
      minutes: 60,
      status: "confirmed",
    };
    const total = sumWeek(records, "2026-W10");
    expect(total).toBe(50);
    expect(sumWeek([...records, otherWeek], "2026-W10")).toBe(total);
  });
});
