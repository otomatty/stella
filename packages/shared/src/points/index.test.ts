import { describe, expect, it } from "vitest";

import { addStudyDays } from "../study/activity.js";
import {
  DAILY_MISSIONS,
  dailyMissionProgress,
  evaluatePointAwards,
  type MissionCounts,
  nextStreakMilestone,
  pendingPointAwards,
} from "./index.js";

const today = "2026-11-28";
const allDone = { lesson: 1, review: 5, task: 1 };
const evaluate = (input: Partial<Parameters<typeof evaluatePointAwards>[0]> = {}) =>
  evaluatePointAwards({
    today,
    startedOn: today,
    facts: new Map<string, MissionCounts>(),
    activeDays: new Set<string>(),
    stageClears: [],
    ...input,
  });

function activity(days: number, end = today) {
  return new Set(Array.from({ length: days }, (_, i) => addStudyDays(end, -i)));
}

describe("毎日のミッション", () => {
  it.each(DAILY_MISSIONS)("ミッション $id は $target 件から達成", ({ id, target, points }) => {
    for (const current of [target - 1, target, target + 1]) {
      const counts = { lesson: 0, review: 0, task: 0, [id]: current };
      const done = current >= target;
      expect(dailyMissionProgress(counts).missions.find((row) => row.id === id)).toMatchObject({
        current,
        done,
      });
      expect(evaluate({ facts: new Map([[today, counts]]) })).toEqual(
        done
          ? [
              {
                kind: "mission",
                ref_key: `${today}:${id}`,
                delta: points,
                study_date: today,
                stage_id: null,
              },
            ]
          : [],
      );
    }
  });

  it.each([0, 1, 2, 3])("達成 %i 件のときの今日の目標", (achieved) => {
    const counts = {
      lesson: achieved >= 1 ? 1 : 0,
      review: achieved >= 2 ? 5 : 0,
      task: achieved >= 3 ? 1 : 0,
    };
    expect(dailyMissionProgress(counts).daily_goal).toEqual({
      achieved,
      required: 2,
      points: 20,
      done: achieved >= 2,
    });
    const bonuses = evaluate({ facts: new Map([[today, counts]]) }).filter(
      (row) => row.kind === "daily_bonus",
    );
    expect(bonuses).toEqual(
      achieved >= 2
        ? [{ kind: "daily_bonus", ref_key: today, delta: 20, study_date: today, stage_id: null }]
        : [],
    );
  });
});

describe("連続学習の節目", () => {
  it.each([
    [3, 10],
    [7, 30],
    [14, 50],
    [30, 100],
    [60, 100],
  ])("%i 日目に %i ポイント", (days, points) => {
    expect(evaluate({ activeDays: activity(days - 1) })).toEqual([]);
    expect(evaluate({ activeDays: activity(days) })).toEqual([
      { kind: "streak", ref_key: today, delta: points, study_date: today, stage_id: null },
    ]);
    expect(evaluate({ activeDays: activity(days + 1) })).toEqual([]);
    expect(nextStreakMilestone(days - 1)).toEqual({ days, points, days_remaining: 1 });
    expect(nextStreakMilestone(days).days).toBeGreaterThan(days);
  });

  it("学習をしていない日には節目を付けず、さかのぼりでは実際の節目の日に付ける", () => {
    const yesterday = addStudyDays(today, -1);
    const activeDays = activity(3, yesterday);
    expect(evaluate({ activeDays })).toEqual([]);
    expect(evaluate({ startedOn: yesterday, activeDays })).toEqual([
      { kind: "streak", ref_key: yesterday, delta: 10, study_date: yesterday, stage_id: null },
    ]);
  });

  it("365 日の履歴に続く節目を判定し、範囲の切れ目からの見かけの節目は付けない", () => {
    const input = { startedOn: addStudyDays(today, -6), activeDays: activity(365) };
    expect(evaluate({ ...input, precedingStreak: 24 })).toEqual([]);
    expect(evaluate({ ...input, precedingStreak: 25 })).toEqual([
      { kind: "streak", ref_key: today, delta: 100, study_date: today, stage_id: null },
    ]);
  });
});

describe("付与の対象期間と台帳との差分", () => {
  const dates = [-7, -6, -1, 0, 1].map((days) => addStudyDays(today, days));
  const input = {
    facts: new Map(dates.map((date) => [date, allDone])),
    stageClears: dates.map((date) => ({ stage_id: `stage-${date}`, study_date: date })),
  };

  it("started_on より前と翌日以降は付与しない", () => {
    const yesterday = addStudyDays(today, -1);
    const awards = evaluate({ ...input, startedOn: yesterday });
    expect(awards).toHaveLength(10);
    expect(new Set(awards.map(({ study_date }) => study_date))).toEqual(
      new Set([yesterday, today]),
    );
  });

  it("ミッションと今日の目標は今日を含む 7 日間だけ付与する", () => {
    const awards = evaluate({
      facts: input.facts,
      startedOn: addStudyDays(today, -20),
    });
    expect(awards).toHaveLength(12);
    expect(new Set(awards.map(({ study_date }) => study_date))).toEqual(
      new Set([addStudyDays(today, -6), addStudyDays(today, -1), today]),
    );
  });

  it("ステージ修了は 8 日前でも口座開始日以降なら付与する", () => {
    const startedOn = addStudyDays(today, -8);
    const awards = evaluate({
      startedOn,
      stageClears: [
        { stage_id: "before", study_date: addStudyDays(startedOn, -1) },
        { stage_id: "eligible", study_date: startedOn },
      ],
    });
    expect(awards).toEqual([
      {
        kind: "stage_clear",
        ref_key: "eligible",
        delta: 100,
        study_date: startedOn,
        stage_id: "eligible",
      },
    ]);
  });

  it("種別と参照の組で差分を取り、ステージの再修了を除く", () => {
    const awards = evaluate(input);
    const pending = pendingPointAwards(awards, [
      { kind: "mission", ref_key: `${today}:lesson` },
      { kind: "adjust", ref_key: today },
      { kind: "stage_clear", ref_key: `stage-${today}` },
    ]);
    expect(pending.map(({ kind, ref_key }) => [kind, ref_key])).toEqual([
      ["mission", `${today}:review`],
      ["mission", `${today}:task`],
      ["daily_bonus", today],
    ]);
  });
});
