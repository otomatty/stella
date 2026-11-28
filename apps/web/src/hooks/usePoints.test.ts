import { dailyMissionProgress, nextStreakMilestone } from "@stella/shared/points";
import { msUntilNextStudyDay } from "@stella/shared/study/activity";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getMyPoints } from "@/lib/points-api";
import { emitStageCleared } from "@/lib/stage-clear-events";
import { usePoints } from "./usePoints";

vi.mock("react", () => ({
  useEffect: vi.fn(),
  useRef: (initial: unknown) => ({ current: initial }),
  useState: vi.fn(),
}));
vi.mock("sonner", () => ({ toast: { success: vi.fn() } }));
vi.mock("@/lib/backend", () => ({ isBackendConfigured: () => true }));
vi.mock("@/lib/points-api", () => ({ getMyPoints: vi.fn() }));

type Points = Awaited<ReturnType<typeof getMyPoints>>;
const points: Points = {
  ...dailyMissionProgress(),
  balance: 0,
  earned_total: 0,
  today: "2026-11-28",
  streak: { current: 0, next_milestone: nextStreakMilestone(0) },
  awarded: [],
  recent: [],
};
const cleared = [{ stageId: "stage", title: "ステージ" }];
const setResult = vi.fn();
let cleanup: (() => void) | undefined;

beforeEach(() => {
  vi.resetAllMocks();
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-11-28T14:59:59Z"));
  vi.stubGlobal("window", Object.assign(new EventTarget(), { setTimeout, clearTimeout }));
  vi.mocked(useState).mockReturnValue([null, setResult]);
  vi.mocked(useEffect).mockImplementation((effect) => {
    cleanup = effect() || undefined;
  });
  vi.mocked(getMyPoints).mockResolvedValue(points);
});

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it("修了通知で取得し直し、修了が空の場合と購読解除後は取得しない", async () => {
  usePoints("learner", true);
  await vi.advanceTimersByTimeAsync(0);
  expect(getMyPoints).toHaveBeenCalledTimes(1);

  emitStageCleared([]);
  expect(getMyPoints).toHaveBeenCalledTimes(1);
  emitStageCleared(cleared);
  expect(getMyPoints).toHaveBeenCalledTimes(2);

  cleanup?.();
  cleanup = undefined;
  emitStageCleared(cleared);
  expect(getMyPoints).toHaveBeenCalledTimes(2);
});

it("修了前の取得を使い回さず、遅れて届いた応答からも付与を一度だけ通知する", async () => {
  let resolveEarlier: (value: Points) => void = () => undefined;
  const earlier = new Promise<Points>((resolve) => {
    resolveEarlier = resolve;
  });
  const refreshed = { ...points, balance: 110 };
  vi.mocked(getMyPoints).mockReturnValueOnce(earlier).mockResolvedValueOnce(refreshed);
  usePoints("learner", true);
  window.dispatchEvent(new Event("focus"));
  expect(getMyPoints).toHaveBeenCalledTimes(1);

  emitStageCleared(cleared);
  expect(getMyPoints).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(0);
  expect(setResult).toHaveBeenCalledExactlyOnceWith({ userId: "learner", points: refreshed });

  resolveEarlier({
    ...points,
    balance: 10,
    awarded: [
      {
        kind: "mission",
        ref_key: "day:lesson",
        delta: 10,
        study_date: points.today,
        stage_id: null,
      },
    ],
  });
  await vi.advanceTimersByTimeAsync(0);
  expect(setResult).toHaveBeenCalledTimes(1);
  expect(toast.success).toHaveBeenCalledExactlyOnceWith(
    "+10 pt 獲得しました (レッスンを 1 つ完了する)",
  );
});

it("学習日の境界で取得中でも取り直し、次の境界を予約する", async () => {
  vi.mocked(getMyPoints).mockReturnValueOnce(new Promise<Points>(() => undefined));
  usePoints("learner", true);

  const delay = msUntilNextStudyDay(Date.now());
  await vi.advanceTimersByTimeAsync(delay - 1);
  expect(getMyPoints).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1);
  expect(getMyPoints).toHaveBeenCalledTimes(2);

  await vi.advanceTimersByTimeAsync(msUntilNextStudyDay(Date.now()));
  expect(getMyPoints).toHaveBeenCalledTimes(3);

  cleanup?.();
  cleanup = undefined;
  await vi.advanceTimersByTimeAsync(msUntilNextStudyDay(Date.now()));
  expect(getMyPoints).toHaveBeenCalledTimes(3);
});
