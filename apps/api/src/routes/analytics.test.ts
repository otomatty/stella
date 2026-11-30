import type { Analytics } from "@stella/shared/cms/types";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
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

function addAttempt(
  id: string,
  quizId: string,
  results: Record<string, boolean>,
  userId = "learner",
) {
  sqlite
    .prepare(`INSERT INTO quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, answers, submitted_at)
      VALUES (?, 'tenant', ?, ?, 0, 100, 0, '[]', 1)`)
    .run(id, quizId, userId);
  const insert =
    sqlite.prepare(`INSERT INTO quiz_attempt_results (attempt_id, quiz_id, question_id, user_id, correct)
    VALUES (?, ?, ?, ?, ?)`);
  for (const [questionId, correct] of Object.entries(results)) {
    insert.run(id, quizId, questionId, userId, Number(correct));
  }
}

function stumble(id: string, n: number, correctPct: number) {
  return { question_id: id, prompt: `設問 ${id}`, n, correct_pct: correctPct };
}

async function loadAnalytics() {
  const token = await signAccessToken(jwtSecret, "admin", "admin@example.test");
  const res = await request(app, env, "/api/analytics/tenant", { token });
  expect(res.status).toBe(200);
  const { analytics } = await json<{ analytics: Analytics }>(res);
  return analytics;
}

async function loadStumbles() {
  return (await loadAnalytics()).stumbles;
}

describe("GET /api/analytics/tenant の KPI", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-12-15T12:00:00+09:00"));
  });

  afterEach(() => vi.useRealTimers());

  it("有効な受講者数と受講者の履歴を集計し、ステージを登録者数と名前の順に返す", async () => {
    sqlite.exec(`
      INSERT INTO profiles (id, tenant_id, role, display_name, disabled, created_at) VALUES
        ('second', 'tenant', 'student', '受講者2', 0, 1),
        ('idle', 'tenant', 'student', '未登録の受講者', 0, 1),
        ('disabled', 'tenant', 'student', '無効化された受講者', 1, 1);
      UPDATE stages SET title = 'Zulu' WHERE id = 'stage';
      INSERT INTO stages (id, tenant_id, slug, title, status, format, duration_hours, audience, created_at, updated_at) VALUES
        ('beta', 'tenant', 'beta', 'Beta', 'published', 2, 1, 'catalog', 1, 1),
        ('alpha', 'tenant', 'alpha', 'Alpha', 'published', 2, 1, 'catalog', 1, 1),
        ('staff', 'tenant', 'staff', 'Staff', 'published', 2, 1, 'catalog', 1, 1);
      INSERT INTO enrollments (id, tenant_id, user_id, stage_id, status, enrolled_at) VALUES
        ('e1', 'tenant', 'learner', 'stage', 'active', 1),
        ('e2', 'tenant', 'second', 'stage', 'completed', 1),
        ('e3', 'tenant', 'disabled', 'stage', 'active', 1),
        ('e4', 'tenant', 'learner', 'alpha', 'active', 1),
        ('e5', 'tenant', 'second', 'alpha', 'expired', 1),
        ('e6', 'tenant', 'learner', 'beta', 'completed', 1),
        ('e7', 'tenant', 'disabled', 'beta', 'completed', 1),
        ('e8', 'tenant', 'admin', 'stage', 'completed', 1),
        ('e9', 'tenant', 'admin', 'staff', 'active', 1);
      INSERT INTO lesson_progress (id, tenant_id, user_id, lesson_id, watched_sec, updated_at) VALUES
        ('p1', 'tenant', 'learner', 'lesson', 3600, 1),
        ('p2', 'tenant', 'learner', 'another-lesson', 3601, 1),
        ('p3', 'tenant', 'disabled', 'lesson', 1000, 1),
        ('p4', 'tenant', 'second', 'lesson', NULL, 1),
        ('p5', 'tenant', 'admin', 'lesson', 36000, 1);
      INSERT INTO certificates
        (id, tenant_id, user_id, stage_id, cert_code, issued_at, recipient_name, stage_title, tenant_name, revoked) VALUES
        ('c1', 'tenant', 'learner', 'beta', 'c1', 1, '受講者', 'Beta', '研修', 0),
        ('c2', 'tenant', 'disabled', 'beta', 'c2', 1, '無効化された受講者', 'Beta', '研修', 0),
        ('c3', 'tenant', 'second', 'stage', 'c3', 1, '受講者2', 'Zulu', '研修', 1),
        ('c4', 'tenant', 'admin', 'stage', 'c4', 1, '管理者', 'Zulu', '研修', 0);
    `);

    expect(await loadAnalytics()).toMatchObject({
      active_learners: 1,
      total_learners: 3,
      completion_rate: 43,
      certs_total: 2,
      avg_study_hours: 0.8,
      status_breakdown: { active: 3, completed: 3, expired: 1 },
      completion_by_stage: [
        { stage_id: "stage", name: "Zulu", n: 3, pct: 33 },
        { stage_id: "alpha", name: "Alpha", n: 2, pct: 0 },
        { stage_id: "beta", name: "Beta", n: 2, pct: 100 },
      ],
    });
  });

  it.each(["2026-12-15T03:00:00Z", "2026-11-30T15:00:00Z"])(
    "現在時刻 %s で登録と修了証を日本時間の月初で区切る",
    async (now) => {
      vi.setSystemTime(new Date(now));
      const december = Date.parse("2026-11-30T15:30:00Z");
      const november = Date.parse("2026-11-30T14:30:00Z");
      sqlite.exec(`
        INSERT INTO profiles (id, tenant_id, role, display_name, created_at)
          VALUES ('second', 'tenant', 'student', '受講者2', 1);
      `);
      sqlite
        .prepare(`INSERT INTO enrollments (id, tenant_id, user_id, stage_id, enrolled_at) VALUES
          ('dec', 'tenant', 'learner', 'stage', ?),
          ('nov', 'tenant', 'second', 'stage', ?),
          ('staff', 'tenant', 'admin', 'stage', ?)`)
        .run(december, november, december);
      sqlite
        .prepare(`INSERT INTO certificates
          (id, tenant_id, user_id, stage_id, cert_code, issued_at, recipient_name, stage_title, tenant_name) VALUES
          ('dec', 'tenant', 'learner', 'stage', 'dec', ?, '受講者', '小テスト', '研修'),
          ('nov', 'tenant', 'second', 'stage', 'nov', ?, '受講者2', '小テスト', '研修'),
          ('staff', 'tenant', 'admin', 'stage', 'staff', ?, '管理者', '小テスト', '研修')`)
        .run(december, november, december);

      const analytics = await loadAnalytics();
      expect(analytics).toMatchObject({
        new_enrollments_this_month: 1,
        new_enrollments_prev_month: 1,
        certs_this_month: 1,
        certs_total: 2,
        generated_at: new Date(now).toISOString(),
      });
      expect(analytics.enrollment_trend).toHaveLength(12);
      expect(analytics.enrollment_trend[0]).toEqual({ month: "2026-01", label: "1月", count: 0 });
      expect(analytics.enrollment_trend.slice(-2)).toEqual([
        { month: "2026-11", label: "11月", count: 1 },
        { month: "2026-12", label: "12月", count: 1 },
      ]);
    },
  );

  it("日本時間の 1 月には前年 2 月から当年 1 月までの登録推移を返す", async () => {
    vi.setSystemTime(new Date("2027-01-01T00:00:00+09:00"));

    const { enrollment_trend } = await loadAnalytics();
    expect(enrollment_trend).toEqual([
      ...Array.from({ length: 11 }, (_, i) => ({
        month: `2026-${String(i + 2).padStart(2, "0")}`,
        label: `${i + 2}月`,
        count: 0,
      })),
      { month: "2027-01", label: "1月", count: 0 },
    ]);
  });

  it("受講データが無いときは 0、空配列、件数 0 の 12 か月分の推移を返す", async () => {
    sqlite.exec("DELETE FROM profiles WHERE id = 'learner'");

    expect(await loadAnalytics()).toEqual({
      active_learners: 0,
      total_learners: 0,
      completion_rate: 0,
      certs_this_month: 0,
      certs_total: 0,
      avg_study_hours: 0,
      new_enrollments_this_month: 0,
      new_enrollments_prev_month: 0,
      enrollment_trend: Array.from({ length: 12 }, (_, i) => ({
        month: `2026-${String(i + 1).padStart(2, "0")}`,
        label: `${i + 1}月`,
        count: 0,
      })),
      completion_by_stage: [],
      stumbles: [],
      status_breakdown: { active: 0, completed: 0, expired: 0 },
      generated_at: "2026-12-15T03:00:00.000Z",
    });
  });
});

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
        addAttempt(id, id, { [id]: true });
      }

      addQuiz("long");
      const questions = Array.from({ length: 160 - shortQuizzes }, (_, i) => `long-${i}`);
      for (const id of questions) addQuestion("long", id);
      for (let attempt = 0; attempt < 10; attempt++) {
        const results = Object.fromEntries(questions.map((id, i) => [id, attempt < i]));
        addAttempt(`long-attempt-${attempt}`, "long", results);
      }

      expect(await loadStumbles()).toEqual(
        Array.from({ length: 8 }, (_, i) => stumble(`long-${i}`, 10, i * 10)),
      );
    },
  );

  it("複数選択と未回答の正誤も集計し、同じ正答率なら受験数の多い順、同数なら設問 ID 順に返す", async () => {
    addQuiz("main");
    addQuestion("main", "unanswered");
    addQuestion("main", "multiple", "multiple");
    addQuestion("main", "always-correct");
    addQuiz("other");
    addQuestion("other", "other-question");

    addAttempt("main-partial", "main", {
      multiple: false,
      unanswered: false,
      "always-correct": true,
    });
    addAttempt("main-perfect", "main", {
      multiple: true,
      unanswered: true,
      "always-correct": true,
    });
    addAttempt("main-extra", "main", {
      multiple: false,
      unanswered: false,
      "always-correct": true,
    });
    for (let i = 0; i < 6; i++) {
      addAttempt(`other-attempt-${i}`, "other", { "other-question": i < 2 });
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
    addAttempt("learner-answer", "shared", { "shared-question": true });
    addAttempt("admin-answer", "shared", { "shared-question": false }, "admin");
    addAttempt("teacher-answer", "shared", { "shared-question": false }, "teacher");
    addAttempt("staff-only-answer", "staff-only", { "staff-question": false }, "admin");

    expect(await loadStumbles()).toEqual([stumble("shared-question", 1, 100)]);
  });

  it("教材の正解を変更しても採点時の正誤を集計し、12.5% を 13% に丸める", async () => {
    addQuiz("quiz");
    addQuestion("quiz", "question");
    for (let i = 0; i < 8; i++) {
      addAttempt(`attempt-${i}`, "quiz", { question: i === 0 });
      const answers = [
        {
          question_id: "question",
          selected_option_ids: [i === 0 ? "question-a" : "question-wrong"],
        },
      ];
      sqlite
        .prepare("UPDATE quiz_attempts SET answers = ? WHERE id = ?")
        .run(JSON.stringify(answers), `attempt-${i}`);
    }

    const expected = [stumble("question", 8, Math.round((1 * 100) / 8))];
    expect(await loadStumbles()).toEqual(expected);
    sqlite.exec(
      "UPDATE quiz_options SET is_correct = 1 - is_correct WHERE question_id = 'question'",
    );
    expect(await loadStumbles()).toEqual(expected);
  });
});
