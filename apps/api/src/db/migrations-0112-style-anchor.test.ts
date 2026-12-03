import { describe, expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

function setup() {
  const { sqlite } = sqliteD1();
  sqlite.exec(`
    INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
    INSERT INTO profiles (id, tenant_id, display_name, role, created_at)
      VALUES ('learner', 'ses', '受講者', 'student', 1);
    INSERT INTO stages (id, tenant_id, slug, title, status, created_at, updated_at)
      VALUES ('stage', 'ses', 'stage', 'ステージ', 'published', 1, 1);
    INSERT INTO sections (id, stage_id, title, "order", created_at) VALUES ('unit', 'stage', '単元', 0, 1);
    INSERT INTO tasks (id, section_id, title, kind, pattern, skills, estimated_minutes, "order", content_hash, definition, bundle)
      VALUES ('task', 'unit', '課題', 'html', 'p', '[]', 1, 0, 'hash', '{}', '{}');
    INSERT INTO submissions (id, tenant_id, submission_mode, stage_title, assignment_title, code, submitted_at)
      VALUES ('anchor', 'ses', 'style-review', 'ステージ', '問題', '', 1);
    INSERT INTO task_problem_style_attempts (id, user_id, task_id, problem_id, content_hash, submitted_at)
      VALUES ('anchor', 'learner', 'task', 'q01', 'hash', 1);
    INSERT INTO ai_reviews (id, submission_id, tenant_id, task_id, task_content_hash, task_kind, outcome, prompt_version, threshold_version, created_at)
      VALUES ('air', 'anchor', 'ses', 'task', 'hash', 'html', 'confirmed', 'p', 't', 1);
  `);
  const count = (table: string) =>
    (sqlite.prepare(`SELECT count(*) AS n FROM ${table}`).get() as { n: number }).n;
  return { sqlite, count };
}

function expectAllGone(count: (t: string) => number) {
  expect(count("task_problem_style_attempts")).toBe(0);
  expect(count("submissions")).toBe(0);
  expect(count("ai_reviews")).toBe(0);
}

describe("0112 書き方のレビューの目印の行", () => {
  it("課題を消すと試行・目印の提出・AI レビューも消える", () => {
    const { sqlite, count } = setup();
    sqlite.exec("DELETE FROM tasks WHERE id = 'task'");
    expectAllGone(count);
    sqlite.close();
  });

  it("ステージを消しても同じく消える", () => {
    const { sqlite, count } = setup();
    sqlite.exec("DELETE FROM stages WHERE id = 'stage'");
    expectAllGone(count);
    sqlite.close();
  });

  it("プロフィールを直接消しても目印の行が残らない", () => {
    const { sqlite, count } = setup();
    sqlite.exec("DELETE FROM profiles WHERE id = 'learner'");
    expectAllGone(count);
    sqlite.close();
  });

  it("目印の提出を先に消してもエラーにならず全部消える", () => {
    const { sqlite, count } = setup();
    sqlite.exec("DELETE FROM submissions WHERE id = 'anchor'");
    expectAllGone(count);
    sqlite.close();
  });

  it("別のモードの提出は試行を消しても残る", () => {
    const { sqlite, count } = setup();
    sqlite.exec("UPDATE submissions SET submission_mode = 'other' WHERE id = 'anchor'");
    sqlite.exec("DELETE FROM task_problem_style_attempts WHERE id = 'anchor'");
    expect(count("submissions")).toBe(1);
    sqlite.close();
  });
});
