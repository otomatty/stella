import type { TaskSummary } from "@stella/shared/tasks/catalog";
import type { ProblemStepState } from "@stella/shared/tasks/problem-steps";
import type { Page } from "playwright/test";
import { signInAs } from "./support/auth";
import { expect, test } from "./support/test";

// export-seed-sql.ts の安定 UUID。dev-env-basics の U01「VS Code と STELLA 拡張の準備」のシード行。
const stageId = "77e54045-9e80-530d-8952-7aa6a7ba5938";
const lessonId = "85c2dd22-aa7f-5924-9cf1-ab1f4b4a2004";

// SQL超入門の受注票。配布する PNG と Mermaid から書き出した図を同じ表示で読む。
const sqlStage = "700bade9-492f-5d83-b0a4-3005658b370a";
const sqlFirst = "b488e4f7-7203-58b5-9e82-8d3009b13596";
const sqlSecond = "7c89ac20-ddb6-5632-ad09-3e6b3c13f700";

async function openSqlProblem(page: Page, stage: string, lesson: string) {
  await signInAs(page, "seed-learner");
  await page.goto(`/stages/${stage}/lessons/${lesson}`);
  // 全ステージに登録したテスト受講者の教材一覧が届いてから、図の読み込みを確かめる。
  const doc = page.getByTestId("lesson-doc");
  await doc.waitFor({ state: "visible" });
  return doc;
}

test("SQLの受注票とMermaidを拡大でき、手がかりから前の問を開ける", async ({ page }) => {
  const doc = await openSqlProblem(page, sqlStage, sqlSecond);
  const diagram = doc.getByRole("img", { name: /同じ値が2行/ });
  await expect(diagram).toBeVisible();
  await expect
    .poll(() => diagram.evaluate((img) => (img as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
  await expect(doc).not.toContainText("flowchart");
  await expect(doc.getByRole("columnheader", { name: "amount" }).first()).toBeVisible();
  const zoom = doc.getByRole("button", { name: "図を拡大" });
  await zoom.click();
  await expect(doc.getByRole("button", { name: "元の大きさに戻す" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await doc.getByRole("button", { name: "元の大きさに戻す" }).click();
  await page
    .getByRole("region", { name: "手がかり" })
    .getByRole("link", { name: /復習問題/ })
    .click();
  await expect(page).toHaveURL(new RegExp(sqlFirst));
  await expect(doc.getByRole("img", { name: /左の列で注文番号/ })).toBeVisible();
  await expect(doc).toContainText("注文番号だけを一覧");
});

test("SQLの日時を含む表だけを横にスクロールして、問題文と図は画面に収める", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const stage = "58a1f5aa-ddb3-559e-b01c-4e2f5fc0e1f4";
  const lesson = "36d36517-74f7-5371-8fae-8ba5249643ff";
  const doc = await openSqlProblem(page, stage, lesson);
  await expect(doc.getByRole("img", { name: /見出しだけ/ })).toBeVisible();
  const table = doc.getByRole("table").filter({ hasText: "paid_at" });
  await expect(table).toHaveCount(1);
  const scrolled = await table.evaluate((node) => {
    const wrapper = node.parentElement;
    if (!wrapper) return false;
    wrapper.scrollLeft = wrapper.scrollWidth;
    return wrapper.scrollLeft > 0 && document.documentElement.scrollWidth <= window.innerWidth;
  });
  expect(scrolled).toBe(true);
});

test("SQLの図が取得できないときも代替文と問題を読める", async ({ page }) => {
  await page.route("**/api/tasks/problem-figure?*", (route) => route.abort());
  const doc = await openSqlProblem(page, sqlStage, sqlFirst);
  await expect(doc).toContainText("図の説明");
  await expect(doc).toContainText("左の列で注文番号");
  await expect(doc).toContainText("src/q01/answer.sql");
  await expect(doc.getByRole("img")).toHaveCount(0);
});

test("SQLの管理画面で同じ課題の画像とMermaidを確認できる", async ({ page }) => {
  await signInAs(page, "seed-admin");
  const task = "sql-select/u01-first-query/read-table";
  await page.goto(`/stages/${sqlStage}/tasks/${task}?tab=statement`);
  const first = page.getByRole("img", { name: /左の列で注文番号/ });
  await first.waitFor({ state: "visible" });
  await expect(page.getByText(/Webの問題文とVS Codeの課題パネル/)).toBeVisible();
  await expect(page.getByRole("img", { name: /同じ値が2行/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "図を拡大" })).toHaveCount(2);
});

test("受講中のステージの手順を読める", async ({ page }) => {
  await signInAs(page, "seed-learner");
  await page.goto(`/stages/${stageId}/lessons/${lessonId}`);

  const lesson = page.getByTestId("lesson-screen");
  await expect(
    lesson.getByRole("heading", { name: "VS Code と STELLA 拡張の準備", exact: true }),
  ).toBeVisible();
  await expect(lesson.getByTestId("lesson-doc").getByText("STELLA 拡張を入れる")).toBeVisible();

  await expect(lesson.getByRole("tab", { name: "教材", exact: true })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page).toHaveScreenshot("lesson-steps.png");
});

// export-seed-sql.ts の安定 UUID。開発ラボG 01章「問1 税込価格を返す」のシード行。
const problemStageId = "1a628d2a-96a5-5fce-a148-b9e92b3a92bf";
const problemLessonId = "a28a17f0-8787-56fc-bff3-170300ca754e";

test("課題だけの単元は問題の一覧で提出状況と次の問題を確認し、末尾で参照元を読める", async ({
  page,
}) => {
  await signInAs(page, "seed-learner");
  // 開発ラボG 09章 u100-extra の課題レッスンの安定 UUID。
  const taskListStageId = "fb2d7334-4eb5-51f7-8b23-71990c40a5a5";
  const taskListLessonId = "e133226c-a8c7-5678-8788-ba047cb3bf88";
  let firstSubmitted = false;
  let completedByAdmin = false;
  await page.route(`**/api/tasks/for-stage/${taskListStageId}`, async (route) => {
    if (route.request().method() !== "GET") return route.fallback();
    const response = await route.fetch();
    const { tasks } = (await response.json()) as { tasks: TaskSummary[] };
    const task = tasks.find(({ lessonId }) => lessonId === taskListLessonId);
    expect(task?.problem_items).toHaveLength(2);
    expect(task?.problems).toBeUndefined();
    if (task) {
      task.status = "not-started";
      for (const problem of task.problem_items ?? []) {
        const first = problem.id === "e01-json";
        problem.state = firstSubmitted && first ? "submitted" : "open";
        problem.resultSource =
          firstSubmitted && first ? (completedByAdmin ? "manual" : "tests") : undefined;
      }
    }
    await route.fulfill({ response, json: { tasks } });
  });
  await page.goto(`/stages/${taskListStageId}/lessons/${taskListLessonId}`);

  const lesson = page.getByTestId("lesson-screen");
  await expect(lesson.getByRole("heading", { level: 1 })).toHaveText(
    "09章 組み込みの API とモジュールの発展問題の問題",
  );
  await expect(lesson.getByRole("tab")).toHaveCount(0);
  await expect(lesson.getByRole("button", { name: "完了にする" })).toHaveCount(0);
  const nextAction = lesson.getByRole("region", { name: "いまやること" });
  await expect(nextAction).toContainText("問1 JSON の読み書き（発展問題）");
  await expect(nextAction.getByRole("button", { name: "VS Code で開く" })).toBeVisible();
  await expect(lesson.getByRole("list", { name: "2 問中 0 問完了" })).toBeVisible();

  firstSubmitted = true;
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(lesson.getByRole("list", { name: "2 問中 1 問完了" })).toBeVisible();
  await expect(lesson.getByText("取り組み中", { exact: true })).toBeVisible();
  await expect(nextAction).toContainText("問2 正規表現（RegExp）（発展問題）");
  const problems = lesson.getByRole("region", { name: "問題の一覧" });
  await expect(problems.getByRole("listitem")).toHaveCount(2);
  const firstProblem = problems
    .getByRole("listitem")
    .filter({ hasText: "JSON の読み書き（発展問題）" });
  await expect(firstProblem).toContainText("完了");
  await expect(firstProblem.getByRole("link")).toHaveCount(0);
  completedByAdmin = true;
  const refreshed = page.waitForResponse(`**/api/tasks/for-stage/${taskListStageId}`);
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await refreshed;
  await expect(firstProblem).toContainText("完了");
  await expect(firstProblem).not.toContainText("引き継ぎ");

  const tocButton = page.getByRole("button", { name: "教材の目次を開く" });
  const usesTocDrawer = await tocButton.isVisible();
  if (usesTocDrawer) await tocButton.click();
  await expect(
    page.locator(`[data-testid="lesson-toc-text"][data-lesson-id="${taskListLessonId}"]`),
  ).toContainText("課題 ・ 完了 1/2");
  if (usesTocDrawer) {
    await page.getByRole("dialog").getByRole("button", { name: "閉じる" }).click();
  }

  const references = lesson.getByTestId("lesson-doc");
  await expect(references.getByRole("heading", { name: "単元の参照元" })).toBeVisible();
  await expect(
    references.getByRole("link", {
      name: "サバイバルTypeScript: 発展問題 正規表現（RegExp） (regexp)",
      exact: true,
    }),
  ).toHaveAttribute("href", "https://typescriptbook.jp/reference/builtin-api/regexp");
});

test("問題のレッスンは手元の進捗でロックし、提出は取り直す。閲覧では完了にならない", async ({
  page,
}) => {
  await signInAs(page, "seed-learner");
  let state: ProblemStepState = "locked-video";
  await page.route(`**/api/tasks/for-stage/${problemStageId}`, async (route) => {
    if (route.request().method() !== "GET") return route.fallback();
    const response = await route.fetch();
    const { tasks } = (await response.json()) as { tasks: TaskSummary[] };
    for (const task of tasks) {
      if (!task.problems?.some((step) => step.stepLessonId === problemLessonId)) continue;
      task.status = "not-started";
      for (const problem of [...task.problems, ...(task.problem_items ?? [])]) {
        problem.state = problem.stepLessonId === problemLessonId ? state : "locked-previous";
      }
    }
    await route.fulfill({ response, json: { tasks } });
  });

  await page.goto(`/stages/${problemStageId}`);
  const syllabus = page.getByTestId("stage-syllabus");
  await syllabus.waitFor({ state: "visible" });
  const row = syllabus.getByRole("button", { name: /問1 税込価格を返す/ });
  await expect(row).toBeDisabled();
  await expect(row).not.toContainText("解けます");

  await page.goto(`/stages/${problemStageId}/lessons/${problemLessonId}`);
  const lesson = page.getByTestId("lesson-screen");
  const handoff = lesson.getByTestId("lesson-problem-handoff");
  const open = handoff.getByRole("button", { name: "VS Code で開く", exact: true });
  const statement = lesson.getByTestId("lesson-doc");
  await statement.waitFor({ state: "visible" });
  await expect(lesson.getByRole("heading", { level: 1 })).toHaveText("問1 税込価格を返す");
  await expect(statement.getByRole("heading")).toHaveText(["addTax"]);
  await expect(
    statement
      .getByRole("listitem")
      .filter({ hasText: "税額は price の10%。1円未満の端数は切り捨て" }),
  ).toBeVisible();
  await expect(statement.locator("pre").filter({ hasText: "addTax(1000)" })).toContainText(
    "→ 1100",
  );
  await expect(handoff).toContainText("を終えると解けます");
  await expect(open).toHaveCount(0);
  await expect(lesson.getByRole("tab", { name: "教材" })).toBeVisible();
  await expect(lesson.getByRole("tab")).toHaveCount(1);
  await expect(lesson.getByRole("navigation", { name: "パンくず" })).toHaveCount(0);
  await expect(lesson.getByRole("link", { name: "問題の一覧", exact: true })).toHaveCount(0);
  await expect(lesson.getByText("src/q01-01-add-tax.ts", { exact: true })).toBeVisible();
  const references = lesson.getByRole("region", { name: "手がかり" });
  const precedingVideo = references.getByRole("link", { name: /この問題の直前の動画/ });
  await expect(precedingVideo).toBeVisible();

  const tocButton = page.getByRole("button", { name: "教材の目次を開く" });
  const usesTocDrawer = await tocButton.isVisible();
  if (usesTocDrawer) await tocButton.click();
  const tocRow = page.locator(
    `[data-testid="lesson-toc-text"][data-lesson-id="${problemLessonId}"]`,
  );
  await expect(tocRow).toBeDisabled();
  await expect(tocRow).not.toContainText("解けます");
  if (usesTocDrawer) {
    await page.getByRole("dialog").getByRole("button", { name: "閉じる" }).click();
  }

  // サーバーが open でも、前の教材が手元で終わっていなければロックのまま。
  // focus の取り直しが画面に反映されてから、文言とボタンを見る。
  state = "open";
  const refreshed = page.waitForResponse(
    (response) =>
      response.url().includes(`/api/tasks/for-stage/${problemStageId}`) &&
      response.request().method() === "GET" &&
      response.ok(),
  );
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await refreshed;
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => resolve());
      }),
  );
  await expect(handoff).toContainText("を終えると解けます");
  await expect(open).toHaveCount(0);
  await expect(lesson.getByRole("button", { name: "完了にする" })).toHaveCount(0);
  const savedProgress = await page.evaluate((id) => {
    window.dispatchEvent(new Event("pagehide"));
    const progress = JSON.parse(localStorage.getItem("lms_lesson_progress") ?? "{}");
    return progress[id]?.completed === true;
  }, problemLessonId);
  expect(savedProgress).toBe(false);

  state = "submitted";
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(lesson.getByText("完了", { exact: true }).first()).toBeVisible();
  await expect(handoff.getByText("完了", { exact: true })).toBeVisible();
  await expect(
    handoff.getByRole("button", { name: "VS Code で見直す", exact: true }),
  ).toBeVisible();
  await expect(open).toHaveCount(0);
  await expect(handoff).toContainText("この課題の問題 1 / 21");
  await expect(handoff).toContainText("あと 20 問で課題が完了します");
  await expect(lesson.getByRole("link", { name: "問題の一覧", exact: true })).toHaveCount(0);

  if (usesTocDrawer) await tocButton.click();
  await expect(tocRow).toContainText("問題 ・ 完了");
  if (usesTocDrawer) {
    await page.getByRole("dialog").getByRole("button", { name: "閉じる" }).click();
  }

  const videoPath = await precedingVideo.getAttribute("href");
  expect(videoPath).toBeTruthy();
  await precedingVideo.click();
  await expect(page).toHaveURL((url) => url.pathname === videoPath);
  await expect(handoff).toHaveCount(0);
});
