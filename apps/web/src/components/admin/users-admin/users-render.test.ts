import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { describe, expect, it, vi } from "vitest";
import { FIRST_STEP_KEYS } from "@stella/shared/study/first-steps";
import { useFirstSteps } from "@/hooks/useFirstSteps";
import type {
  AdminUserActivityHours,
  AdminUserCardData,
  AdminUserDetailData,
} from "@/lib/admin-users-api";
import { ActivityChart } from "./UserActivityHours";
import { UserCard } from "./UserCard";
import { UserAdminDetail, UserDetailContent } from "./UserAdminDetail";
import { UserStageList } from "./UserDetailSections";
import { UsersAdminDemo } from "./UsersAdminDemo";

vi.mock("@/hooks/useFirstSteps", () => ({ useFirstSteps: vi.fn(() => null) }));

async function render(view: ReactNode) {
  const root = createRootRoute();
  const users = createRoute({
    getParentRoute: () => root,
    path: "/admin/users",
    component: () => view,
  });
  const detail = createRoute({ getParentRoute: () => root, path: "/admin/users/$userId" });
  const manual = createRoute({ getParentRoute: () => root, path: "/task-manual-completion" });
  const router = createRouter({
    routeTree: root.addChildren([users, detail, manual]),
    history: createMemoryHistory({ initialEntries: ["/admin/users"] }),
  });
  await router.load();
  return renderToStaticMarkup(createElement(RouterProvider, { router }));
}

const profile = {
  id: "test-user",
  display_name: "山田 花子",
  email: "learner@example.test",
  created_at: "2026-11-01T23:30:00Z",
  role: "student",
  disabled: true,
} as const;
const stage = { stage_id: "html", title: "HTML の基礎", progress_percent: 35 };
const level = { level: 2, xp_into_level: 10, xp_to_next_level: 140 };
const detail: AdminUserDetailData = {
  profile: {
    ...profile,
    groups: [{ id: "a", name: "A組" }],
    vscode_connected_at: null,
    last_login_at: null,
  },
  level: {
    xp: {
      total: 110,
      completed_lessons: 8,
      passed_quizzes: 1,
      cleared_stages: 0,
      passed_reading_quizzes: 0,
      completed_books: 0,
      from_lessons: 80,
      from_quizzes: 30,
      from_stages: 0,
      from_reading_quizzes: 0,
      from_books: 0,
    },
    level: { ...level, next_level_at: 250 },
    streak: { current: 1, longest: 3, today: "2026-11-28" },
    generated_at: "2026-11-28T00:00:00Z",
  },
  current_stage: stage.stage_id,
  current_stage_tasks: [
    {
      task_id: "html-1",
      title: "ページを作る",
      unit_title: "入門",
      state: "passed",
      local_failure_streak: 0,
    },
  ],
  stages: [
    { ...stage, status: "in_progress", enrolled_at: "2026-11-03T00:00:00Z", completed_at: null },
  ],
  status: { kind: "stumble" },
  streak: { current: 1, longest: 3 },
  active_days_28: 10,
  active_days_84: 14,
  concerns: [
    {
      signal: "local-failures",
      title: "確認が続けて失敗しています",
      body: "課題を確認してください",
      created_at: "2026-11-27T00:00:00Z",
    },
  ],
  mentor_memo: null,
};

describe("ユーザーの一覧カード", () => {
  it("カード全体が詳細へのリンクで、学習・状態・本人を表示する", async () => {
    const user: AdminUserCardData = {
      ...profile,
      initials: null,
      user_id: profile.id,
      level: { ...level, xp_total: 110 },
      current_stage: stage,
      days: [
        // 土曜の今日を含む28日間の初日（日曜）は、図の左端の月曜より1日前。
        { date: "2026-11-01", watched_sec: 60, completed_lessons: 0 },
        { date: "2026-11-27", watched_sec: 310, completed_lessons: 1 },
      ],
      last_study_date: "2026-11-27",
      streak_current: 1,
      pending_reviews: 0,
      stumble_signals: [],
      status: { kind: "stumble" },
    };
    const html = await render(
      createElement(UserCard, { user, today: "2026-11-28", currentUserId: user.id }),
    );
    expect(html).toContain('href="/admin/users/test-user"');
    expect(html).toContain('aria-valuenow="35"');
    expect(html).toContain('aria-label="3週前の月曜から今週までの学習。学習した日 1 日"');
    for (const value of [
      "山田 花子",
      "learner@example.test",
      "(あなた)",
      "Lv 2",
      "HTML の基礎",
      "35%",
      "つまずき",
      "無効",
      "4週で 2日 · 最終 1日前",
    ]) {
      expect(html).toContain(value);
    }
    expect(html).not.toContain("<button");
    expect(html).not.toContain("いつ学んでいるか");
  });

  it("デモのカードはメールを表示し、詳細へのリンクを持たない", async () => {
    const html = await render(createElement(UsersAdminDemo, { currentUserId: null }));
    expect(html).toContain("tanaka@example.com");
    expect(html).not.toContain('href="/admin/users/');
  });
});

describe("ユーザーの詳細", () => {
  it("時間帯の数値表の直前に、表に無い時間帯は 0 と示す", () => {
    const data: AdminUserActivityHours = {
      weeks: 12,
      from: "2026-09-06",
      to: "2026-11-28",
      cells: [{ weekday: 0, hour: 0, watched_sec: 0, completed_lessons: 0, events: 1, score: 1 }],
      weekday_totals: [1, ...Array<number>(6).fill(0)],
      hour_totals: [1, ...Array<number>(23).fill(0)],
      active_days: 1,
      midnight_days: 1,
      hours_recorded_since: null,
    };
    const html = renderToStaticMarkup(createElement(ActivityChart, { data }));
    expect(html).toMatch(/数値で見る<\/summary><p[^>]*>表に無い曜日・時間帯は 0 です。<\/p><table/);
  });

  it("主要区画と対象者に対するアカウント操作を描画する", async () => {
    const html = await render(
      createElement(UserDetailContent, {
        data: detail,
        currentUserId: "different-user",
        onAccountChanged: vi.fn(),
      }),
    );
    for (const text of [
      "山田 花子",
      "気になること",
      "連続学習",
      "4週で学んだ日",
      "修了したステージ",
      "いつ学んでいるか",
      "いまのステージ",
      "合格",
      "レベルと XP の内訳",
      "確認・相談の記録",
      "週次の育成メモ",
      "アカウント",
      "ロールを変える",
      "完了状態の変更",
      "削除する…",
    ]) {
      expect(html).toContain(text);
    }
    expect(html).toContain('title="週次の育成メモがまだありません"');
    expect(html).toContain("stageId=html");
    expect(html).toContain("受講中 1 · 修了 0");
    expect(html).not.toContain("予定との差");
  });

  it.each([true, false])(
    "受講開始済みの場合だけはじめの一歩を描画する (開始済み=%s)",
    async (started) => {
      vi.mocked(useFirstSteps).mockReturnValueOnce({
        stage_id: "first-stage",
        stage_started: started,
        items: FIRST_STEP_KEYS.map((key) => ({ key, done: false, at: null })),
      });
      const html = await render(
        createElement(UserDetailContent, {
          data: { ...detail, profile: { ...detail.profile, disabled: false } },
          currentUserId: "different-user",
          onAccountChanged: vi.fn(),
        }),
      );
      expect(useFirstSteps).toHaveBeenLastCalledWith(profile.id, true);
      expect(html.includes("最初の教材を読む")).toBe(started);
      expect(html).toContain("課題ごとの確認・相談の記録");
    },
  );

  it("自分自身のアカウント操作を出さない", async () => {
    const html = await render(
      createElement(UserDetailContent, {
        data: detail,
        currentUserId: profile.id,
        onAccountChanged: vi.fn(),
      }),
    );
    expect(html).toContain("(あなた)");
    expect(html).not.toContain("ロールを変える");
    expect(html).not.toContain("完了状態の変更");
    expect(html).not.toContain("削除する…");
  });

  it("デモの詳細は案内と一覧へのリンクを表示する", async () => {
    const html = await render(
      createElement(UserAdminDetail, {
        userId: profile.id,
        currentUserId: null,
        backendEnabled: false,
      }),
    );
    expect(html).toContain("デモでは詳細を表示しません");
    expect(html).toContain('href="/admin/users"');
    expect(html).not.toContain("いつ学んでいるか");
  });
});

describe("ユーザー詳細のステージ一覧", () => {
  const current = {
    ...stage,
    title: "現在の受講ステージ",
    status: "in_progress",
    enrolled_at: "2026-11-01T00:00:00Z",
    completed_at: null,
  } as const;
  const recent = {
    ...current,
    stage_id: "recent",
    title: "最近登録したステージ",
    enrolled_at: "2026-11-20T00:00:00Z",
  };
  const completed: AdminUserDetailData["stages"] = Array.from({ length: 5 }, (_, index) => ({
    ...stage,
    stage_id: `completed-${index + 1}`,
    title: `修了ステージ ${index + 1}`,
    status: "completed",
    enrolled_at: "2026-11-02T00:00:00Z",
    completed_at: `2026-11-1${index}T00:00:00Z`,
  }));

  it("並べ替えた先頭6件と全件の内訳を描画し、一覧を開くボタンを出す", () => {
    const html = renderToStaticMarkup(
      createElement(UserStageList, {
        stages: [...completed, recent, current],
        currentStageId: current.stage_id,
      }),
    );
    expect(html).toContain("受講中 2 · 修了 5");
    expect(html.match(/<li\b/g)).toHaveLength(6);
    expect(html.indexOf(current.title)).toBeLessThan(html.indexOf(recent.title));
    expect(html).toContain("修了ステージ 2");
    expect(html).not.toContain("修了ステージ 1");
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("すべて表示 (7件)");
    const listId = html.match(/<ul id="([^"]+)"/)?.[1];
    expect(listId).toBeDefined();
    expect(html).toContain(`aria-controls="${listId}"`);
  });

  it("ちょうど6件なら全件を表示し、開くボタンは出さない", () => {
    const html = renderToStaticMarkup(
      createElement(UserStageList, {
        stages: [...completed, current],
        currentStageId: current.stage_id,
      }),
    );
    expect(html.match(/<li\b/g)).toHaveLength(6);
    expect(html).toContain("受講中 1 · 修了 5");
    expect(html).not.toContain("すべて表示");
  });
});
