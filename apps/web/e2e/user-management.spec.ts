import { signInAs } from "./support/auth";
import { expect, test } from "./support/test";

test("受講者の削除ダイアログを開いて取り消せる", async ({ page }) => {
  await signInAs(page, "seed-admin");
  await page.goto("/admin/users");

  await page
    .getByRole("searchbox", { name: "名前・メールで検索" })
    .fill("seed-learner@example.local");
  await page
    .getByRole("list", { name: "ユーザーの一覧" })
    .getByRole("link", { name: /Seed Learner/ })
    .click();
  await expect(page.getByRole("heading", { name: "Seed Learner", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "削除する…" }).click();

  const dialog = page.getByRole("dialog", { name: "Seed Learner を削除しますか？" });
  await expect(dialog.getByRole("button", { name: "削除する", exact: true })).toBeDisabled();
  await expect(dialog).toHaveScreenshot("delete-user-dialog.png");
  await dialog.getByRole("button", { name: "キャンセル" }).click();

  await expect(dialog).toBeHidden();
  await expect(page.getByRole("heading", { name: "Seed Learner", exact: true })).toBeVisible();
});
