import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import type { Env } from "../env.js";
import { executeLessonProgressWrites } from "../lib/lesson-progress-write.js";
import { sqliteD1, sqliteNow } from "../testing/sqlite-d1.js";
import { getDb } from "./client.js";

const TAG = "0106_lesson_progress_completed_at";
const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");

it("0106 は既存の完了を保ち、進捗同期の完了への遷移だけに時刻を記録する", async () => {
  const { sqlite, binding } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      insert into tenants (id, name, created_at, updated_at) values ('ses', 'SES', 1, 1);
      insert into profiles (id, tenant_id, display_name, role, created_at)
        values ('learner', 'ses', 'Learner', 'student', 1);
      insert into lesson_progress (id, tenant_id, user_id, lesson_id, completed, updated_at)
        values ('legacy', 'ses', 'learner', 'legacy', 1, 1);
    `);
    sqlite.exec(migration);
    const read = sqlite.prepare(
      "select completed, completed_at, updated_at from lesson_progress where lesson_id = ?",
    );
    const db = getDb({ DB: binding } as Env);
    const sync = (lessonId: string, completed: boolean, updatedAtMs: number) =>
      executeLessonProgressWrites(db, "learner", [
        {
          lessonId,
          completed,
          updatedAtMs,
          lastPage: null,
          viewedPages: [],
          watchedSec: null,
          countsTowardActivity: false,
          activityDate: "1970-01-01",
        },
      ]);

    expect(read.get("legacy")).toEqual({ completed: 1, completed_at: null, updated_at: 1 });
    await sync("legacy", true, 2);
    expect(read.get("legacy")).toEqual({ completed: 1, completed_at: null, updated_at: 2 });

    const before = sqliteNow(sqlite);
    await sync("new", true, 3);
    const recorded = read.get("new")?.completed_at;
    expect(Number(recorded)).toBeGreaterThanOrEqual(before);
    expect(Number(recorded)).toBeLessThanOrEqual(sqliteNow(sqlite));

    await sync("new", true, 4);
    await sync("new", false, 3);
    expect(read.get("new")).toEqual({ completed: 1, completed_at: recorded, updated_at: 4 });
    await sync("new", false, 5);
    expect(read.get("new")).toEqual({ completed: 0, completed_at: null, updated_at: 5 });
    await sync("new", true, 6);
    expect(Number(read.get("new")?.completed_at)).toBeGreaterThanOrEqual(before);
  } finally {
    sqlite.close();
  }
});
