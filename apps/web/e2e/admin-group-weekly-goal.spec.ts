import type { AdminGroupWeeklyGoal } from "@stella/shared/groups/types";
import type { Page, Route } from "playwright/test";
import { signInAs } from "./support/auth";
import { expect, test } from "./support/test";

const groupId = "e2e-weekly-goal-group";
const memberId = "e2e-member-1";
const groupPath = `/api/admin/groups/${groupId}`;

function goal(target: number | null, count: number): AdminGroupWeeklyGoal {
  return {
    weekStart: "2026-11-16",
    target,
    count,
    achieved: target !== null && count >= target,
    setThisWeek: target !== null,
    history: [],
  };
}

function defer() {
  let release!: () => void;
  const promise = new Promise<void>((resolve) => {
    release = resolve;
  });
  return { promise, release };
}

const detail = {
  group: {
    id: groupId,
    name: "E2E 週次目標グループ",
    kind: "admin",
    clientName: null,
    memberCount: 1,
    stageCount: 0,
    shareProgress: true,
    shareActivity: true,
    updatedAt: "2026-11-19T00:00:00.000Z",
  },
  members: [
    {
      id: memberId,
      displayName: "E2E メンバー",
      avatarUrl: null,
      email: "e2e-member@example.local",
      peerName: null,
      hidden: false,
      externalId: null,
      joinedAt: "2026-11-01T00:00:00.000Z",
    },
  ],
  stages: [],
};

interface Handlers {
  /** weekly-goal の GET を、呼ばれた順 (0 始まり) で処理する。 */
  getGoal: (call: number, route: Route) => Promise<void> | void;
  putGoal?: (route: Route) => Promise<void> | void;
}

/** support/test.ts より後に登録するので、こちらが先に効く。 */
async function mockGroup(page: Page, handlers: Handlers) {
  const counts = { get: 0, put: 0 };
  await page.route(
    (url) => url.pathname.startsWith(groupPath) && url.origin === "http://127.0.0.1:8787",
    async (route) => {
      const request = route.request();
      const path = new URL(request.url()).pathname.slice(groupPath.length);
      const method = request.method();
      if (method === "OPTIONS") return route.fallback();
      if (path === "" && method === "GET") return route.fulfill({ json: detail });
      if (path === "/weekly-goal" && method === "GET") {
        const call = counts.get;
        counts.get += 1;
        return handlers.getGoal(call, route);
      }
      if (path === "/weekly-goal" && method === "PUT") {
        counts.put += 1;
        if (!handlers.putGoal) return route.fulfill({ status: 500, json: { error: "unexpected" } });
        return handlers.putGoal(route);
      }
      if (path === `/members/${memberId}` && method === "PATCH") {
        return route.fulfill({ json: { ok: true } });
      }
      return route.fulfill({ status: 404, json: { error: `unmocked ${method} ${path}` } });
    },
  );
  return counts;
}

async function hideMember(page: Page) {
  await page.getByRole("tab", { name: /^メンバー/ }).click();
  await page.getByRole("button", { name: "E2E メンバーを仲間から隠す" }).click();
  await expect(page.getByText("仲間に非表示")).toBeVisible();
}

test("仲間から隠すと件数を取り直し、入力中の目標は残す", async ({ page }) => {
  await signInAs(page, "seed-admin");
  const counts = await mockGroup(page, {
    getGoal: (call, route) => route.fulfill({ json: call === 0 ? goal(5, 3) : goal(5, 1) }),
  });
  await page.goto(`/admin/groups/${groupId}`);

  await expect(page.getByText("3 / 5 件")).toBeVisible();
  const input = page.getByLabel("今週の目標 (件)");
  await input.fill("7");

  await hideMember(page);
  await page.getByRole("tab", { name: "概要" }).click();

  await expect(page.getByText("1 / 5 件")).toBeVisible();
  await expect(input).toHaveValue("7");
  expect(counts.get).toBe(2);
});

test("保存中に切り替えた取り直しは保存の後に行う", async ({ page }) => {
  await signInAs(page, "seed-admin");
  const putGate = defer();
  const counts = await mockGroup(page, {
    getGoal: (call, route) => route.fulfill({ json: call === 0 ? goal(5, 3) : goal(7, 1) }),
    putGoal: async (route) => {
      await putGate.promise;
      await route.fulfill({ json: goal(7, 3) });
    },
  });
  await page.goto(`/admin/groups/${groupId}`);

  await expect(page.getByText("3 / 5 件")).toBeVisible();
  await page.getByLabel("今週の目標 (件)").fill("7");
  await page.getByRole("button", { name: "保存", exact: true }).click();
  await expect.poll(() => counts.put).toBe(1);

  await hideMember(page);
  // 保存の応答を返すまで、週次目標の GET は増えない。
  expect(counts.get).toBe(1);

  putGate.release();
  await expect.poll(() => counts.get).toBe(2);
  await page.getByRole("tab", { name: "概要" }).click();
  await expect(page.getByText("1 / 7 件")).toBeVisible();
  await expect(page.getByLabel("今週の目標 (件)")).toHaveValue("7");
  expect(counts.get).toBe(2);
});

test("最初の読み込み中に取り直しが失敗しても読み込み中のままにならない", async ({ page }) => {
  await signInAs(page, "seed-admin");
  const firstGate = defer();
  const counts = await mockGroup(page, {
    getGoal: async (call, route) => {
      if (call === 0) {
        await firstGate.promise;
        return route.fulfill({ json: goal(5, 3) });
      }
      return route.fulfill({ status: 500, json: { error: "boom" } });
    },
  });
  await page.goto(`/admin/groups/${groupId}`);
  await expect.poll(() => counts.get).toBe(1);

  await hideMember(page);
  await expect.poll(() => counts.get).toBe(2);

  firstGate.release();
  await page.getByRole("tab", { name: "概要" }).click();
  await expect(page.getByText("3 / 5 件")).toBeVisible();
  await expect(page.getByLabel("今週の目標 (件)")).toHaveValue("5");
  await expect(page.getByText("週次目標を読み込んでいます")).toBeHidden();
});
