import type { AdminGroupWeeklyGoal } from "@stella/shared/groups/types";
import type { Page } from "playwright/test";
import { signInAs } from "./support/auth";
import { expect, test } from "./support/test";

const groupId = "e2e-members-remove-group";
const groupPath = `/api/admin/groups/${groupId}`;

const weeklyGoal: AdminGroupWeeklyGoal = {
  weekStart: "2026-11-16",
  target: null,
  count: 0,
  achieved: false,
  setThisWeek: false,
  history: [],
};

function member(id: string, displayName: string, role: "student" | "admin") {
  return {
    id,
    displayName,
    avatarUrl: null,
    email: `${id}@example.local`,
    peerName: null,
    hidden: false,
    role,
    externalId: null,
    joinedAt: "2026-11-01T00:00:00.000Z",
  };
}

const allMembers = [
  member("e2e-student-1", "E2E 受講者A", "student"),
  member("e2e-student-2", "E2E 受講者B", "student"),
  member("e2e-admin-1", "E2E 管理者C", "admin"),
];

/** PATCH /members の本文を記録し、成功後の GET は外した人を除いて返す。 */
async function mockGroup(page: Page, patchStatus = 200) {
  const patches: { remove?: string[] }[] = [];
  let members = allMembers;
  await page.route(
    (url) => url.pathname.startsWith(groupPath) && url.origin === "http://127.0.0.1:8787",
    async (route) => {
      const request = route.request();
      const path = new URL(request.url()).pathname.slice(groupPath.length);
      const method = request.method();
      if (method === "OPTIONS") return route.fallback();
      if (path === "" && method === "GET") {
        return route.fulfill({
          json: {
            group: {
              id: groupId,
              name: "E2E メンバー削除グループ",
              kind: "admin",
              clientName: null,
              memberCount: members.length,
              stageCount: 0,
              shareProgress: true,
              shareActivity: true,
              updatedAt: "2026-11-19T00:00:00.000Z",
            },
            selfMember: false,
            members,
            stages: [],
          },
        });
      }
      if (path === "/weekly-goal" && method === "GET") return route.fulfill({ json: weeklyGoal });
      if (path === "/members" && method === "PATCH") {
        const body = request.postDataJSON() as { remove?: string[] };
        patches.push(body);
        if (patchStatus !== 200) {
          return route.fulfill({ status: patchStatus, json: { error: "外せませんでした" } });
        }
        members = members.filter((m) => !body.remove?.includes(m.id));
        return route.fulfill({ json: { ok: true } });
      }
      return route.fulfill({ status: 404, json: { error: `unmocked ${method} ${path}` } });
    },
  );
  return patches;
}

async function openMembers(page: Page) {
  await page.goto(`/admin/groups/${groupId}`);
  await page.getByRole("tab", { name: /^メンバー/ }).click();
  await expect(page.getByRole("table", { name: "グループのメンバー" })).toBeVisible();
}

test("行の「外す」は確認ダイアログを経て 1 人を外す", async ({ page }) => {
  await signInAs(page, "seed-admin");
  const patches = await mockGroup(page);
  await openMembers(page);

  const dialog = page.getByRole("dialog");
  const title = "E2E 受講者Aさんをグループから外しますか？";

  await page.getByRole("button", { name: "E2E 受講者Aをグループから外す" }).click();
  await expect(dialog.getByText(title)).toBeVisible();
  await dialog.getByRole("button", { name: "キャンセル" }).click();
  await expect(dialog).toBeHidden();
  expect(patches).toHaveLength(0);

  await page.getByRole("button", { name: "E2E 受講者Aをグループから外す" }).click();
  await expect(dialog.getByText(title)).toBeVisible();
  await dialog.getByRole("button", { name: "外す", exact: true }).click();

  await expect(dialog).toBeHidden();
  expect(patches).toEqual([{ remove: ["e2e-student-1"] }]);
  await expect(page.getByRole("cell", { name: "E2E 受講者A" })).toHaveCount(0);
  await expect(page.getByText("E2E 受講者B", { exact: true })).toBeVisible();
});

test("すべて選んで外す。管理者は対象外", async ({ page }) => {
  await signInAs(page, "seed-admin");
  const patches = await mockGroup(page);
  await openMembers(page);

  await expect(page.getByRole("button", { name: "E2E 管理者Cをグループから外す" })).toHaveCount(0);

  await page.getByLabel("外せるメンバーをすべて選ぶ").check();
  await expect(page.getByText("2人を選択中")).toBeVisible();

  await page.getByRole("button", { name: "2人を外す" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByText("2人をグループから外しますか？")).toBeVisible();
  await dialog.getByRole("button", { name: "外す", exact: true }).click();

  await expect(dialog).toBeHidden();
  expect(patches).toHaveLength(1);
  expect([...(patches[0]?.remove ?? [])].sort()).toEqual(["e2e-student-1", "e2e-student-2"]);
  await expect(page.getByText("E2E 受講者B", { exact: true })).toHaveCount(0);
  await expect(page.getByText("E2E 管理者C", { exact: true })).toBeVisible();
});

test("外せなかったときはダイアログを閉じてエラーを出す", async ({ page }) => {
  await signInAs(page, "seed-admin");
  const patches = await mockGroup(page, 400);
  await openMembers(page);

  await page.getByRole("button", { name: "E2E 受講者Aをグループから外す" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "外す", exact: true }).click();

  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByRole("alert").filter({ hasText: "外せませんでした" })).toBeVisible();
  expect(patches).toHaveLength(1);
  await expect(page.getByText("E2E 受講者A", { exact: true })).toBeVisible();
});
