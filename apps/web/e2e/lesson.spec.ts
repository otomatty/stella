import type { TaskSummary } from "@stella/shared/tasks/catalog";
import type { ProblemStepState } from "@stella/shared/tasks/problem-steps";
import { signInAs } from "./support/auth";
import { expect, test } from "./support/test";

// export-seed-sql.ts の安定 UUID。dev-env-basics の U01「VS Code と STELLA 拡張の準備」のシード行。
const stageId = "77e54045-9e80-530d-8952-7aa6a7ba5938";
const lessonId = "85c2dd22-aa7f-5924-9cf1-ab1f4b4a2004";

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
  // 開発ラボG 07章 u01-typeof の課題レッスンの安定 UUID。
  const taskListStageId = "3a16661c-2214-5a84-9bac-6c10d417ab8d";
  const taskListLessonId = "453e2775-ae54-5afa-9b2a-07a317464bd0";
  let firstSubmitted = false;
  let completedByAdmin = false;
  await page.route(`**/api/tasks/for-stage/${taskListStageId}`, async (route) => {
    if (route.request().method() !== "GET") return route.fallback();
    const response = await route.fetch();
    const { tasks } = (await response.json()) as { tasks: TaskSummary[] };
    const task = tasks.find(({ lessonId }) => lessonId === taskListLessonId);
    expect(task?.problem_items).toHaveLength(21);
    expect(task?.problems).toBeUndefined();
    if (task) {
      task.status = "not-started";
      for (const problem of task.problem_items ?? []) {
        const first = problem.id === "q01-01-default-user";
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
    "07章 q01 typeof 型演算子の問題",
  );
  await expect(lesson.getByRole("tab")).toHaveCount(0);
  await expect(lesson.getByRole("button", { name: "完了にする" })).toHaveCount(0);
  const nextAction = lesson.getByRole("region", { name: "いまやること" });
  await expect(nextAction).toContainText("問1 型 DefaultUser を DEFAULT_USER から作る");
  await expect(nextAction.getByRole("button", { name: "VS Code で開く" })).toBeVisible();
  await expect(lesson.getByRole("list", { name: "21 問中 0 問完了" })).toBeVisible();

  firstSubmitted = true;
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(lesson.getByRole("list", { name: "21 問中 1 問完了" })).toBeVisible();
  await expect(lesson.getByText("取り組み中", { exact: true })).toBeVisible();
  await expect(nextAction).toContainText("問2 型 Point を ORIGIN から作る");
  const problems = lesson.getByRole("region", { name: "問題の一覧" });
  await expect(problems.getByRole("listitem")).toHaveCount(21);
  const firstProblem = problems
    .getByRole("listitem")
    .filter({ hasText: "型 DefaultUser を DEFAULT_USER から作る" });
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
  ).toContainText("課題 ・ 完了 1/21");
  if (usesTocDrawer) {
    await page.getByRole("dialog").getByRole("button", { name: "閉じる" }).click();
  }

  const references = lesson.getByTestId("lesson-doc");
  await expect(references.getByRole("heading", { name: "単元の参照元" })).toBeVisible();
  await expect(
    references.getByRole("link", {
      name: "サバイバルTypeScript: typeof 型演算子 (typeof-type-operator)",
      exact: true,
    }),
  ).toHaveAttribute("href", "https://typescriptbook.jp/reference/type-reuse/typeof-type-operator");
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
  const row = page
    .getByTestId("stage-syllabus")
    .getByRole("button", { name: /問1 税込価格を返す/ });
  await expect(row).toBeDisabled();
  await expect(row).toContainText("を終えると解けます");

  await page.goto(`/stages/${problemStageId}/lessons/${problemLessonId}`);
  const lesson = page.getByTestId("lesson-screen");
  const handoff = lesson.getByTestId("lesson-problem-handoff");
  const open = handoff.getByRole("button", { name: "VS Code で開く", exact: true });
  const statement = lesson.getByTestId("lesson-doc");
  await expect(statement).toBeVisible();
  await expect(lesson.getByRole("heading", { level: 1 })).toHaveText("問1 税込価格を返す");
  await expect(statement.getByRole("heading")).toHaveCount(0);
  await expect(
    statement.getByRole("paragraph").filter({ hasText: "税率10%。税額の1円未満は切り捨て" }),
  ).toBeVisible();
  await expect(statement).toContainText("例: addTax(1000) → 1100");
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
  await expect(tocRow).toContainText("を終えると解けます");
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
