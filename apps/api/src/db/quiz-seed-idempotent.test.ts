/**
 * 教材 seed を 2 回流しても復習カードが残ることと、
 * クイズの子表を外部キー列で消す計画が全表スキャンにならないこと。
 *
 * 設問の delete は quiz_options と review_cards へ cascade する。索引が無いと
 * 子表を全走査し、毎回 delete → insert だとカードも消える。
 */

import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { closeSync, mkdtempSync, openSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { beforeAll, describe, expect, it } from "vitest";

import { splitSqlStatements } from "../../scripts/lib/d1-remote.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { getDb } from "./client.js";
import { tasksRoute } from "../routes/tasks.js";
import { quizRoute } from "../routes/quiz.js";
import { srsRoute } from "../routes/srs.js";
import { mountTestApp, request, json } from "../testing/route-harness.js";
import { taskCompletionCounts } from "../lib/task-completion.js";
import type { TaskBundle, TaskSummary } from "@stella/shared/tasks/catalog";

const HERE = dirname(fileURLToPath(import.meta.url));
const DRIZZLE_DIR = join(HERE, "../../drizzle");
const REPO_ROOT = join(HERE, "../../../..");

const FK_INDEXES = [
  "sections_stage_id_idx",
  "lessons_section_id_idx",
  "quizzes_lesson_id_idx",
  "quiz_questions_quiz_id_idx",
  "quiz_options_question_id_idx",
  "review_cards_question_id_idx",
  "review_logs_card_id_idx",
  "quiz_attempts_quiz_id_idx",
] as const;

interface JournalEntry {
  idx: number;
  tag: string;
}

function journalTags(): string[] {
  const journal = JSON.parse(readFileSync(join(DRIZZLE_DIR, "meta/_journal.json"), "utf8")) as {
    entries: JournalEntry[];
  };
  return [...journal.entries].sort((a, b) => a.idx - b.idx).map((entry) => entry.tag);
}

function applyMigration(db: DatabaseSync, tag: string): void {
  const sql = readFileSync(join(DRIZZLE_DIR, `${tag}.sql`), "utf8");
  for (const statement of sql.split("--> statement-breakpoint")) {
    const trimmed = statement.trim();
    if (trimmed !== "") db.exec(trimmed);
  }
}

function migratedDb(): DatabaseSync {
  const db = new DatabaseSync(":memory:");
  db.exec("pragma foreign_keys = off");
  for (const tag of journalTags()) applyMigration(db, tag);
  db.exec("pragma foreign_keys = on");
  return db;
}

function planOf(db: DatabaseSync, sql: string): string {
  const rows = db.prepare(`explain query plan ${sql}`).all() as { detail: string }[];
  return rows.map((row) => row.detail).join("\n");
}

function applyScript(db: DatabaseSync, sql: string): void {
  for (const statement of splitSqlStatements(sql)) {
    try {
      db.exec(statement);
    } catch (error) {
      const preview = statement.slice(0, 180).replaceAll(/\s+/g, " ");
      const message = error instanceof Error ? error.message : String(error);
      throw new Error(`${message}\n${preview}`, { cause: error });
    }
  }
}

function loadContentSeedSql(): string {
  const dir = mkdtempSync(join(tmpdir(), "stella-quiz-seed-"));
  const file = join(dir, "seed.sql");
  const fd = openSync(file, "w");
  try {
    execSync("bun run packages/shared/scripts/export-seed-sql.ts", {
      cwd: REPO_ROOT,
      stdio: ["ignore", fd, "inherit"],
      env: { ...process.env, DIALECT: "sqlite", CONTENT_ONLY: "1" },
    });
    return readFileSync(file, "utf8");
  } finally {
    closeSync(fd);
    rmSync(dir, { recursive: true, force: true });
  }
}

function countOf(db: DatabaseSync, table: string): number {
  const row = db.prepare(`select count(*) as n from ${table}`).get() as { n: number };
  return row.n;
}

/** Workers の SQL を実際の SQLite で実行する最小の D1 アダプター。 */
function localD1(db: DatabaseSync): D1Database {
  const prepare = (sql: string) => {
    let values: (string | number | null)[] = [];
    const query = {
      bind: (...args: (string | number | null)[]) => {
        values = args;
        return query;
      },
      raw: async () => {
        const stmt = db.prepare(sql);
        stmt.setReturnArrays(true);
        return stmt.all(...values);
      },
      all: async () => ({
        results: db.prepare(sql).all(...values),
        success: true,
        meta: { changes: Number(db.prepare("select changes() as n").get()?.n ?? 0) },
      }),
      run: async () => ({
        success: true,
        results: [],
        meta: { changes: Number(db.prepare(sql).run(...values).changes) },
      }),
    };
    return query;
  };
  return {
    prepare,
    batch: async (queries: ReturnType<typeof prepare>[]) => {
      db.exec("begin");
      try {
        const rows = [];
        for (const q of queries) rows.push(await q.all());
        db.exec("commit");
        return rows;
      } catch (err) {
        db.exec("rollback");
        throw err;
      }
    },
  } as unknown as D1Database;
}

describe("外部キーの子側に索引がある", () => {
  const db = migratedDb();

  it("子表を外部キー列で消す計画が索引を使う", () => {
    const names = db.prepare("select name from sqlite_master where type = 'index'").all() as {
      name: string;
    }[];
    const present = new Set(names.map((row) => row.name));
    for (const name of FK_INDEXES) expect(present.has(name)).toBe(true);

    const plans = [
      ["quiz_options_question_id_idx", "delete from quiz_options where question_id = 'x'"],
      ["quiz_questions_quiz_id_idx", "delete from quiz_questions where quiz_id = 'x'"],
      ["quizzes_lesson_id_idx", "delete from quizzes where lesson_id = 'x'"],
      ["lessons_section_id_idx", "delete from lessons where section_id = 'x'"],
      ["sections_stage_id_idx", "delete from sections where stage_id = 'x'"],
      ["review_cards_question_id_idx", "delete from review_cards where question_id = 'x'"],
      ["review_logs_card_id_idx", "delete from review_logs where card_id = 'x'"],
    ] as const;
    for (const [indexName, sql] of plans) {
      expect(planOf(db, sql)).toContain(indexName);
    }

    // 設問の delete は選択肢と復習カードへ cascade する。ここが全表スキャンだと seed の行読み取りが膨らむ。
    const questionPlan = planOf(db, "delete from quiz_questions where quiz_id = 'x'");
    expect(questionPlan).toContain("quiz_options_question_id_idx");
    expect(questionPlan).toContain("review_cards_question_id_idx");
    expect(questionPlan).not.toMatch(/SCAN quiz_options|SCAN review_cards/);

    const cardPlan = planOf(db, "delete from review_cards where question_id = 'x'");
    expect(cardPlan).toContain("review_logs_card_id_idx");
    expect(cardPlan).not.toMatch(/SCAN review_logs/);

    const attemptUpdate = planOf(db, "update quiz_attempts set quiz_id = 'y' where quiz_id = 'x'");
    expect(attemptUpdate).toContain("quiz_attempts_quiz_id_idx");
    expect(attemptUpdate).not.toMatch(/SCAN quiz_attempts/);
    const quizDelete = planOf(db, "delete from quizzes where lesson_id = 'x'");
    expect(quizDelete).toContain("quiz_attempts_quiz_id_idx");
    expect(quizDelete).not.toMatch(/SCAN quiz_attempts/);
  });
});

describe("教材 seed の再実行", () => {
  let seedSql = "";

  beforeAll(() => {
    seedSql = loadContentSeedSql();
  }, 120_000);

  // 全マイグレーションと全教材の seed を2回適用する結合テスト。
  // カバレッジ計測中の CI でも完走できるよう、このテストだけ上限を30秒にする。
  it("format 2 を seed し、公開API・7状態・知識問題とSRS・旧課題を通せる", async () => {
    const db = migratedDb();
    applyScript(db, seedSql);
    const tasksBefore = countOf(db, "tasks");
    expect(tasksBefore).toBeGreaterThan(0);
    db.exec(
      "insert into profiles (id, tenant_id, role, display_name, created_at) values ('u-format2', 'ses', 'student', '見本受講者', 1), ('u-unenrolled', 'ses', 'student', '未受講', 1)",
    );
    const stage = db
      .prepare(
        "select id, format, environment, duration_hours from stages where slug = 'dev-env-basics'",
      )
      .get() as { id: string; format: number; environment: string; duration_hours: number };
    expect(stage).toMatchObject({ format: 2, duration_hours: 2.5, environment: "static-web-02" });
    db.prepare(
      "insert into enrollments (id, tenant_id, user_id, stage_id, status, required, enrolled_at) values ('en-format2', 'ses', 'u-format2', ?, 'active', 0, 1)",
    ).run(stage.id);
    const env = { DB: localD1(db), AUTH_JWT_SECRET: "test-format-2-secret" } as Env;
    const { app } = mountTestApp(env, tasksRoute, quizRoute, srsRoute);
    const token = await signAccessToken(env.AUTH_JWT_SECRET ?? "", "u-format2", "test@example.com");
    const otherToken = await signAccessToken(
      env.AUTH_JWT_SECRET ?? "",
      "u-unenrolled",
      "test@example.com",
    );
    const url = `/api/tasks/for-stage/${stage.id}`;
    expect((await request(app, env, url)).status).toBe(401);
    expect((await request(app, env, url, { token: otherToken })).status).toBe(404);
    const list = await json<{ tasks: TaskSummary[] }>(await request(app, env, url, { token }));
    const taskId = "dev-env-basics/u02-first-task/q01-first-page";
    expect(list.tasks.map((task) => task.id)).toEqual([taskId]);
    const task = list.tasks.find((task) => task.id === taskId);
    expect(task).toBeDefined();
    if (!task) throw new Error(`seed した課題が一覧にありません: ${taskId}`);
    expect(list.tasks.every((task) => task.status === "not-started")).toBe(true);
    expect(JSON.stringify(list)).not.toMatch(/solution|rubric|bundle|private/);
    expect(task.lessonId).toBeNull();
    const problemLesson = db
      .prepare(
        "select l.id, l.section_id, l.type, l.problem_id from lessons l join sections s on l.section_id = s.id where l.problem_task_id = ? and s.stage_id = ?",
      )
      .get(taskId, stage.id) as {
      id: string;
      section_id: string;
      type: string;
      problem_id: string;
    };
    expect(problemLesson).toMatchObject({ type: "text", problem_id: "q01-first-page" });
    const bundleUrl = `/api/tasks/bundle?${new URLSearchParams({ taskId, extension: "0.17.0" })}`;
    expect((await request(app, env, bundleUrl, { token: otherToken })).status).toBe(404);
    const { bundle } = await json<{ bundle: TaskBundle }>(
      await request(app, env, bundleUrl, { token }),
    );
    expect(bundle.files).toHaveProperty(["src/q01-first-page.html"]);
    expect(bundle.files).not.toHaveProperty(["README.md"]);
    expect(Object.keys(bundle.files).some((path) => path.startsWith("private/"))).toBe(false);
    expect(bundle.manifest).not.toHaveProperty("review");
    expect(bundle.manifest).toMatchObject({
      problemSteps: true,
      problems: [{ id: "q01-first-page", title: "最初のページを作る" }],
    });
    const post = (body: unknown) =>
      request(app, env, "/api/tasks/local-result", {
        token,
        method: "POST",
        body: JSON.stringify(body),
      });
    const resultBody = { taskId, contentHash: bundle.contentHash };
    for (const body of ["", "{", '{"taskId":']) {
      const invalid = await request(app, env, "/api/tasks/local-result", {
        token,
        method: "POST",
        body,
      });
      expect(invalid.status).toBe(400);
      expect(await json<{ error: string }>(invalid)).toEqual({ error: "invalid JSON" });
    }
    expect(countOf(db, "task_progress")).toBe(0);
    db.exec("update enrollments set status = 'completed' where id = 'en-format2'");
    expect((await request(app, env, url, { token })).status).toBe(200);
    expect((await request(app, env, bundleUrl, { token })).status).toBe(200);
    expect((await post(resultBody)).status).toBe(404);
    expect(countOf(db, "task_progress")).toBe(0);
    db.exec("update enrollments set status = 'expired' where id = 'en-format2'");
    expect((await request(app, env, url, { token })).status).toBe(404);
    expect((await request(app, env, bundleUrl, { token })).status).toBe(404);
    expect((await post(resultBody)).status).toBe(404);
    db.exec("update enrollments set status = 'active' where id = 'en-format2'");
    expect((await post({ taskId, contentHash: "old" })).status).toBe(409);
    expect((await post({ taskId, contentHash: bundle.contentHash, status: "passed" })).status).toBe(
      200,
    );
    const local = await json<{ tasks: TaskSummary[] }>(await request(app, env, url, { token }));
    expect(local.tasks.find((task) => task.id === taskId)?.status).toBe("not-started");
    expect(
      db.prepare("select passed_runs from task_local_runs where task_id = ?").get(taskId),
    ).toEqual({ passed_runs: 1 });
    expect(countOf(db, "task_progress")).toBe(0);

    // 問題の無い課題の確認結果は、従来どおり local-passed になる。
    const legacyTaskId = "dev-env-basics/u02-first-task/q99-local-result-fixture";
    db.prepare(
      `insert into tasks (id, section_id, title, kind, pattern, skills, estimated_minutes, "order", content_hash, definition, bundle)
       select ?, section_id, '旧形式の課題の見本', kind, pattern, skills, estimated_minutes, "order", content_hash, ?, '{}'
       from tasks where id = ?`,
    ).run(legacyTaskId, JSON.stringify({ id: legacyTaskId, runner: "static-preview" }), taskId);
    expect((await post({ ...resultBody, taskId: legacyTaskId, status: "passed" })).status).toBe(
      200,
    );
    const legacy = await json<{ tasks: TaskSummary[] }>(await request(app, env, url, { token }));
    expect(legacy.tasks.find((item) => item.id === legacyTaskId)?.status).toBe("local-passed");
    expect((await taskCompletionCounts(getDb(env), stage.id, ["u-format2"])).passed.size).toBe(0);
    db.prepare("delete from tasks where id = ?").run(legacyTaskId);
    db.prepare(
      "insert into task_progress (user_id, task_id, content_hash, status, updated_at) values ('u-format2', ?, ?, 'passed', 1)",
    ).run(taskId, bundle.contentHash);
    db.exec("update enrollments set status = 'completed' where id = 'en-format2'");
    const completed = await json<{ tasks: TaskSummary[] }>(await request(app, env, url, { token }));
    expect(completed.tasks.find((task) => task.id === taskId)?.status).toBe("passed");
    expect((await request(app, env, bundleUrl, { token })).status).toBe(200);
    expect((await post(resultBody)).status).toBe(404);
    db.exec("update enrollments set status = 'active' where id = 'en-format2'");
    await post({ taskId, contentHash: bundle.contentHash });
    expect(
      (await taskCompletionCounts(getDb(env), stage.id, ["u-format2"])).passed.get("u-format2")
        ?.size,
    ).toBe(1);
    const unitQuestions = db
      .prepare(
        'select q.id, q.kind, q.skills, z.lesson_id from quiz_questions q join quizzes z on q.quiz_id = z.id join lessons l on z.lesson_id = l.id join sections s on l.section_id = s.id where s.stage_id = ? and s.id = (select section_id from lessons where id = ?) order by l."order", q."order"',
      )
      .all(stage.id, problemLesson.id) as {
      id: string;
      kind: string;
      skills: string;
      lesson_id: string;
    }[];
    // 単元に知識問題のレッスンが増えても、1 つのクイズに属する設問で受験する。
    expect(unitQuestions.length).toBeGreaterThan(0);
    const questionRows = unitQuestions.filter((q) => q.lesson_id === unitQuestions[0].lesson_id);
    expect(new Set(questionRows.map((q) => q.kind))).toEqual(
      new Set(["single", "multiple", "boolean"]),
    );
    const quiz = db
      .prepare("select id from quizzes where lesson_id = ?")
      .get(questionRows[0].lesson_id) as { id: string };
    const answers = questionRows.map((q) => ({
      question_id: q.id,
      selected_option_ids: (
        db
          .prepare("select id from quiz_options where question_id = ? and is_correct = 1")
          .all(q.id) as { id: string }[]
      ).map((o) => o.id),
    }));
    const submitQuiz = () =>
      request(app, env, `/api/quiz/${quiz.id}/attempt`, {
        token,
        method: "POST",
        body: JSON.stringify({ answers }),
      });
    const attempt = await submitQuiz();
    expect(attempt.status).toBe(200);
    expect((await json<{ result: { passed: boolean } }>(attempt)).result.passed).toBe(true);
    expect(countOf(db, "review_cards")).toBe(0);
    // 教材の設定で対象に戻したとき、同じ知識問題を復習できる。
    db.prepare("update quiz_questions set review_eligible = 1 where quiz_id = ?").run(quiz.id);
    expect((await submitQuiz()).status).toBe(200);
    expect(
      db.prepare("select count(*) as n from review_cards where user_id = 'u-format2'").get()?.n,
    ).toBe(questionRows.length);
    db.prepare("update quizzes set source = 'practice' where id = ?").run(quiz.id);
    const excluded = await json<{ review: { questions: unknown[] } }>(
      await request(app, env, "/api/srs/today", { token }),
    );
    expect(excluded.review.questions).toHaveLength(0);
    db.exec("delete from review_cards where user_id = 'u-format2'");
    expect((await submitQuiz()).status).toBe(200);
    expect(countOf(db, "review_cards")).toBe(0);
    db.prepare("update quizzes set source = 'knowledge' where id = ?").run(quiz.id);
    expect((await submitQuiz()).status).toBe(200);
    db.exec("update review_cards set due_date = '2020-01-01' where user_id = 'u-format2'");
    const today = await json<{ review: { questions: { skills: string[] }[] } }>(
      await request(app, env, "/api/srs/today", { token }),
    );
    expect(today.review.questions).toHaveLength(questionRows.length);
    expect(today.review.questions.every((q) => q.skills.length > 0)).toBe(true);
    const assignments = countOf(db, "assignments");
    expect(assignments).toBeGreaterThan(0);
    applyScript(db, seedSql);
    expect(countOf(db, "assignments")).toBe(assignments);
    expect(
      db.prepare("select status from task_progress where task_id = ?").get(taskId)?.status,
    ).toBe("passed");
    expect(countOf(db, "tasks")).toBe(tasksBefore);
    expect(db.prepare("pragma foreign_key_check").all()).toEqual([]);
    db.close();
  }, 30_000);

  it("今日の復習は受験後に更新された設問のカードを作らず、更新されていない設問だけを補完する", async () => {
    const db = migratedDb();
    try {
      applyScript(db, seedSql);
      db.exec(
        "insert into profiles (id, tenant_id, role, display_name, created_at) values ('u-backfill', 'ses', 'student', '復習受講者', 1)",
      );
      const quiz = db
        .prepare(
          `select z.id, s.stage_id from quizzes z
           join lessons l on l.id = z.lesson_id join sections s on s.id = l.section_id
           join stages st on st.id = s.stage_id
           where z.source = 'knowledge' and st.status = 'published'
           and (select count(*) from quiz_questions q where q.quiz_id = z.id) >= 3 limit 1`,
        )
        .get() as { id: string; stage_id: string };
      db.prepare(
        "insert into enrollments (id, tenant_id, user_id, stage_id, status, required, enrolled_at) values ('en-backfill', 'ses', 'u-backfill', ?, 'active', 0, 1)",
      ).run(quiz.stage_id);
      const questions = db
        .prepare('select id from quiz_questions where quiz_id = ? order by "order" limit 3')
        .all(quiz.id) as { id: string }[];
      expect(questions).toHaveLength(3);
      const [changed, unchanged, sameTime] = questions;
      const answers = questions.map((q) => ({
        question_id: q.id,
        selected_option_ids: (
          db
            .prepare("select id from quiz_options where question_id = ? and is_correct = 1")
            .all(q.id) as { id: string }[]
        ).map((o) => o.id),
      }));
      db.prepare(
        `insert into quiz_attempts (id, tenant_id, quiz_id, user_id, score, max_score, passed, answers, submitted_at)
         values ('attempt-backfill', 'ses', ?, 'u-backfill', 3, 3, 1, ?, 2000)`,
      ).run(quiz.id, JSON.stringify(answers));
      db.prepare("update quiz_questions set updated_at = 1000 where quiz_id = ?").run(quiz.id);
      db.prepare(
        "update quiz_questions set prompt = '差し替え後の設問', updated_at = 3000 where id = ?",
      ).run(changed.id);
      db.prepare("update quiz_questions set updated_at = 2000 where id = ?").run(sameTime.id);
      expect(countOf(db, "review_cards")).toBe(0);

      const env = { DB: localD1(db), AUTH_JWT_SECRET: "test-backfill-secret" } as Env;
      const { app } = mountTestApp(env, srsRoute);
      const token = await signAccessToken(
        env.AUTH_JWT_SECRET ?? "",
        "u-backfill",
        "test@example.com",
      );
      const response = await request(app, env, "/api/srs/today", { token });
      expect(response.status).toBe(200);
      const today = await json<{ review: { questions: { id: string }[] } }>(response);
      expect(today.review.questions.map((q) => q.id).sort()).toEqual(
        [unchanged.id, sameTime.id].sort(),
      );
      const cards = db
        .prepare(
          "select question_id, reps, last_reviewed_at from review_cards where user_id = 'u-backfill'",
        )
        .all();
      expect(cards).toHaveLength(2);
      expect(cards).toEqual(
        expect.arrayContaining(
          [unchanged.id, sameTime.id].map((id) => ({
            question_id: id,
            reps: 1,
            last_reviewed_at: 2000,
          })),
        ),
      );
      expect(
        db.prepare("select answers from quiz_attempts where id = 'attempt-backfill'").get(),
      ).toEqual({
        answers: JSON.stringify(answers),
      });
    } finally {
      db.close();
    }
  }, 30_000);

  it("非公開の素材の版を内容ハッシュで追記し、seed を流し直しても既存の版を書き換えない", () => {
    const db = migratedDb();
    applyScript(db, seedSql);
    const versions = () =>
      db
        .prepare(
          `select v.task_id, v.private_hash, v.files, p.files as current
           from task_private_versions v join task_private p on p.task_id = v.task_id`,
        )
        .all() as { task_id: string; private_hash: string; files: string; current: string }[];
    const seeded = versions();
    expect(seeded.length).toBeGreaterThan(0);
    for (const row of seeded) {
      // API が提出の時点で取る版と同じ式 (task_private の JSON の SHA-256)。
      expect(row.private_hash).toBe(createHash("sha256").update(row.current).digest("hex"));
      expect(row.files).toBe(row.current);
    }
    // 追記だけ: 既存の版の行は seed で上書きしない。
    db.exec("update task_private_versions set files = 'kept'");
    applyScript(db, seedSql);
    const again = versions();
    expect(again).toHaveLength(seeded.length);
    for (const row of again) expect(row.files).toBe("kept");
  }, 30_000);

  it("課題の版に、その版を配っていたときの素材の版を書き、前の版の配布物は上書きしない (#36)", () => {
    const db = migratedDb();
    applyScript(db, seedSql);
    const rows = () =>
      db
        .prepare(
          `select r.task_id, r.content_hash, r.private_hash, r.bundle, p.files as current
           from task_revisions r join tasks t on t.id = r.task_id and t.content_hash = r.content_hash
           join task_private p on p.task_id = r.task_id`,
        )
        .all() as {
        task_id: string;
        content_hash: string;
        private_hash: string | null;
        bundle: string;
        current: string;
      }[];
    const seeded = rows();
    expect(seeded.length).toBeGreaterThan(0);
    for (const row of seeded)
      expect(row.private_hash).toBe(createHash("sha256").update(row.current).digest("hex"));
    // 素材だけが変わった後の seed: 素材の版は書き直し、配った版の配布物は残す。
    db.exec("update task_revisions set private_hash = 'old', bundle = 'kept'");
    applyScript(db, seedSql);
    for (const row of rows()) {
      expect(row.private_hash).toBe(createHash("sha256").update(row.current).digest("hex"));
      expect(row.bundle).toBe("kept");
    }
  }, 30_000);

  it("復習カードと解答ログを残し、設問数も変えない", () => {
    const db = migratedDb();
    applyScript(db, seedSql);

    const questions = db
      .prepare(
        "select id, prompt, material_lesson_ids, review_eligible from quiz_questions where material_lesson_ids <> '[]' and review_eligible = 0 limit 3",
      )
      .all() as {
      id: string;
      prompt: string;
      material_lesson_ids: string;
      review_eligible: number;
    }[];
    const question = questions[0];
    const shifted = questions[1];
    const rekeyed = questions[2];
    expect(question).toBeDefined();
    expect(shifted).toBeDefined();
    expect(rekeyed).toBeDefined();
    if (question === undefined || shifted === undefined || rekeyed === undefined) return;
    const questionsBefore = countOf(db, "quiz_questions");
    const optionsBefore = countOf(db, "quiz_options");
    expect(questionsBefore).toBeGreaterThan(2);

    db.prepare(
      "insert into profiles (id, tenant_id, role, display_name, created_at) values ('u-srs', 'ses', 'student', 'SRS', 1)",
    ).run();
    const insertCard = db.prepare(
      `insert into review_cards (id, tenant_id, user_id, question_id, ease, interval_days, reps, due_date, last_reviewed_at, created_at)
       values (?, 'ses', 'u-srs', ?, 2.5, 4, 3, '2026-10-01', 1, 1)`,
    );
    insertCard.run("card-1", question.id);
    insertCard.run("card-2", shifted.id);
    insertCard.run("card-3", rekeyed.id);
    const insertLog = db.prepare(
      `insert into review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at)
       values (?, 'ses', 'u-srs', ?, ?, 1, 1)`,
    );
    insertLog.run("log-1", "card-1", question.id);
    insertLog.run("log-2", "card-2", shifted.id);
    insertLog.run("log-3", "card-3", rekeyed.id);
    const materialIds = db.prepare(
      `select l.id
       from quiz_questions q, json_each(q.material_lesson_ids) m
       join lessons l on l.id = m.value and l.type in ('slides', 'text')
       where q.id = ? order by m.key`,
    );
    expect(materialIds.all(question.id)).toEqual(
      (JSON.parse(question.material_lesson_ids) as string[]).map((id) => ({ id })),
    );
    db.prepare(
      "update quiz_questions set material_lesson_ids = '[]', review_eligible = 1, updated_at = 1 where id = ?",
    ).run(question.id);
    db.prepare("update quiz_questions set prompt = ? where id = ?").run(
      `${shifted.prompt} (moved)`,
      shifted.id,
    );
    db.prepare(
      "update quiz_options set is_correct = case is_correct when 1 then 0 else 1 end where id = (select id from quiz_options where question_id = ? limit 1)",
    ).run(rekeyed.id);

    applyScript(db, seedSql);

    expect(countOf(db, "quiz_questions")).toBe(questionsBefore);
    expect(countOf(db, "quiz_options")).toBe(optionsBefore);
    expect(db.prepare("select reps, due_date from review_cards where id = 'card-1'").get()).toEqual(
      { reps: 3, due_date: "2026-10-01" },
    );
    expect(db.prepare("select id from review_logs where id = 'log-1'").get()).toEqual({
      id: "log-1",
    });
    expect(
      db
        .prepare(
          "select material_lesson_ids, review_eligible, updated_at from quiz_questions where id = ?",
        )
        .get(question.id),
    ).toEqual({
      material_lesson_ids: question.material_lesson_ids,
      review_eligible: question.review_eligible,
      updated_at: 1,
    });
    expect(db.prepare("select prompt from quiz_questions where id = ?").get(shifted.id)).toEqual({
      prompt: shifted.prompt,
    });
    expect(db.prepare("select id from review_cards where id = 'card-2'").get()).toBeUndefined();
    expect(db.prepare("select id from review_logs where id = 'log-2'").get()).toBeUndefined();
    expect(db.prepare("select id from review_cards where id = 'card-3'").get()).toBeUndefined();
    expect(db.prepare("select id from review_logs where id = 'log-3'").get()).toBeUndefined();
  }, 180_000);
});
