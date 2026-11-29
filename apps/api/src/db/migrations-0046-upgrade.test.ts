import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { eq, getTableColumns } from "drizzle-orm";
import { getDb } from "./client.js";
import {
  auditLogs,
  certificates,
  enrollments,
  lessonProgress,
  sections,
  stages,
  studyActivity,
  type submissions,
  tenants,
} from "./schema.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { certificatesRoute } from "../routes/certificates.js";
import { lessonProgressRoute } from "../routes/lesson-progress.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";

const TAG = "0046_reviewed_code_progress";
const SQL = readFileSync(
  fileURLToPath(new URL(`../../drizzle/${TAG}.sql`, import.meta.url)),
  "utf8",
);
const OLD = new Date("2026-01-01T00:00:00Z");
const { completedAt: _completedAt, ...progressColumns } = getTableColumns(lessonProgress);

describe("0046: 既存の自己申告完了をレビュー合格に移行する (実SQLite)", () => {
  let database: ReturnType<typeof sqliteD1>;
  let env: Env;
  let db: ReturnType<typeof getDb>;
  let token: string;
  beforeEach(async () => {
    // 直前のスキーマに実データを入れ、その後で移行SQLを適用する。
    database = sqliteD1({ beforeMigration: TAG });
    env = { DB: database.binding, AUTH_JWT_SECRET: "test-secret" } as Env;
    db = getDb(env);
    await db.insert(tenants).values([
      { id: "ses", name: "テスト" },
      { id: "another", name: "別" },
    ]);
    // profiles は後の移行で列が増える (0049 の os_preference など)。スキーマから insert すると
    // 移行前の DB に無い列まで書いてしまうので、この時点の列だけで入れる。
    database.sqlite.exec(`insert into profiles (id, tenant_id, role, display_name, created_at) values
      ('learner', 'ses', 'student', '受講者', 1), ('other', 'ses', 'student', '別の受講者', 1)`);
    await db.batch([
      db
        .insert(stages)
        .values({ id: "legacy", tenantId: "ses", slug: "legacy", title: "旧ステージ" }),
      db.insert(sections).values({ id: "unit", stageId: "legacy", title: "演習" }),
    ]);
    // lessons も後の移行で列が増える (0056 の public)。この時点の列だけで入れる。
    database.sqlite.exec(`insert into lessons (id, section_id, type, title, assignment_id, created_at, updated_at) values
      ('code', 'unit', 'code', '演習', 'exercise', 1, 1), ('text', 'unit', 'text', '説明', null, 1, 1)`);
    await db.batch([
      db.insert(enrollments).values({
        tenantId: "ses",
        userId: "learner",
        stageId: "legacy",
        status: "completed",
        completedAt: OLD,
      }),
      db.insert(certificates).values({
        id: "certificate",
        tenantId: "ses",
        userId: "learner",
        stageId: "legacy",
        certCode: "FLC-2026-0000-0001",
        recipientName: "受講者",
        stageTitle: "旧ステージ",
        issuerName: "テスト",
      }),
      db.insert(studyActivity).values({
        tenantId: "ses",
        userId: "learner",
        date: "2026-01-01",
        completedLessons: 2,
        watchedSec: 30,
      }),
    ]);
    seedLessonProgress("learner", "code", true);
    seedLessonProgress("learner", "text", true);
    token = await signAccessToken("test-secret", "learner", "learner@example.com");
  });
  afterEach(() => database.sqlite.close());

  // 0046 の前後に存在する列だけで進捗を読み書きする。
  function seedLessonProgress(userId: string, lessonId: string, withDetails = false) {
    database.sqlite
      .prepare(
        `insert into lesson_progress
          (id, tenant_id, user_id, lesson_id, completed, last_page, viewed_pages, watched_sec, updated_at)
         values (?, 'ses', ?, ?, 1, ?, ?, ?, ?)`,
      )
      .run(
        crypto.randomUUID(),
        userId,
        lessonId,
        withDetails ? 3 : null,
        withDetails ? "[0,1,2,3]" : "[]",
        withDetails ? 30 : null,
        OLD.getTime(),
      );
  }

  const migrate = () => database.sqlite.exec(SQL);
  const progress = async () =>
    (
      await db
        .select(progressColumns)
        .from(lessonProgress)
        .where(eq(lessonProgress.lessonId, "code"))
    )[0];
  const enrollment = async () => (await db.select().from(enrollments))[0];
  async function pass(overrides: Partial<typeof submissions.$inferInsert> = {}) {
    const row = {
      tenantId: "ses",
      studentId: "learner",
      lessonId: "code",
      assignmentId: "exercise",
      verdict: "pass",
      ...overrides,
    };
    // 後の移行で submissions に列が増えても直前のスキーマに入れられるよう、列を明示して SQL で入れる。
    database.sqlite
      .prepare(
        `insert into submissions (id, tenant_id, student_id, lesson_id, assignment_id, stage_title,
          assignment_title, code, verdict, submitted_at) values (?, ?, ?, ?, ?, '旧ステージ', '演習', 'x', ?, ?)`,
      )
      .run(
        crypto.randomUUID(),
        row.tenantId,
        row.studentId ?? null,
        row.lessonId ?? null,
        row.assignmentId ?? null,
        row.verdict ?? null,
        Date.now(),
      );
  }

  it.each([OLD, new Date("2099-01-01T00:00:00Z")])(
    "%sの完了も再同期を待たず訂正し、同じ更新日時の再送で復活させない",
    async (updatedAt) => {
      await db.update(lessonProgress).set({ updatedAt }).where(eq(lessonProgress.lessonId, "code"));
      migrate();
      const corrected = await progress();
      expect(corrected).toMatchObject({
        completed: false,
        lastPage: 3,
        viewedPages: [0, 1, 2, 3],
        watchedSec: 30,
      });
      expect(corrected.updatedAt.getTime()).toBeGreaterThan(updatedAt.getTime());
      expect(await db.select().from(certificates)).toHaveLength(0);
      expect(await enrollment()).toMatchObject({ status: "active", completedAt: null });
      // 0046 の直後を検証したあと、現行の route は現行のスキーマで確かめる。
      const migrations = new URL("../../drizzle/", import.meta.url);
      for (const name of readdirSync(migrations)
        .filter((file) => file.endsWith(".sql") && file > `${TAG}.sql`)
        .sort()) {
        database.sqlite.exec(readFileSync(new URL(name, migrations), "utf8"));
      }
      const { app } = mountTestApp(env, lessonProgressRoute);
      const read = await request(app, env, "/api/lesson-progress", { token });
      const { rows } = await json<{ rows: { lesson_id: string; completed: boolean }[] }>(read);
      expect(rows.find((r) => r.lesson_id === "code")?.completed).toBe(false);
      const synced = await request(app, env, "/api/lesson-progress", {
        method: "POST",
        token,
        body: JSON.stringify({
          rows: [
            {
              lesson_id: "code",
              completed: true,
              last_page: 3,
              viewed_pages: [0, 1, 2, 3],
              watched_sec: 30,
              updated_at: updatedAt.toISOString(),
            },
          ],
        }),
      });
      expect(synced.status, await synced.clone().text()).toBe(200);
      expect((await progress()).completed).toBe(false);
      const certApp = mountTestApp(env, certificatesRoute).app;
      const certs = await request(certApp, env, "/api/certificates/mine", { token });
      expect(certs.status, await certs.clone().text()).toBe(200);
      expect((await json<{ rows: unknown[] }>(certs)).rows).toEqual([]);
      expect(await enrollment()).toMatchObject({ status: "active" });
      expect((await db.select().from(studyActivity))[0]).toMatchObject({
        completedLessons: 2,
        watchedSec: 30,
      });
    },
  );

  it("その受講者・テナント・レッスンの課題への合格は進捗・修了証とも残す", async () => {
    await pass();
    const before = await progress();
    migrate();
    expect(await progress()).toEqual(before);
    expect(await db.select().from(certificates)).toHaveLength(1);
    expect((await enrollment()).status).toBe("completed");
  });

  it.each([
    { assignmentId: "another-exercise" },
    { studentId: "other" },
    { tenantId: "another" },
    { verdict: "resubmit" as const },
  ])("%oは合格の根拠にしない", async (mismatch) => {
    await pass(mismatch);
    migrate();
    expect((await progress()).completed).toBe(false);
    expect(await db.select().from(certificates)).toHaveLength(0);
    expect((await enrollment()).status).toBe("active");
  });

  it.each([{ issuedBy: "teacher" }, { revoked: true }])(
    "%oの修了証は削除しない",
    async (preserved) => {
      await db.update(certificates).set(preserved);
      migrate();
      expect((await progress()).completed).toBe(false);
      expect(await db.select().from(certificates)).toHaveLength(1);
      expect((await enrollment()).status).toBe("completed");
    },
  );

  it.each([{ requireAllLessons: false, requireAssignmentPass: false }, { format: 2 }])(
    "%oなら訂正で修了条件は崩れず修了証を残す",
    async (preserved) => {
      await db.update(stages).set(preserved);
      migrate();
      expect((await progress()).completed).toBe(false);
      expect(await db.select().from(certificates)).toHaveLength(1);
      expect((await enrollment()).status).toBe("completed");
    },
  );

  it.each([
    { requireAllLessons: true, requireAssignmentPass: false },
    { requireAllLessons: false, requireAssignmentPass: true },
  ])("%oの必須条件だけでも満たさなくなる自動修了証を巻き戻す", async (required) => {
    await db.update(stages).set(required);
    migrate();
    expect(await db.select().from(certificates)).toHaveLength(0);
    expect((await enrollment()).status).toBe("active");
  });

  it("全受講者の既存行を訂正し、再適用しても学習ログや監査を増やさない", async () => {
    seedLessonProgress("other", "code");
    migrate();
    const once = await db.select(progressColumns).from(lessonProgress);
    expect(once.filter((r) => r.lessonId === "code").every((r) => !r.completed)).toBe(true);
    expect(once.find((r) => r.lessonId === "text")?.completed).toBe(true);
    const audits = await db.select().from(auditLogs);
    expect(audits).toHaveLength(1);
    expect(audits[0]).toMatchObject({
      action: "certificate_reclaim",
      targetId: "certificate",
      metadata: {
        reason: "reviewed_code_progress_backfill",
        user_id: "learner",
        stage_id: "legacy",
      },
    });
    migrate();
    expect(await db.select(progressColumns).from(lessonProgress)).toEqual(once);
    expect(await db.select().from(auditLogs)).toEqual(audits);
    expect(database.sqlite.prepare("pragma foreign_key_check").all()).toEqual([]);
  });
});
