import { describe, expect, it } from "vitest";
import { compareTrainingPlanItems, countTrainingPlan, trainingDayStatus } from "./training-plan.js";
import type { TrainingDayStatus } from "./types.js";

const today = "2026-12-01";

describe("特訓の今日の計画", () => {
  it("今日解いた問題は期日によらず今日は済、それ以外は期日で今日と明日以降に分ける", () => {
    expect(trainingDayStatus({ due_date: "2026-11-29", reviewed_today: false }, today)).toBe(
      "today",
    );
    expect(trainingDayStatus({ due_date: today, reviewed_today: false }, today)).toBe("today");
    expect(trainingDayStatus({ due_date: "2026-12-02", reviewed_today: false }, today)).toBe(
      "later",
    );
    expect(trainingDayStatus({ due_date: "2026-12-02", reviewed_today: true }, today)).toBe("done");
  });

  it("今日 → 今日は済 → 明日以降、同じ扱いの中は期日・誤答の多い順・ID 順に並べる", () => {
    const item = (
      question_id: string,
      status: TrainingDayStatus,
      due_date: string,
      lapses = 2,
    ) => ({
      question_id,
      status,
      due_date,
      lapses,
    });
    const sorted = [
      item("later-far", "later", "2026-12-04"),
      item("done", "done", "2026-12-02"),
      item("today-few", "today", "2026-11-30", 2),
      item("later-near", "later", "2026-12-02"),
      item("today-many", "today", "2026-11-30", 5),
      item("today-old", "today", "2026-11-28"),
      item("today-b", "today", today),
      item("today-a", "today", today),
    ].sort(compareTrainingPlanItems);
    expect(sorted.map((i) => i.question_id)).toEqual([
      "today-old",
      "today-many",
      "today-few",
      "today-a",
      "today-b",
      "done",
      "later-near",
      "later-far",
    ]);
  });

  it("同順位は ID のコード単位の比較で並べる (SQLite の既定と同じ。大文字が小文字より先)", () => {
    const item = (question_id: string) => ({
      question_id,
      status: "today" as const,
      due_date: "2026-12-01",
      lapses: 0,
    });
    expect(
      ["card:b", "card:B", "card:a", "card:_"]
        .map(item)
        .sort(compareTrainingPlanItems)
        .map((i) => i.question_id),
    ).toEqual(["card:B", "card:_", "card:a", "card:b"]);
  });

  it("今日の残り・今日は済・明日が期日の数を数える", () => {
    expect(
      countTrainingPlan(
        [
          { status: "today", due_date: "2026-11-30" },
          { status: "today", due_date: today },
          { status: "done", due_date: "2026-12-02" },
          { status: "later", due_date: "2026-12-02" },
          { status: "later", due_date: "2026-12-02" },
          { status: "later", due_date: "2026-12-03" },
        ],
        today,
      ),
    ).toEqual({ today_remaining: 2, done_today: 1, tomorrow_total: 2 });
    expect(countTrainingPlan([], today)).toEqual({
      today_remaining: 0,
      done_today: 0,
      tomorrow_total: 0,
    });
  });
});
