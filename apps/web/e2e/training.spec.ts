import type {
  SrsAnswerResult,
  SrsTrainingPlanItem,
  SrsTrainingQuestion,
  SrsTrainingSummary,
} from "@stella/shared/srs/types";
import type { Page } from "playwright/test";
import { signInAs } from "./support/auth";
import { expect, test } from "./support/test";

test.afterEach(async ({ page }) => {
  await page.unrouteAll({ behavior: "ignoreErrors" });
});

const today = "2026-11-19";

function item(
  id: string,
  title: string,
  overrides: Partial<SrsTrainingPlanItem> = {},
): SrsTrainingPlanItem {
  return {
    question_id: id,
    prompt: `${title}の問題`,
    quiz_lesson_id: "quiz",
    quiz_lesson_title: "7-1 確認クイズ",
    stage_id: "stage",
    stage_title: "開発ラボ",
    source: { kind: "stage", stage_id: "stage", stage_title: "開発ラボ" },
    lapses: 2,
    streak_days: 1,
    due_date: today,
    reviewed_today: false,
    status: "today",
    materials: [{ lesson_id: `lesson-${id}`, stage_id: "stage", title, type: "slides" }],
    ...overrides,
  };
}

const items = [
  item("shape", "型は形で決まる"),
  item("literal", "その場で書いたオブジェクトは厳しく確かめられる", { streak_days: 2 }),
  item("array", "オブジェクトの配列の型", {
    status: "done",
    reviewed_today: true,
    due_date: "2026-11-20",
  }),
  item("readonly", "読み取り専用の配列", { status: "later", due_date: "2026-11-20" }),
  item("tuple", "タプルの長さ", { status: "later", due_date: "2026-11-21", streak_days: 0 }),
];

function summary(overrides: Partial<SrsTrainingSummary> = {}): SrsTrainingSummary {
  return {
    training_total: 5,
    mastered_total: 12,
    today_remaining: 2,
    today,
    items,
    done_today: 1,
    mastered_today: 0,
    tomorrow_total: 2,
    mastered_this_week: 3,
    ...overrides,
  };
}

function question(id: string, prompt: string): SrsTrainingQuestion {
  return {
    id,
    kind: "single",
    prompt,
    points: 1,
    order: 0,
    in_training: true,
    options: [
      { id: `${id}-right`, label: "正しい呼び出し", order: 0 },
      { id: `${id}-wrong`, label: "誤った呼び出し", order: 1 },
    ],
  };
}

async function mockTraining(page: Page) {
  let answered = 0;
  await page.route("**/api/srs/training", (route) =>
    route.fulfill({
      json:
        answered < 2
          ? summary()
          : summary({ training_total: 5, today_remaining: 0, done_today: 3, tomorrow_total: 3 }),
    }),
  );
  await page.route("**/api/srs/training/count", (route) =>
    route.fulfill({
      json: { training_total: 5, mastered_total: 12, today_remaining: 2 - answered },
    }),
  );
  await page.route("**/api/srs/training/questions", (route) =>
    route.fulfill({
      json: {
        questions: [
          question("shape", "型のエラーなく呼び出せるものを選んでください。"),
          question("literal", "型のエラーになる呼び出しを選んでください。"),
        ],
      },
    }),
  );
  await page.route("**/api/srs/answer", async (route) => {
    const body = route.request().postDataJSON() as {
      question_id: string;
      selected_option_ids: string[];
      mode: string;
    };
    expect(body.mode).toBe("training");
    answered++;
    const correct = body.selected_option_ids.includes(`${body.question_id}-right`);
    const result: SrsAnswerResult = {
      question_id: body.question_id,
      correct,
      correct_option_ids: [`${body.question_id}-right`],
      explanation: correct
        ? null
        : "その場で書いたオブジェクトに余分なプロパティがあるとエラーです。",
      due_date: "2026-11-20",
      interval_days: 1,
      materials: items.find((i) => i.question_id === body.question_id)?.materials ?? [],
      source: { kind: "stage", stage_id: "stage", stage_title: "開発ラボ" },
      in_training: true,
      became_mastered: false,
      counted: true,
    };
    await route.fulfill({ json: { result } });
  });
}

test("特訓は今日の分を見直して解き、終えたら今日の特訓を達成する", async ({ page }) => {
  await mockTraining(page);
  await signInAs(page, "seed-learner");
  await page.goto("/training");

  const todayCard = page.getByRole("region", { name: "今日の特訓" });
  await expect(todayCard.getByRole("img", { name: "今日 1 / 3 問" })).toBeVisible();
  await expect(todayCard.getByText("約 2 分")).toBeVisible();
  const list = page.getByRole("list").filter({ hasText: "タプルの長さ" });
  await expect(list.getByRole("listitem")).toHaveCount(5);
  await expect(list.getByRole("listitem").filter({ hasText: "タプルの長さ" })).toContainText(
    "2 日後",
  );
  await expect(page).toHaveScreenshot("training-home.png");

  await todayCard.getByRole("button", { name: "始める" }).click();

  for (let i = 0; i < 2; i++) {
    const review = page.getByRole("region", { name: "教材を見直す" });
    const topic = await review.getByRole("heading").innerText();
    await expect(review.getByRole("link", { name: new RegExp(topic) })).toHaveAttribute(
      "target",
      "_blank",
    );
    await review.getByRole("button", { name: "問題を解く" }).click();

    const solveRight = topic === "型は形で決まる";
    await page
      .getByRole("button", { name: solveRight ? "正しい呼び出し" : "誤った呼び出し" })
      .click();
    await page.getByRole("button", { name: "回答する" }).click();

    if (solveRight) {
      await expect(page.getByRole("status", { name: "正解" })).toContainText("+1");
    } else {
      await expect(page.getByRole("status", { name: "不正解" })).toContainText("明日もう一度");
      await expect(page.getByText("余分なプロパティがあるとエラーです")).toBeVisible();
    }
    await expect(page.getByRole("button", { name: "もう一度" })).toHaveCount(0);
    await page.getByRole("button", { name: i === 0 ? "次の問題へ" : "結果を見る" }).click();
  }

  const result = page.getByRole("region", { name: "今日の結果" });
  await expect(result.getByRole("heading", { name: "今日の特訓を達成しました！" })).toBeVisible();
  await expect(
    page.getByRole("list", { name: "問題ごとの結果" }).getByRole("listitem"),
  ).toHaveCount(2);
  await expect(page.getByText("明日")).toBeVisible();
  await expect(page.getByRole("button", { name: "続けて解く" })).toHaveCount(0);

  await page.getByRole("button", { name: "特訓の一覧へ戻る" }).click();
  await expect(
    page.getByRole("region", { name: "今日の特訓" }).getByText("今日の特訓を達成しました！"),
  ).toBeVisible();
});

test("今日の残りを取得できないあいだは達成と表示せず、読み込み直せる", async ({ page }) => {
  await mockTraining(page);
  await signInAs(page, "seed-learner");
  await page.goto("/training");
  await page
    .getByRole("region", { name: "今日の特訓" })
    .getByRole("button", { name: "始める" })
    .click();

  for (let i = 0; i < 2; i++) {
    await page
      .getByRole("region", { name: "教材を見直す" })
      .getByRole("button", { name: "問題を解く" })
      .click();
    await page.getByRole("button", { name: "正しい呼び出し" }).click();
    await page.getByRole("button", { name: "回答する" }).click();
    if (i === 1) {
      let failed = false;
      await page.route("**/api/srs/training", (route) => {
        if (failed) return route.fallback();
        failed = true;
        return route.fulfill({ status: 500, json: { error: "unavailable" } });
      });
    }
    await page.getByRole("button", { name: i === 0 ? "次の問題へ" : "結果を見る" }).click();
  }

  const result = page.getByRole("region", { name: "今日の結果" });
  await expect(result.getByRole("alert")).toContainText("今日の残りを取得できませんでした");
  await expect(result.getByRole("heading", { name: "回答しました" })).toBeVisible();
  await expect(page.getByText("今日の特訓を達成しました！")).toHaveCount(0);

  await result.getByRole("button", { name: "読み込み直す" }).click();
  await expect(result.getByRole("heading", { name: "今日の特訓を達成しました！" })).toBeVisible();
});

test("続きの読み込み中に一覧へ戻っても、回答画面へ移らない", async ({ page }) => {
  await mockTraining(page);
  await signInAs(page, "seed-learner");
  await page.goto("/training");
  await page
    .getByRole("region", { name: "今日の特訓" })
    .getByRole("button", { name: "始める" })
    .click();

  for (let i = 0; i < 2; i++) {
    await page
      .getByRole("region", { name: "教材を見直す" })
      .getByRole("button", { name: "問題を解く" })
      .click();
    await page.getByRole("button", { name: "正しい呼び出し" }).click();
    await page.getByRole("button", { name: "回答する" }).click();
    if (i === 1) {
      // 出題は 20 問までなので、解き終えても今日の残りがある。
      await page.route("**/api/srs/training", (route) =>
        route.fulfill({ json: summary({ today_remaining: 1, done_today: 3 }) }),
      );
    }
    await page.getByRole("button", { name: i === 0 ? "次の問題へ" : "結果を見る" }).click();
  }

  const result = page.getByRole("region", { name: "今日の結果" });
  await expect(result.getByRole("heading", { name: "今日の残り 1 問" })).toBeVisible();
  let release = () => {};
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/api/srs/training/questions", async (route) => {
    await held;
    await route.fulfill({ json: { questions: [question("shape", "続きの問題")] } });
  });
  await page.getByRole("button", { name: "続けて解く" }).click();
  await expect(page.getByRole("button", { name: "読み込み中…" })).toBeDisabled();
  await page.getByRole("button", { name: "特訓の一覧へ戻る" }).click();
  release();

  await expect(page.getByRole("region", { name: "今日の特訓" })).toBeVisible();
  await page.waitForTimeout(500);
  await expect(page.getByRole("region", { name: "教材を見直す" })).toHaveCount(0);
  await expect(
    page.getByRole("region", { name: "今日の特訓" }).getByRole("button", { name: "始める" }),
  ).toBeEnabled();
});
