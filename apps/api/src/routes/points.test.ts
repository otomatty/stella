import type { PointsMineResponse } from "@stella/shared/points";
import { addStudyDays, studyDateStartMs } from "@stella/shared/study/activity";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { pointsRoute } from "./points.js";

const secret = "points-test-secret";
const path = "/api/points/mine";
const today = "2026-11-28";
const previousDay = "2026-11-27";
const start = studyDateStartMs(today);
const now = new Date(start + 1000);
let database: ReturnType<typeof sqliteD1>;
let app: ReturnType<typeof mountTestApp>["app"];
let env: Env;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(now);
  database = sqliteD1();
  database.sqlite.exec(`
    INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
    INSERT INTO profiles (id, tenant_id, role, display_name, created_at) VALUES
      ('learner', 'ses', 'student', '受講者', 1), ('admin', 'ses', 'admin', '管理者', 1);
    INSERT INTO stages (id, tenant_id, slug, title, status, format, created_at, updated_at)
      VALUES ('stage', 'ses', 'test-stage', 'ステージ', 'published', 2, 1, 1);
    INSERT INTO sections (id, stage_id, title, created_at) VALUES ('unit', 'stage', '単元', 1);
    INSERT INTO lessons (id, section_id, title, type, created_at, updated_at)
      VALUES ('lesson', 'unit', '知識問題', 'quiz', 1, 1);
    INSERT INTO quizzes (id, lesson_id, source, created_at, updated_at)
      VALUES ('quiz', 'lesson', 'knowledge', 1, 1);
    INSERT INTO quiz_questions (id, quiz_id, kind, prompt, created_at, updated_at)
      VALUES ('question', 'quiz', 'single', '問題', 1, 1);
    INSERT INTO review_cards (id, tenant_id, user_id, question_id, due_date, last_reviewed_at, created_at)
      VALUES ('card', 'ses', 'learner', 'question', '${today}', 1, 1);
    INSERT INTO tasks (id, section_id, title, kind, pattern, skills, estimated_minutes, "order", content_hash, definition, bundle)
      VALUES ('task', 'unit', '課題', 'basic', 'p', '{}', 10, 0, 'hash', '{}', '{}');
  `);
  env = { DB: database.binding, AUTH_JWT_SECRET: secret } as Env;
  app = mountTestApp(env, pointsRoute).app;
});

afterEach(() => {
  vi.useRealTimers();
  database.sqlite.close();
});

async function getPoints(userId = "learner") {
  const token = await signAccessToken(secret, userId, `${userId}@example.test`);
  const response = await request(app, env, path, { token });
  expect(response.status).toBe(200);
  return (await json<PointsMineResponse>(response)).points;
}

function recordLesson(day: string) {
  database.sqlite
    .prepare(
      `
      INSERT INTO study_activity (id, tenant_id, user_id, date, completed_lessons, created_at, updated_at)
        VALUES (?, 'ses', 'learner', ?, 1, 1, 1)
    `,
    )
    .run(day, day);
}

function enrollInStage() {
  database.sqlite.exec(`
    INSERT INTO enrollments (id, tenant_id, user_id, stage_id, status, enrolled_at)
      VALUES ('enrollment', 'ses', 'learner', 'stage', 'active', 1);
  `);
}

describe("GET /api/points/mine", () => {
  it("未ログインは 401", async () => {
    expect((await request(app, env, path)).status).toBe(401);
    expect(database.sqlite.prepare("SELECT * FROM point_accounts").all()).toEqual([]);
  });

  it("初回に今日の日付で口座を作り、学習日の前日までは付与しない", async () => {
    recordLesson(previousDay);
    expect(await getPoints()).toMatchObject({
      today,
      balance: 0,
      earned_total: 0,
      awarded: [],
      recent: [],
      streak: { current: 1, next_milestone: { days: 3, points: 10, days_remaining: 2 } },
    });
    expect(
      database.sqlite.prepare("SELECT user_id, started_on, created_at FROM point_accounts").all(),
    ).toEqual([{ user_id: "learner", started_on: today, created_at: now.getTime() }]);
  });

  it("385 日連続で学習している場合は次の節目まであと 5 日と返す", async () => {
    for (let offset = 0; offset < 385; offset++) {
      recordLesson(addStudyDays(today, -offset));
    }

    expect((await getPoints()).streak).toEqual({
      current: 365,
      next_milestone: { days: 390, points: 100, days_remaining: 5 },
    });
  });

  it("管理者も本人の口座を作れる", async () => {
    expect(await getPoints("admin")).toMatchObject({ today, balance: 0 });
    expect(database.sqlite.prepare("SELECT user_id FROM point_accounts").all()).toEqual([
      { user_id: "admin" },
    ]);
  });

  it("自己学習の対象外のロールは 403", async () => {
    database.sqlite.exec("UPDATE profiles SET role = 'guest' WHERE id = 'learner'");
    const token = await signAccessToken(secret, "learner", "learner@example.test");
    expect((await request(app, env, path, { token })).status).toBe(403);
    expect(database.sqlite.prepare("SELECT * FROM point_accounts").all()).toEqual([]);
  });

  it("カードが無い場合は復習ミッションを返さない", async () => {
    enrollInStage();
    database.sqlite.exec("DELETE FROM review_cards");

    expect((await getPoints()).missions.map(({ id }) => id)).toEqual(["lesson", "task"]);
  });

  it("復習対象外のカードしか無い場合は復習ミッションを返さない", async () => {
    enrollInStage();
    database.sqlite.exec("UPDATE quiz_questions SET review_eligible = 0 WHERE id = 'question'");

    expect((await getPoints()).missions.map(({ id }) => id)).toEqual(["lesson", "task"]);
  });

  it("復習対象のカードがあれば期日前でも 3 つのミッションを返す", async () => {
    enrollInStage();
    database.sqlite.exec("UPDATE review_cards SET due_date = '2026-11-29' WHERE id = 'card'");

    expect((await getPoints()).missions.map(({ id, current }) => [id, current])).toEqual([
      ["lesson", 0],
      ["review", 0],
      ["task", 0],
    ]);
  });

  it("出題できるカードが無くても、今日の解答があれば復習ミッションを返す", async () => {
    database.sqlite.exec(`
      INSERT INTO review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at)
        VALUES ('today', 'ses', 'learner', 'card', 'question', 0, ${start});
    `);

    expect((await getPoints()).missions.map(({ id, current }) => [id, current])).toEqual([
      ["lesson", 0],
      ["review", 1],
      ["task", 0],
    ]);
  });

  it("今日の復習ミッションが表示されなくても、前日の復習の達成分は付与する", async () => {
    database.sqlite.exec(`
      INSERT INTO point_accounts (user_id, started_on, created_at, updated_at)
        VALUES ('learner', '${previousDay}', 1, 1);
    `);
    const insertReview = database.sqlite.prepare(`
      INSERT INTO review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at)
        VALUES (?, 'ses', 'learner', 'card', 'question', 0, ?)
    `);
    for (let i = 0; i < 5; i++) insertReview.run(`previous-${i}`, start - 1);

    const result = await getPoints();
    expect(result.missions.map(({ id }) => id)).toEqual(["lesson", "task"]);
    expect(result.awarded).toEqual([
      {
        kind: "mission",
        ref_key: `${previousDay}:review`,
        delta: 10,
        study_date: previousDay,
        stage_id: null,
      },
    ]);
  });

  it("学習日の境界と本人の記録で判定し、台帳の差分だけを追加する", async () => {
    recordLesson(today);
    const { sqlite } = database;
    sqlite.exec(`
      INSERT INTO point_accounts (user_id, started_on, created_at, updated_at)
        VALUES ('learner', '${previousDay}', 1, 1);
      INSERT INTO point_ledger (id, user_id, kind, ref_key, delta, study_date, created_at)
        VALUES ('awarded', 'learner', 'mission', '${today}:lesson', 10, '${today}', 1);
      INSERT INTO enrollments (id, tenant_id, user_id, stage_id, status, enrolled_at, completed_at)
        VALUES ('enrollment', 'ses', 'learner', 'stage', 'completed', 1, ${start});
      INSERT INTO task_problem_results (user_id, task_id, problem_id, content_hash, path, code, sha256, source, first_passed_at, updated_at)
        VALUES ('learner', 'task', 'manual', 'hash', 'src/index.ts', '', 'sha', 'manual', ${start}, ${start}),
               ('learner', 'task', 'previous', 'hash', 'src/index.ts', '', 'sha', 'tests', ${start - 1}, ${start});
      INSERT INTO submissions (id, tenant_id, student_id, task_id, stage_title, assignment_title, code, review_source, submitted_at)
        VALUES ('manual', 'ses', 'learner', 'task', 'ステージ', '課題', '', 'manual', ${start}),
               ('other-user', 'ses', 'admin', 'task', 'ステージ', '課題', '', NULL, ${start}),
               ('legacy', 'ses', 'learner', NULL, 'ステージ', '課題', '', NULL, ${start}),
               ('learner', 'ses', 'learner', 'task', 'ステージ', '課題', '', NULL, ${start});
    `);
    const insertReview = sqlite.prepare(`
      INSERT INTO review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at)
        VALUES (?, 'ses', 'learner', 'card', 'question', 0, ?)
    `);
    insertReview.run("yesterday", start - 1);
    for (let i = 0; i < 5; i++) insertReview.run(`today-${i}`, start);
    insertReview.run("tomorrow", studyDateStartMs("2026-11-29"));

    const result = await getPoints();
    expect(result.balance).toBe(140);
    expect(result.earned_total).toBe(140);
    expect(result.missions.map(({ id, current, done }) => [id, current, done])).toEqual([
      ["lesson", 1, true],
      ["review", 5, true],
      ["task", 1, true],
    ]);
    expect(Object.keys(result).sort()).toEqual([
      "awarded",
      "balance",
      "earned_total",
      "missions",
      "recent",
      "streak",
      "today",
    ]);
    expect(result.awarded).toHaveLength(4);
    expect(result.awarded.map(({ kind, ref_key }) => [kind, ref_key]).sort()).toEqual([
      ["mission", `${previousDay}:task`],
      ["mission", `${today}:review`],
      ["mission", `${today}:task`],
      ["stage_clear", "stage"],
    ]);
    expect(result.recent).toContainEqual({
      kind: "stage_clear",
      ref_key: "stage",
      delta: 100,
      study_date: today,
      stage_id: "stage",
      stage_title: "ステージ",
      created_at: now.toISOString(),
    });
    expect(result.recent.at(-1)?.ref_key).toBe(`${today}:lesson`);
    expect(await getPoints()).toMatchObject({ balance: 140, awarded: [], recent: result.recent });
    expect(sqlite.prepare("SELECT count(*) AS n FROM point_ledger").get()).toEqual({ n: 5 });
  });

  it("復習ミッションは朝・夜の復習、夜の解き直し、特訓を数え、その場の解き直しを除く", async () => {
    const insertReview = database.sqlite.prepare(`
      INSERT INTO review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at, source)
        VALUES (?, 'ses', 'learner', 'card', 'question', 0, ?, ?)
    `);
    for (const [i, source] of [
      "daily",
      "daily",
      "relearn",
      "training",
      "retry",
      "retry",
    ].entries()) {
      insertReview.run(`review-${i}`, start, source);
    }

    const result = await getPoints();
    expect(result.missions.find((mission) => mission.id === "review")).toMatchObject({
      current: 4,
      done: false,
    });
    expect(result.balance).toBe(0);

    insertReview.run("fifth", start, "training");
    expect((await getPoints()).missions.find((mission) => mission.id === "review")).toMatchObject({
      current: 5,
      done: true,
    });
    expect((await getPoints()).balance).toBe(10);
  });

  it("付与済みのボーナスを残高・累計・履歴に含める", async () => {
    database.sqlite.exec(`
      INSERT INTO point_accounts (user_id, started_on, created_at, updated_at)
        VALUES ('learner', '${previousDay}', 1, 1);
      INSERT INTO point_ledger (id, user_id, kind, ref_key, delta, study_date, created_at)
        VALUES ('bonus', 'learner', 'daily_bonus', '${previousDay}', 20, '${previousDay}', 1);
    `);

    expect(await getPoints()).toMatchObject({
      balance: 20,
      earned_total: 20,
      awarded: [],
      recent: [{ kind: "daily_bonus", ref_key: previousDay, delta: 20, study_date: previousDay }],
    });
  });

  it("7 日の窓より前でも口座開始日以降のステージ修了を一度だけ付与する", async () => {
    const startedOn = addStudyDays(today, -8);
    const startedAt = studyDateStartMs(startedOn);
    recordLesson(startedOn);
    database.sqlite.exec(`
      INSERT INTO point_accounts (user_id, started_on, created_at, updated_at)
        VALUES ('learner', '${startedOn}', ${startedAt}, ${startedAt});
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at)
        VALUES ('before', 'ses', 'before', '口座開始前のステージ', 1, 1);
      INSERT INTO enrollments (id, tenant_id, user_id, stage_id, status, enrolled_at, completed_at)
        VALUES ('before', 'ses', 'learner', 'before', 'completed', 1, ${startedAt - 1}),
               ('eligible', 'ses', 'learner', 'stage', 'completed', 1, ${startedAt});
    `);

    expect(await getPoints()).toMatchObject({
      balance: 100,
      earned_total: 100,
      awarded: [
        {
          kind: "stage_clear",
          ref_key: "stage",
          delta: 100,
          study_date: startedOn,
          stage_id: "stage",
        },
      ],
    });
    expect(await getPoints()).toMatchObject({ balance: 100, awarded: [] });
  });

  it("付与候補が多くても 100 バインド以下の文へ分け、履歴は 20 件に絞る", async () => {
    const { sqlite } = database;
    const stage = sqlite.prepare(`
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at)
        VALUES (?, 'ses', ?, 'ステージ', 1, 1)
    `);
    const enrollment = sqlite.prepare(`
      INSERT INTO enrollments (id, tenant_id, user_id, stage_id, status, enrolled_at, completed_at)
        VALUES (?, 'ses', 'learner', ?, 'completed', 1, ?)
    `);
    for (let i = 0; i < 21; i++) {
      const id = `stage-${i}`;
      stage.run(id, id);
      enrollment.run(id, id, start);
    }

    const result = await getPoints();
    expect(result.awarded).toHaveLength(21);
    expect(result.balance).toBe(2100);
    expect(result.recent).toHaveLength(20);
  });
});
