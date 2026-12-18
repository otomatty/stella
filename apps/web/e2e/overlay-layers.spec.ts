import { signInAs } from "./support/auth";
import { expect, test } from "./support/test";

test.afterEach(async ({ page }) => {
  await page.unrouteAll({ behavior: "ignoreErrors" });
});

test("スマホのサイドバーからログアウトできる", async ({ page }, testInfo) => {
  // biome-ignore lint/suspicious/noSkippedTests: デスクトップではサイドバーが常設なのでモバイルだけ見る
  test.skip(!testInfo.project.name.startsWith("mobile"), "デスクトップではサイドバーが常設");

  await signInAs(page, "seed-learner");
  await page.goto("/");

  await page.getByRole("button", { name: "メニューを開く" }).click();
  await page.getByRole("button", { name: "ユーザーメニュー" }).click();

  const logout = page.getByRole("menuitem", { name: "ログアウト" });
  await expect(logout).toBeVisible();
  await logout.click();

  await expect(page.getByRole("heading", { name: "ログイン" })).toBeVisible();
});

test("通知パネルが開き、Esc と外側のクリックで閉じる", async ({ page }) => {
  await signInAs(page, "seed-learner");
  await page.goto("/");

  const toggle = page.getByTestId("notifications-toggle");
  const panel = page.getByTestId("notifications-panel");
  await expect(toggle).toBeVisible();

  await toggle.click();
  await expect(panel).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();

  await toggle.click();
  await expect(panel).toBeVisible();
  const viewport = page.viewportSize();
  await page.mouse.click(16, (viewport?.height ?? 800) - 16);
  await expect(panel).toBeHidden();

  await toggle.click();
  await expect(panel).toBeVisible();
  await page.getByTestId("notifications-close").click();
  await expect(panel).toBeHidden();
});
