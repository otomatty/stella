import {
  dailyMissionProgress,
  type PointsMineResponse,
  type StagePurchaseOffer,
} from "@stella/shared/points";
import { signInAs } from "./support/auth";
import { expect, test } from "./support/test";

test.afterEach(async ({ page }) => {
  await page.unrouteAll({ behavior: "ignoreErrors" });
});

function pointsAt(balance: number): PointsMineResponse {
  return {
    points: {
      ...dailyMissionProgress({ lesson: 1, review: 2, task: 0 }),
      balance,
      earned_total: 620,
      today: "2026-11-19",
      streak: { current: 1, next_milestone: { days: 3, points: 10, days_remaining: 2 } },
      awarded: [],
      recent: [],
    },
  };
}

test("受講者のホームに盤面とガイドが出る", async ({ page }) => {
  await page.route("**/api/points/mine", (route) => route.fulfill({ json: pointsAt(120) }));
  await signInAs(page, "seed-learner");
  await page.goto("/");

  const status = page.getByRole("region", { name: "あなたの状況" });
  await expect(status.getByRole("button", { name: /今日のミッション/ })).toBeVisible();
  await expect(page.getByRole("complementary", { name: "次にやること" })).toBeVisible();
  await expect(page.getByRole("button", { name: "全体を表示" })).toBeVisible();
  await expect(page.getByTestId("tree-star-dev-env-basics")).toBeVisible();
  await expect(page).toHaveScreenshot("learner-home.png", {
    mask: [status.getByText(/^\d+ 日$/), status.getByText(/^\d+ \/ \d+$/)],
  });
});

test("未着手の受講者に最初のステージが案内される", async ({ page }) => {
  await signInAs(page, "seed-learner2");
  await page.goto("/");

  const guide = page.getByRole("complementary", { name: "次にやること" });
  await expect(
    guide.getByRole("heading", { name: "『STELLAの使い方』から始めましょう" }),
  ).toBeVisible();
  await expect(guide.getByRole("button", { name: "最初のステージを始める" })).toBeVisible();
});

test("ポイント交換の価格が変わったら最新の価格で確認し、交換後は詳細を開く", async ({ page }) => {
  const offer: StagePurchaseOffer = {
    stage_id: "exchange-test-stage",
    slug: "exchange-test-stage",
    title: "交換できるステージ",
    category: "フロントエンド",
    color: "green",
    can_do: "Web ページを作れます",
    thumbnail_path: null,
    has_thumbnail: false,
    price: 500,
    affordable: true,
  };
  const node = {
    id: offer.stage_id,
    slug: offer.slug,
    title: offer.title,
    category: offer.category,
    audience: "granted",
    state: "unlocked",
    visibility: "full",
  };
  let price = offer.price;
  let acquired = false;

  await page.route("**/api/points/mine", (route) =>
    route.fulfill({ json: pointsAt(acquired ? 70 : 620) }),
  );
  await page.route("**/api/stage-offers/mine", (route) =>
    route.fulfill({
      json: {
        stage_offers: {
          balance: acquired ? 70 : 620,
          offers: acquired ? [] : [{ ...offer, price }],
        },
      },
    }),
  );
  await page.route(`**/api/stage-offers/${offer.stage_id}/purchase`, (route) => {
    if (price === 500) {
      expect(route.request().postDataJSON()).toEqual({ price: 500 });
      price = 550;
      return route.fulfill({ status: 409, json: { error: "価格が変わりました" } });
    }
    expect(route.request().postDataJSON()).toEqual({ price: 550 });
    acquired = true;
    return route.fulfill({
      json: { purchase: { stage_id: offer.stage_id, price_paid: price, balance: 70 } },
    });
  });
  await page.route("**/api/skill-map/mine?tiers=7", async (route) => {
    if (!acquired) return route.continue();
    const response = await route.fetch();
    const body: { skill_map: { stages: unknown[] } } = await response.json();
    body.skill_map.stages.push(node);
    return route.fulfill({ response, json: body });
  });

  await signInAs(page, "seed-learner");
  await page.goto("/");
  await page
    .getByRole("region", { name: "あなたの状況" })
    .getByRole("button", { name: /今日のミッション/ })
    .click();
  const points = page.getByRole("dialog", { name: "ポイント", exact: true });
  await expect(points.getByText("620", { exact: true })).toBeVisible();
  await expect(points.getByText("+20 pt")).toHaveCount(0);
  await points.getByRole("link", { name: "ポイント交換へ" }).click();

  const confirm = page.getByRole("dialog", { name: "ステージを交換する" });
  await page.getByRole("button", { name: "交換する", exact: true }).click();
  await expect(confirm).toContainText("交換後の残高は 120 pt です。");
  await confirm.getByRole("button", { name: "交換する", exact: true }).click();
  await expect(page.getByText("価格が変わりました")).toBeVisible();
  await expect(page.getByText("550 pt", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "交換する", exact: true }).click();
  await expect(confirm).toContainText("交換後の残高は 70 pt です。");
  await confirm.getByRole("button", { name: "交換する", exact: true }).click();

  await expect(page).toHaveURL((url) => url.pathname === `/stages/${offer.stage_id}`);
  await expect(page.getByRole("heading", { name: offer.title })).toBeVisible();
  await expect(page.getByRole("button", { name: "ステージを始める" })).toBeVisible();
  await page.getByRole("link", { name: "ステージ一覧へ" }).click();
  await expect(
    page.getByRole("region", { name: "あなたの状況" }).getByText("70 pt", { exact: true }),
  ).toBeVisible();
});
