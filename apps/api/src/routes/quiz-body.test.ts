import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { LearnerQuiz, QuizQuestionRow, QuizWithQuestions } from "@stella/shared/cms/types";
import type { SrsTodaySummary } from "@stella/shared/srs/types";
import { getDb } from "../db/client.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { applyOutcomesToCards } from "../lib/srs-cards.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { cmsRoute } from "./cms.js";
import { quizRoute } from "./quiz.js";
import { srsRoute } from "./srs.js";

const body = ["```ts", "const total = 1200 + 500;", "```"].join("\n");
const secret = "quiz-body-test-secret";
let database: ReturnType<typeof sqliteD1>;
let testApp: ReturnType<typeof mountTestApp>;

beforeEach(() => {
  database = sqliteD1();
  const { sqlite, binding } = database;
  sqlite.exec(`
    insert into tenants (id, name, created_at, updated_at) values ('ses', 'SES', 1, 1);
    insert into profiles (id, tenant_id, role, display_name, created_at) values
      ('learner', 'ses', 'student', '受講者', 1), ('admin', 'ses', 'admin', '管理者', 1);
    insert into stages (id, tenant_id, slug, title, status, format, created_at, updated_at)
      values ('stage', 'ses', 'quiz-stage', 'ステージ', 'published', 2, 1, 1);
    insert into enrollments (id, tenant_id, user_id, stage_id, enrolled_at)
      values ('enrollment', 'ses', 'learner', 'stage', 1);
    insert into sections (id, stage_id, title, created_at) values ('unit', 'stage', '単元', 1);
    insert into lessons (id, section_id, title, type, created_at, updated_at)
      values ('lesson', 'unit', '知識問題', 'quiz', 1, 1);
    insert into quizzes (id, lesson_id, source, created_at, updated_at)
      values ('quiz', 'lesson', 'knowledge', 1, 1);
  `);
  sqlite
    .prepare(
      `insert into quiz_questions (id, quiz_id, kind, prompt, body, explanation, created_at, updated_at)
      values ('question', 'quiz', 'single', 'total に入る数は？', ?, '足し算の結果です。', 1, 1)`,
    )
    .run(body);
  sqlite.exec(`
    insert into quiz_options (id, question_id, label, is_correct)
      values ('option', 'question', '1700', 1);
    insert into review_cards (id, tenant_id, user_id, question_id, due_date, last_reviewed_at, created_at)
      values ('card', 'ses', 'learner', 'question', '2020-01-01', 1, 1);
  `);

  const env = { DB: binding, AUTH_JWT_SECRET: secret } as Env;
  testApp = mountTestApp(env, quizRoute, srsRoute, cmsRoute);
});
afterEach(() => database.sqlite.close());

async function call(path: string, user: string, input?: Record<string, unknown>, status = 200) {
  const token = await signAccessToken(secret, user, `${user}@example.test`);
  const response = await request(testApp.app, testApp.env, path, {
    token,
    ...(input ? { method: "POST", body: JSON.stringify(input) } : {}),
  });
  expect(response.status).toBe(status);
  return response;
}

describe("小テストの受験結果", () => {
  it("D1 のバインド上限を超える設問数でも正誤を保存し、受験上限で 429 のときは追加しない", async () => {
    const { sqlite } = database;
    sqlite.exec("UPDATE quizzes SET max_attempts = 1 WHERE id = 'quiz'");
    const addQuestion = sqlite.prepare(
      `INSERT INTO quiz_questions (id, quiz_id, kind, created_at, updated_at)
       VALUES (?, 'quiz', 'single', 1, 1)`,
    );
    const addOption = sqlite.prepare(
      "INSERT INTO quiz_options (id, question_id, is_correct) VALUES (?, ?, 1)",
    );
    const unanswered = Array.from({ length: 50 }, (_, i) => `question-${i}`);
    for (const id of unanswered) {
      addQuestion.run(id);
      addOption.run(`option-${id}`, id);
    }

    const answers = [{ question_id: "question", selected_option_ids: ["option"] }];
    const response = await call("/api/quiz/quiz/attempt", "learner", { answers });
    const { result } = await json<{
      result: { score: number; max_score: number; passed: boolean };
    }>(response);
    expect(result).toMatchObject({ score: 1, max_score: 51, passed: false });
    const readAttempts = () => sqlite.prepare("SELECT id, answers FROM quiz_attempts").all();
    const attempts = readAttempts();
    expect(attempts).toEqual([{ id: expect.any(String), answers: JSON.stringify(answers) }]);
    const readResults = () =>
      sqlite.prepare("SELECT * FROM quiz_attempt_results ORDER BY question_id").all();
    const expected = ["question", ...unanswered.sort()].map((question_id) => ({
      attempt_id: attempts[0].id,
      quiz_id: "quiz",
      question_id,
      user_id: "learner",
      correct: Number(question_id === "question"),
    }));
    expect(readResults()).toEqual(expected);

    await call("/api/quiz/quiz/attempt", "learner", { answers: [] }, 429);
    expect(readAttempts()).toEqual(attempts);
    expect(readResults()).toEqual(expected);
  });

  it("合格済みなら受験回数の上限に達していても再受験でき、正誤を保存する", async () => {
    const { sqlite } = database;
    sqlite.exec("UPDATE quizzes SET max_attempts = 1 WHERE id = 'quiz'");
    const first = await call("/api/quiz/quiz/attempt", "learner", {
      answers: [{ question_id: "question", selected_option_ids: ["option"] }],
    });
    expect(await json(first)).toMatchObject({ result: { passed: true } });

    const retry = await call("/api/quiz/quiz/attempt", "learner", { answers: [] });
    expect(await json(retry)).toMatchObject({ result: { passed: false } });
    const attempts = sqlite
      .prepare("SELECT id, passed FROM quiz_attempts ORDER BY passed DESC")
      .all();
    expect(attempts).toEqual([
      { id: expect.any(String), passed: 1 },
      { id: expect.any(String), passed: 0 },
    ]);
    expect(
      sqlite.prepare("SELECT * FROM quiz_attempt_results WHERE attempt_id = ?").all(attempts[1].id),
    ).toEqual([
      {
        attempt_id: attempts[1].id,
        quiz_id: "quiz",
        question_id: "question",
        user_id: "learner",
        correct: 0,
      },
    ]);
  });
});

describe("今日の復習のカード補完", () => {
  it("受験後に更新された設問を除き、同じ受験のほかの設問はカードにする", async () => {
    const { sqlite } = database;
    const answers = [
      { question_id: "question", selected_option_ids: ["option"] },
      { question_id: "revised-question", selected_option_ids: ["revised-option"] },
    ];
    sqlite.exec(`
      delete from review_cards;
      insert into quiz_questions (id, quiz_id, kind, prompt, created_at, updated_at)
        values ('revised-question', 'quiz', 'single', '新版の設問', 1, 3);
      insert into quiz_options (id, question_id, label, is_correct)
        values ('revised-option', 'revised-question', '新版の正解', 1);
    `);
    sqlite
      .prepare(
        `insert into quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, answers, submitted_at)
         values ('old-attempt', 'ses', 'quiz', 'learner', 2, 2, 1, ?, 2)`,
      )
      .run(JSON.stringify(answers));

    const response = await call("/api/srs/today", "learner");
    const { review } = await json<{ review: SrsTodaySummary }>(response);
    expect(review.questions.map((q) => q.id)).toEqual(["question"]);
    const cards = () =>
      sqlite.prepare("select question_id from review_cards order by question_id").all();
    expect(cards()).toEqual([{ question_id: "question" }]);

    await call("/api/quiz/quiz/attempt", "learner", { answers });
    expect(cards()).toEqual([{ question_id: "question" }, { question_id: "revised-question" }]);
  });
});

it("小テストと復習の誤答を合算し、特訓中の間隔と別の学習日の連続正解を記録する", async () => {
  const { sqlite } = database;
  const wrong = { question_id: "question", selected_option_ids: [] };
  const card = () => sqlite.prepare("select * from review_cards where id = 'card'").get();
  await call("/api/quiz/quiz/attempt", "learner", { answers: [wrong] });
  expect(card()).toMatchObject({ lapses: 1, recent_outcomes: "0", training_since: null });
  await call("/api/srs/answer", "learner", wrong);
  expect(card()).toMatchObject({
    lapses: 2,
    recent_outcomes: "00",
    last_lapse_at: expect.any(Number),
    training_since: expect.any(Number),
    streak_days: 0,
  });
  expect(sqlite.prepare("select source from review_logs").all()).toEqual([{ source: "daily" }]);

  const db = getDb(testApp.env);
  const correct = async (timestamp: string) =>
    (
      await applyOutcomesToCards(
        db,
        "learner",
        [{ questionId: "question", correct: true }],
        new Date(timestamp),
        { withLogs: true, source: "training" },
      )
    ).get("question");
  await correct("2026-12-01T14:00:00Z");
  expect(await correct("2026-12-01T15:00:00Z")).toMatchObject({
    inTraining: true,
    becameMastered: false,
    intervalDays: 3,
    dueDate: "2026-12-05",
  });
  await correct("2026-12-02T02:00:00Z");
  expect(card()).toMatchObject({ streak_days: 2, interval_days: 3, recent_outcomes: "00111" });

  const masteredAt = "2026-12-02T15:00:00Z";
  expect(await correct(masteredAt)).toMatchObject({
    inTraining: false,
    becameMastered: true,
    intervalDays: 7,
    dueDate: "2026-12-10",
  });
  expect(card()).toMatchObject({
    lapses: 2,
    streak_days: 3,
    last_correct_date: "2026-12-03",
    mastered_at: Date.parse(masteredAt),
    training_since: null,
    recent_outcomes: "01111",
  });
  expect(
    sqlite.prepare("select count(*) as n from review_logs where source = 'training'").get(),
  ).toEqual({ n: 4 });
});

describe("知識問題の Markdown 本文", () => {
  it("レッスンのクイズで本文を返す", async () => {
    const res = await call("/api/quiz/for-lesson/lesson", "learner");
    const { quiz } = await json<{ quiz: LearnerQuiz }>(res);
    expect(quiz.questions[0]).toMatchObject({ prompt: "total に入る数は？", body });
    expect(quiz.questions[0]).not.toHaveProperty("explanation");
    expect(quiz.questions[0].options[0]).not.toHaveProperty("is_correct");
  });

  it("今日の復習で本文を返す", async () => {
    const res = await call("/api/srs/today", "learner");
    const { review } = await json<{ review: SrsTodaySummary }>(res);
    expect(review.questions[0]).toMatchObject({ prompt: "total に入る数は？", body });
    expect(review.questions[0]).not.toHaveProperty("explanation");
    expect(review.questions[0].options[0]).not.toHaveProperty("is_correct");
  });

  it("CMS は本文を返し、既存の設問を更新しても保持する", async () => {
    const res = await call("/api/cms/quiz/by-lesson/lesson", "admin");
    const { quiz } = await json<{ quiz: QuizWithQuestions }>(res);
    expect(quiz.questions[0].body).toBe(body);

    const updated = await call("/api/cms/quiz-questions", "admin", {
      id: "question",
      quiz_id: "quiz",
      kind: "single",
      prompt: "新しい見出し",
      body: "",
    });
    expect((await json<{ row: QuizQuestionRow }>(updated)).row).toMatchObject({
      prompt: "新しい見出し",
      body,
    });
  });

  it.each([{ body }, {}])("CMS で新規作成すると本文を保存する (%o)", async (input) => {
    const res = await call("/api/cms/quiz-questions", "admin", {
      quiz_id: "quiz",
      kind: "single",
      prompt: "新しい設問",
      ...input,
    });
    expect((await json<{ row: QuizQuestionRow }>(res)).row.body).toBe(input.body ?? "");
  });
});
