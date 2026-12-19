import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0126_drop_task_problem_steps";
const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");

it("0126 は task_problem_steps と索引を落とし、lessons の問題の対応とほかの表を残す", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    expect(sqlite.prepare("pragma foreign_keys").get()).toEqual({ foreign_keys: 1 });
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at)
        VALUES ('stage', 'ses', 'stage', 'ステージ', 1, 1);
      INSERT INTO sections (id, stage_id, title, created_at) VALUES ('unit', 'stage', '単元', 1);
      INSERT INTO lessons (id, section_id, title, type, "order", created_at, updated_at) VALUES
        ('video', 'unit', '動画', 'slides', 0, 1, 1),
        ('step', 'unit', '問1', 'text', 1, 1, 1);
      INSERT INTO tasks (id, section_id, title, kind, pattern, skills, estimated_minutes, "order", content_hash, definition, bundle)
        VALUES ('task', 'unit', '課題', 'basic', 'p', '{}', 10, 0, 'hash', '{}', '{}');
      UPDATE lessons SET problem_task_id = 'task', problem_id = 'q01' WHERE id = 'step';
      INSERT INTO task_problem_steps (task_id, problem_id, step_lesson_id, after_lesson_id, position)
        VALUES ('task', 'q01', 'step', 'video', 0);
    `);
    const lessons = sqlite.prepare("SELECT * FROM lessons ORDER BY id");
    const tasks = sqlite.prepare("SELECT * FROM tasks ORDER BY id");
    const otherSchema = sqlite.prepare(`
      SELECT * FROM sqlite_master
        WHERE NOT (type IN ('table', 'index') AND tbl_name = 'task_problem_steps')
        ORDER BY name
    `);
    const before = { lessons: lessons.all(), tasks: tasks.all(), schema: otherSchema.all() };

    for (const statement of migration.split("--> statement-breakpoint")) sqlite.exec(statement);

    expect(
      sqlite.prepare("SELECT name FROM sqlite_master WHERE tbl_name = 'task_problem_steps'").all(),
    ).toEqual([]);
    expect(otherSchema.all()).toEqual(before.schema);
    expect(lessons.all()).toEqual(before.lessons);
    expect(tasks.all()).toEqual(before.tasks);
    expect(
      sqlite.prepare("SELECT id, problem_task_id, problem_id FROM lessons WHERE id = 'step'").get(),
    ).toEqual({ id: "step", problem_task_id: "task", problem_id: "q01" });
    expect(sqlite.prepare("PRAGMA foreign_key_check").all()).toEqual([]);

    // 落としたあとも、レッスンと課題の削除は (CASCADE の相手が無くても) 通る。
    sqlite.exec("DELETE FROM lessons WHERE id = 'step'");
    sqlite.exec("DELETE FROM tasks WHERE id = 'task'");
    expect(sqlite.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  } finally {
    sqlite.close();
  }
});
