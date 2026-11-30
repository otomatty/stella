import { type PointAward, previousStreakMilestone } from "@stella/shared/points";
import { describe, expect, it } from "vitest";
import {
  dailyGoalLabel,
  exchangeButtonLabel,
  pointAwardMessage,
  pointEntryTitle,
  signedPoints,
} from "./points-display";

describe("ポイントの表示", () => {
  it.each([
    [{ kind: "mission", ref_key: "2026-11-28:review" }, "復習を 5 問解く"],
    [{ kind: "mission", ref_key: "2026-11-28:unknown" }, "ミッション"],
    [{ kind: "daily_bonus", ref_key: "2026-11-28" }, "今日の目標"],
    [{ kind: "streak", ref_key: "2026-11-28" }, "連続学習の節目"],
    [
      { kind: "stage_clear", ref_key: "stage-id", stage_title: "開発の基礎" },
      "ステージの修了「開発の基礎」",
    ],
    [
      { kind: "purchase", ref_key: "stage-id", stage_title: "開発の基礎" },
      "ステージと交換「開発の基礎」",
    ],
    [{ kind: "purchase", ref_key: "stage-id", stage_title: null }, "ステージと交換"],
    [{ kind: "adjust", ref_key: "entry-id" }, "調整"],
  ] as const)("履歴 %o に対応する題を出す", (entry, title) => {
    expect(pointEntryTitle(entry)).toBe(title);
  });

  it("複数の付与を足して 1 つの通知にする", () => {
    const mission: PointAward = {
      kind: "mission",
      ref_key: "2026-11-28:lesson",
      delta: 10,
      study_date: "2026-11-28",
      stage_id: null,
    };
    expect(pointAwardMessage([])).toBeNull();
    expect(pointAwardMessage([mission])).toBe("+10 pt 獲得しました (レッスンを 1 つ完了する)");
    expect(pointAwardMessage([mission, { ...mission, kind: "daily_bonus", delta: 20 }])).toBe(
      "+30 pt 獲得しました (レッスンを 1 つ完了する ほか 1 件)",
    );
    expect(signedPoints(-500)).toBe("-500");
  });

  it("今日の目標の残りと達成済みを表示する", () => {
    expect(dailyGoalLabel({ required: 2, achieved: 1, points: 20, done: false })).toBe(
      "あと 1 つで +20 pt",
    );
    expect(dailyGoalLabel({ required: 2, achieved: 3, points: 20, done: true })).toBe(
      "今日の目標を達成しました",
    );
  });

  it.each([
    [3, 0],
    [7, 3],
    [14, 7],
    [30, 14],
    [60, 30],
    [390, 360],
  ])("次の節目が %i 日なら前の節目は %i 日", (next, previous) => {
    expect(previousStreakMilestone(next)).toBe(previous);
  });

  it("残高が価格と同額なら交換でき、不足分を表示する", () => {
    expect(exchangeButtonLabel(500, 500)).toBe("交換する");
    expect(exchangeButtonLabel(120, 500)).toBe("あと 380 pt");
  });
});
