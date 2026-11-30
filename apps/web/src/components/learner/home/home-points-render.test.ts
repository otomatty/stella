import { dailyMissionProgress, type PointsMineResponse } from "@stella/shared/points";
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { HomeHud } from "./HomeHud";
import { HomePointsDialog } from "./HomePoints";

// 静的レンダリングでダイアログの本文を確認できるようにする。
vi.mock("@/components/ui/dialog", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/components/ui/dialog")>()),
  DialogContent: Fragment,
  DialogDescription: "p",
  DialogHeader: Fragment,
  DialogTitle: Fragment,
}));

const points: PointsMineResponse["points"] = {
  ...dailyMissionProgress({ lesson: 1, review: 2, task: 0 }),
  balance: 120,
  earned_total: 120,
  today: "2026-11-28",
  streak: { current: 1, next_milestone: { days: 3, points: 10, days_remaining: 2 } },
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

function renderDialog(data: typeof points) {
  return renderToStaticMarkup(
    createElement(HomePointsDialog, {
      points: data,
      hasStageOffers: false,
      onCloseAutoFocus: vi.fn(),
      onExchange: vi.fn(),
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

it("ダイアログに残高とミッションのタイルを表示し、履歴は表示しない", () => {
  const markup = renderDialog({
    ...points,
    recent: [
      {
        kind: "stage_clear",
        ref_key: "stage-id",
        delta: 100,
        study_date: points.today,
        stage_id: "stage-id",
        stage_title: "履歴にだけあるステージ",
        created_at: "2026-11-28T00:00:00Z",
      },
    ],
  });
  expect(markup).toContain('<p class="sr-only">残高 120 pt</p>');
  expect(markup).toContain("grid-cols-3");
  expect(markup).toContain('<span class="sr-only">レッスンを 1 つ完了する 1 / 1 達成</span>');
  expect(markup).toContain('<span class="sr-only">復習を 5 問解く 2 / 5 未達成</span>');
  expect(markup).toContain('<span class="sr-only">課題か問題を 1 つ提出する 0 / 1 未達成</span>');
  expect(markup).toContain('title="復習を 5 問解く 2 / 5 未達成"');
  expect(markup).toContain('aria-label="進捗 40%"');
  expect(markup).toContain("ステージ修了");
  expect(markup).toContain(">+100 pt</span>");
  expect(markup).not.toContain("最近の履歴");
  expect(markup).not.toContain("履歴にだけあるステージ");
});

it("ボーナスは達成した個数を塗り、必要数で止める", () => {
  const partial = renderDialog(points);
  expect(partial).toContain('<p class="sr-only">あと 1 つで +20 pt</p>');
  expect(partial).toContain('border-brand sf-gradient-bg text-white"><svg');
  expect(partial).toContain('border-dashed border-border text-ink-3"><svg');

  const complete = renderDialog({
    ...points,
    ...dailyMissionProgress({ lesson: 1, review: 5, task: 1 }),
  });
  expect(complete).toContain('<p class="sr-only">今日の目標を達成しました</p>');
  const filledSlots = complete.match(/border-success bg-success text-white"><svg/g);
  expect(filledSlots).toHaveLength(2);
  expect(complete).toContain(">+20 pt</span>");
});

it("短い連続学習の区間は前の節目から 1 日 1 マスで描く", () => {
  const markup = renderDialog({
    ...points,
    streak: { current: 8, next_milestone: { days: 14, points: 50, days_remaining: 6 } },
  });
  expect(markup).toContain('tabular-nums">8</span>');
  expect(markup).toContain("<span>7 日</span><span>14 日</span>");
  expect(markup.match(/class="h-2 flex-1 rounded-sm bg-warning"/g)).toHaveLength(1);
  expect(markup.match(/class="h-2 flex-1 rounded-sm bg-muted"/g)).toHaveLength(6);
  expect(markup).toContain(">あと 6 日</span>");
  expect(markup).toContain(">+50 pt</span>");
});

it("長い連続学習の区間は横棒で描き、節目の日数・残り日数・報酬にサーバーの値を使う", () => {
  const markup = renderDialog({
    ...points,
    streak: { current: 365, next_milestone: { days: 390, points: 125, days_remaining: 5 } },
  });
  expect(markup).toContain('tabular-nums">365</span>');
  expect(markup).toContain("<span>360 日</span><span>390 日</span>");
  expect(markup).toContain('role="progressbar"');
  expect(markup).toMatch(/aria-valuenow="83\.3\d+"/);
  expect(markup).toContain(">あと 5 日</span>");
  expect(markup).toContain(">+125 pt</span>");
  expect(markup).toContain(
    '<p class="sr-only">365 日連続。次の節目は 390 日、あと 5 日で +125 pt。</p>',
  );
});

it("残り日数が区間外でもマスと横棒の進捗は区間内に収まる", () => {
  const cells = renderDialog({
    ...points,
    streak: { current: 8, next_milestone: { days: 14, points: 50, days_remaining: 8 } },
  });
  expect(cells.match(/class="h-2 flex-1 rounded-sm bg-muted"/g)).toHaveLength(7);

  const bar = renderDialog({
    ...points,
    streak: { current: 365, next_milestone: { days: 390, points: 100, days_remaining: -1 } },
  });
  expect(bar).toContain('role="progressbar"');
  expect(bar).toContain('aria-valuenow="100"');
});
