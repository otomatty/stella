import { dailyMissionProgress, type PointsMineResponse } from "@stella/shared/points";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { HomeHud } from "./HomeHud";

const points: PointsMineResponse["points"] = {
  ...dailyMissionProgress({ lesson: 1, review: 2, task: 0 }),
  balance: 120,
  earned_total: 120,
  today: "2026-11-28",
  streak: { current: 1, next_milestone: { days: 3, points: 10 } },
  awarded: [],
  recent: [],
};

function renderHud(data: typeof points | null) {
  return renderToStaticMarkup(
    createElement(HomeHud, {
      points: data,
      hasStageOffers: false,
      profile: null,
      focusBonus: null,
      cleared: null,
      loading: false,
    }),
  );
}

it("残高、ミッションごとの進み具合と、今日の目標を表示する", () => {
  const markup = renderHud(points);
  expect(markup).toContain("120 pt");
  expect(markup).toContain("今日のミッション");
  expect(markup).toContain("レッスンを 1 つ完了する 1 / 1 達成");
  expect(markup).toContain("復習を 5 問解く 2 / 5 未達成");
  expect(markup).toContain("課題か問題を 1 つ提出する 0 / 1 未達成");
  expect(markup).toContain("あと 1 つで +20 pt");
});

it("ポイントが取得できない間はミッションを表示しない", () => {
  const markup = renderHud(null);
  expect(markup).toContain("ポイント");
  expect(markup).toContain("—");
  expect(markup).not.toContain("今日のミッション");
});
