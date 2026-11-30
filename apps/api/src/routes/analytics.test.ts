import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { QuizAnswer } from "@stella/shared/cms/types";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { analyticsRoute } from "./analytics.js";

let sqlite: ReturnType<typeof sqliteD1>["sqlite"];
let env: Env;
let app: ReturnType<typeof mountTestApp>["app"];
const jwtSecret = "analytics-test-secret";

beforeEach(() => {
  const database = sqliteD1();
  sqlite = database.sqlite;
  env = { DB: database.binding, AUTH_JWT_SECRET: jwtSecret } as Env;
  app = mountTestApp(env, analyticsRoute).app;

  sqlite.exec(`
    INSERT INTO tenants (id, name, active_count, active, test_mode, created_at, updated_at)
      VALUES ('tenant', '研修', 0, 1, 0, 1, 1);
    INSERT INTO profiles (id, tenant_id, role, display_name, created_at) VALUES
      ('learner', 'tenant', 'student', '受講者', 1),
      ('admin', 'tenant', 'admin', '管理者', 1);
    INSERT INTO stages (id, tenant_id, slug, title, status, format, duration_hours, audience, created_at, updated_at)
      VALUES ('stage', 'tenant', 'quiz-stage', '小テスト', 'published', 2, 1, 'catalog', 1, 1);
    INSERT INTO sections (id, stage_id, title, "order", created_at)
      VALUES ('unit', 'stage', '単元', 0, 1);
    INSERT INTO lessons (id, section_id, title, type, "order", duration_label, created_at, updated_at)
      VALUES ('lesson', 'unit', '小テスト', 'quiz', 0, '10分', 1, 1);
  `);
});

afterEach(() => sqlite.close());

function addQuiz(id: string) {
  sqlite
    .prepare(
      "INSERT INTO quizzes (id, lesson_id, created_at, updated_at) VALUES (?, 'lesson', 1, 1)",
    )
    .run(id);
}

function addQuestion(quizId: string, id: string, kind: "single" | "multiple" = "single") {
  sqlite
    .prepare(`INSERT INTO quiz_questions (id, quiz_id, kind, prompt, created_at, updated_at)
      VALUES (?, ?, ?, ?, 1, 1)`)
    .run(id, quizId, kind, `設問 ${id}`);
  const option = sqlite.prepare(
    "INSERT INTO quiz_options (id, question_id, is_correct) VALUES (?, ?, ?)",
  );
  option.run(`${id}-a`, id, 1);
  option.run(`${id}-wrong`, id, 0);
  if (kind === "multiple") option.run(`${id}-b`, id, 1);
}

function addAttempt(id: string, quizId: string, answers: QuizAnswer[], userId = "learner") {
  sqlite
    .prepare(`INSERT INTO quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, answers, submitted_at)
      VALUES (?, 'tenant', ?, ?, 0, 100, 0, ?, 1)`)
    .run(id, quizId, userId, JSON.stringify(answers));
}

function answer(id: string, ...options: string[]): QuizAnswer {
  return { question_id: id, selected_option_ids: options.map((option) => `${id}-${option}`) };
}

function stumble(id: string, n: number, correctPct: number) {
  return { question_id: id, prompt: `設問 ${id}`, n, correct_pct: correctPct };
}

async function loadStumbles() {
  const token = await signAccessToken(jwtSecret, "admin", "admin@example.test");
  const res = await request(app, env, "/api/analytics/tenant", { token });
  expect(res.status).toBe(200);
  const { analytics } = await json<{ analytics: { stumbles: ReturnType<typeof stumble>[] } }>(res);
  return analytics.stumbles;
}

describe("GET /api/analytics/tenant のつまずき分析", () => {
  it.each([
    { quizCount: 121, shortQuizzes: 120 },
    { quizCount: 1, shortQuizzes: 0 },
  ])(
    "$quizCount 件の小テストにある 160 問を集計し、正答率の低い順に最大 8 件返す",
    async ({ shortQuizzes }) => {
      for (let i = 0; i < shortQuizzes; i++) {
        const id = `short-${i}`;
        addQuiz(id);
        addQuestion(id, id);
        addAttempt(id, id, [answer(id, "a")]);
      }

      addQuiz("long");
      const questions = Array.from({ length: 160 - shortQuizzes }, (_, i) => `long-${i}`);
      for (const id of questions) addQuestion("long", id);
      for (let attempt = 0; attempt < 10; attempt++) {
        const answers = questions.map((id, i) => answer(id, attempt < i ? "a" : "wrong"));
        addAttempt(`long-attempt-${attempt}`, "long", answers);
      }

      expect(await loadStumbles()).toEqual(
        Array.from({ length: 8 }, (_, i) => stumble(`long-${i}`, 10, i * 10)),
      );
    },
  );

  it("複数選択の完全一致と未回答を採点し、同じ正答率なら受験数の多い順に返す", async () => {
    addQuiz("main");
    addQuestion("main", "multiple", "multiple");
    addQuestion("main", "unanswered");
    addQuestion("main", "always-correct");
    addQuiz("other");
    addQuestion("other", "other-question");

    addAttempt("main-partial", "main", [answer("multiple", "a"), answer("always-correct", "a")]);
    addAttempt("main-perfect", "main", [
      answer("multiple", "b", "a"),
      answer("unanswered", "a"),
      answer("always-correct", "a"),
    ]);
    addAttempt("main-extra", "main", [
      answer("multiple", "a", "b", "wrong"),
      answer("always-correct", "a"),
    ]);
    for (let i = 0; i < 6; i++) {
      addAttempt(`other-attempt-${i}`, "other", i < 2 ? [answer("other-question", "a")] : []);
    }

    expect(await loadStumbles()).toEqual([
      stumble("other-question", 6, 33),
      stumble("multiple", 3, 33),
      stumble("unanswered", 3, 33),
      stumble("always-correct", 3, 100),
    ]);
  });

  it("管理者と旧講師ロールの受験を集計から除く", async () => {
    // 旧 DB で講師ロールが残っていた場合も、受講者だけを数える。
    sqlite.exec(`INSERT INTO profiles (id, tenant_id, role, display_name, created_at)
      VALUES ('teacher', 'tenant', 'instructor', '講師', 1)`);
    addQuiz("shared");
    addQuestion("shared", "shared-question");
    addQuiz("staff-only");
    addQuestion("staff-only", "staff-question");
    addAttempt("learner-answer", "shared", [answer("shared-question", "a")]);
    addAttempt("admin-answer", "shared", [], "admin");
    addAttempt("teacher-answer", "shared", [], "teacher");
    addAttempt("staff-only-answer", "staff-only", [], "admin");

    expect(await loadStumbles()).toEqual([stumble("shared-question", 1, 100)]);
  });
});
