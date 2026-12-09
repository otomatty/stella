import { toStudyDate } from "../study/activity.js";
import { describe, expect, it } from "vitest";
import {
  allocateDailyReview,
  capTrainingInterval,
  isTrainingCandidate,
  nextTrainingState,
  reviewSlotOf,
  type TrainingState,
} from "./training.js";

const answer = (prev: TrainingState | null, correct: boolean, timestamp: string) => {
  const at = new Date(timestamp);
  return nextTrainingState(prev, correct, at, toStudyDate(at));
};

describe("特訓の判定", () => {
  it("誤答 2 回目に特訓中となり、直近の正答率が戻っても別の学習日で 3 回正解するまで続く", () => {
    const first = answer(null, false, "2026-11-30T12:00:00Z");
    expect(first).toMatchObject({
      state: { lapses: 1, recentOutcomes: "0", streakDays: 0, trainingSince: null },
      becameTraining: false,
      becameMastered: false,
    });
    const second = answer(first.state, false, "2026-11-30T13:00:00Z");
    expect(second).toMatchObject({
      state: {
        lapses: 2,
        recentOutcomes: "00",
        lastLapseAt: new Date("2026-11-30T13:00:00Z"),
        trainingSince: new Date("2026-11-30T13:00:00Z"),
      },
      becameTraining: true,
    });

    const day1 = answer(second.state, true, "2026-11-30T14:00:00Z").state;
    const day2 = answer(day1, true, "2026-11-30T15:00:00Z").state;
    const sameDay = answer(day2, true, "2026-12-01T14:59:59Z");
    expect(sameDay).toMatchObject({
      state: {
        recentOutcomes: "00111",
        streakDays: 2,
        lastCorrectDate: "2026-12-01",
        trainingSince: second.state.trainingSince,
      },
      becameMastered: false,
    });
    const day3 = answer(sameDay.state, true, "2026-12-01T15:00:00Z");
    expect(day3).toMatchObject({
      state: {
        recentOutcomes: "01111",
        streakDays: 3,
        lastCorrectDate: "2026-12-02",
        trainingSince: null,
        masteredAt: new Date("2026-12-01T15:00:00Z"),
      },
      becameMastered: true,
    });
    expect(answer(day3.state, false, "2026-12-02T00:00:00Z")).toMatchObject({
      state: { lapses: 3, streakDays: 0, masteredAt: null },
      becameTraining: true,
    });
  });

  it("誤答で連続正解をリセットし、同じ学習日に正解済みならその日は進めない", () => {
    const correct = answer(null, true, "2026-12-01T00:00:00Z").state;
    const wrong = answer(correct, false, "2026-12-01T01:00:00Z").state;
    expect(wrong).toMatchObject({ streakDays: 0, lastCorrectDate: "2026-12-01" });
    expect(answer(wrong, true, "2026-12-01T02:00:00Z").state.streakDays).toBe(0);
    expect(answer(wrong, true, "2026-12-02T00:00:00Z").state.streakDays).toBe(1);
  });

  it("誤答の累計と、直近の誤答または 60% 未満の正答率で候補を決める", () => {
    expect(isTrainingCandidate({ lapses: 1, recentOutcomes: "0" })).toBe(false);
    expect(isTrainingCandidate({ lapses: 2, recentOutcomes: "11110" })).toBe(true);
    expect(isTrainingCandidate({ lapses: 2, recentOutcomes: "00111" })).toBe(false);
    expect(isTrainingCandidate({ lapses: 3, recentOutcomes: "00011" })).toBe(true);
    expect(isTrainingCandidate({ lapses: 2, recentOutcomes: "" })).toBe(false);
  });

  it("特訓中の出題間隔だけ最大 3 日に丸める", () => {
    expect(capTrainingInterval(6, true)).toBe(3);
    expect(capTrainingInterval(1, true)).toBe(1);
    expect(capTrainingInterval(6, false)).toBe(6);
  });
});

describe("朝・夜の復習枠", () => {
  it.each([
    [
      "2026-12-01T05:59:59.999Z",
      "morning",
      "2026-12-01",
      "2026-11-30T15:00:00Z",
      "2026-12-01T06:00:00Z",
    ],
    [
      "2026-12-01T06:00:00Z",
      "evening",
      "2026-12-01",
      "2026-12-01T06:00:00Z",
      "2026-12-01T15:00:00Z",
    ],
    [
      "2026-12-01T14:59:59.999Z",
      "evening",
      "2026-12-01",
      "2026-12-01T06:00:00Z",
      "2026-12-01T15:00:00Z",
    ],
    [
      "2026-12-01T15:00:00Z",
      "morning",
      "2026-12-02",
      "2026-12-01T15:00:00Z",
      "2026-12-02T06:00:00Z",
    ],
  ])("%s の回と学習日を返す", (at, slot, studyDate, start, end) => {
    expect(reviewSlotOf(new Date(at))).toEqual({
      slot,
      studyDate,
      startsAt: new Date(start),
      endsAt: new Date(end),
    });
  });

  const trainingDue = Array.from({ length: 12 }, (_, i) => `t${i}`);
  const otherDue = Array.from({ length: 15 }, (_, i) => `o${i}`);
  const trainingMax = 4;
  it("期日順の特訓中 4 問を優先して残りを通常の問題で埋める", () => {
    expect(allocateDailyReview({ trainingDue, otherDue, capacity: 10, trainingMax })).toEqual([
      ...trainingDue.slice(0, 4),
      ...otherDue.slice(0, 6),
    ]);
  });
  it("空き枠は残りの特訓中の問題で埋める", () => {
    expect(
      allocateDailyReview({ trainingDue, otherDue: ["o0"], capacity: 10, trainingMax }),
    ).toEqual([...trainingDue.slice(0, 4), "o0", ...trainingDue.slice(4, 9)]);
  });
  it("残り枠が 4 問未満でもその枠内に収める", () => {
    expect(allocateDailyReview({ trainingDue, otherDue, capacity: 3, trainingMax })).toEqual([
      "t0",
      "t1",
      "t2",
    ]);
    expect(allocateDailyReview({ trainingDue, otherDue, capacity: 0, trainingMax })).toEqual([]);
    expect(allocateDailyReview({ trainingDue, otherDue, capacity: -1, trainingMax })).toEqual([]);
  });
});

describe("本・記事の枠", () => {
  const reading = (card: string) => card.startsWith("r");
  const stage = ["s0", "s1", "s2", "s3", "s4", "s5", "s6", "s7"];
  const readings = ["r0", "r1", "r2", "r3", "r4", "r5", "r6"];
  const allocate = (otherDue: string[], extra: object = {}) =>
    allocateDailyReview({
      trainingDue: [] as string[],
      otherDue,
      capacity: 10,
      trainingMax: 4,
      isReading: reading,
      ...extra,
    });

  it("本・記事は先頭から 4 件までで、ステージの問題が足りていれば残りは出さない", () => {
    expect(allocate([...readings.slice(0, 2), ...stage, ...readings.slice(2)])).toEqual([
      "r0",
      "r1",
      ...stage,
    ]);
  });
  it("ステージの問題が足りない回は、外した本・記事で残りの枠を埋める", () => {
    expect(allocate([...readings, "s0", "s1"])).toEqual([
      "r0",
      "r1",
      "r2",
      "r3",
      "s0",
      "s1",
      "r4",
      "r5",
      "r6",
    ]);
  });
  it("特訓中の本・記事も 4 件の数に入れる", () => {
    expect(
      allocateDailyReview({
        trainingDue: ["r0", "r1", "s0"],
        otherDue: ["r2", "r3", "r4", "s1"],
        capacity: 10,
        trainingMax: 4,
        isReading: reading,
        readingMax: 3,
      }),
    ).toEqual(["r0", "r1", "s0", "r2", "s1", "r3", "r4"]);
  });
  it("readingMax が 0 なら本・記事はステージの問題のあとにだけ出る", () => {
    expect(allocate(["r0", "s0"], { readingMax: 0 })).toEqual(["s0", "r0"]);
  });
  it("isReading を渡さなければ従来どおり", () => {
    expect(
      allocateDailyReview({
        trainingDue: [],
        otherDue: readings,
        capacity: 10,
        trainingMax: 4,
      }),
    ).toEqual(readings);
  });
});
