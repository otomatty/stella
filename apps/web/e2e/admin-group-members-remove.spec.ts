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
async function mockGroup(
  page: Page,
  patchStatus = 200,
  initialMembers = allMembers,
  afterRemove?: (remaining: typeof allMembers) => typeof allMembers,
) {
  const patches: { remove?: string[] }[] = [];
  let members = initialMembers;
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
        if (afterRemove) members = afterRemove(members);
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

test("上限を超える一部選択のあとすべて選んでも、見出しは中間表示のまま", async ({ page }) => {
  const manyStudents = Array.from({ length: 120 }, (_, index) =>
    member(`e2e-student-${index + 1}`, `E2E 受講者${index + 1}`, "student"),
  );
  await signInAs(page, "seed-admin");
  await mockGroup(page, 200, manyStudents);
  await openMembers(page);

  await page.getByLabel("E2E 受講者1を外す対象に選ぶ", { exact: true }).check();
  const selectAll = page.getByLabel("外せるメンバーをすべて選ぶ");
  await selectAll.click();
  await expect(page.getByText("100人を選択中")).toBeVisible();
  expect(await selectAll.evaluate((el) => (el as HTMLInputElement).indeterminate)).toBe(true);
});

test("一覧の取り直しで管理者になった人は選択から外れる", async ({ page }) => {
  await signInAs(page, "seed-admin");
  await mockGroup(page, 200, allMembers, (remaining) =>
    remaining.map((m) => (m.id === "e2e-student-2" ? { ...m, role: "admin" as const } : m)),
  );
  await openMembers(page);

  await page.getByLabel("E2E 受講者Aを外す対象に選ぶ").check();
  await page.getByLabel("E2E 受講者Bを外す対象に選ぶ").check();
  await expect(page.getByText("2人を選択中")).toBeVisible();

  await page.getByRole("button", { name: "E2E 受講者Aをグループから外す" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "外す", exact: true }).click();

  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByRole("cell", { name: "E2E 受講者A" })).toHaveCount(0);
  await expect(page.getByText("E2E 受講者B", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "E2E 受講者Bをグループから外す" })).toHaveCount(0);
  await expect(page.getByText("人を選択中")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /人を外す/ })).toHaveCount(0);
});

test("確認ダイアログを閉じると、開いた行の「外す」にフォーカスが戻る", async ({ page }) => {
  await signInAs(page, "seed-admin");
  await mockGroup(page);
  await openMembers(page);

  const remove = page.getByRole("button", { name: "E2E 受講者Aをグループから外す" });
  const dialog = page.getByRole("dialog");

  await remove.click();
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "キャンセル" }).click();
  await expect(dialog).toBeHidden();
  await expect(remove).toBeFocused();

  await remove.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(remove).toBeFocused();
});
