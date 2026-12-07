import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0119_books";

it("0119 は既存のクイズと復習を保ち、本の一意性と連鎖削除を強制する", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, role, created_at) VALUES
        ('learner', 'ses', '受講者', 'student', 1),
        ('owner', 'ses', '本の利用者', 'student', 1);
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at)
        VALUES ('stage', 'ses', 'stage', 'ステージ', 1, 1);
      INSERT INTO sections (id, stage_id, title, created_at) VALUES ('unit', 'stage', '単元', 1);
      INSERT INTO lessons (id, section_id, title, type, created_at, updated_at)
        VALUES ('lesson', 'unit', '確認クイズ', 'quiz', 1, 1);
      INSERT INTO quizzes (id, lesson_id, created_at, updated_at) VALUES ('quiz', 'lesson', 1, 1);
      INSERT INTO quiz_questions (id, quiz_id, kind, created_at, updated_at)
        VALUES ('question', 'quiz', 'single', 1, 2);
      INSERT INTO review_cards (id, tenant_id, user_id, question_id, reps, due_date, last_reviewed_at, created_at)
        VALUES ('card', 'ses', 'learner', 'question', 3, '2026-12-02', 100, 1);
    `);
    const oldTables = ["quizzes", "quiz_questions", "review_cards"];
    const oldRows = oldTables.map((table) => sqlite.prepare(`SELECT * FROM ${table}`).all());
    const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");
    for (const statement of migration.split("--> statement-breakpoint")) sqlite.exec(statement);
    expect(sqlite.prepare("SELECT id, books_enabled FROM profiles ORDER BY id").all()).toEqual([
      { id: "learner", books_enabled: 0 },
      { id: "owner", books_enabled: 0 },
    ]);

    const insertBook = sqlite.prepare(
      "INSERT INTO books (id, owner_id, package_id, title, created_at, updated_at) VALUES (?, ?, 'package', '架空の本', 1, 1)",
    );
    const insertChapter = sqlite.prepare(`
      INSERT INTO book_chapters (id, book_id, key, "order", title, key_points, summary, questions, content_hash, updated_at)
        VALUES (?, ?, 'chapter', 0, '架空の章', '[]', '要約', '[]', 'hash', 1)
    `);
    insertBook.run("book1", "learner");
    insertBook.run("book2", "owner");
    expect(() => insertBook.run("duplicate", "owner")).toThrow("UNIQUE");
    insertChapter.run("chapter1", "book1");
    insertChapter.run("chapter2", "book2");
    expect(() => insertChapter.run("duplicate", "book2")).toThrow("UNIQUE");
    sqlite.exec(`
      INSERT INTO book_chapter_progress (chapter_id, user_id, opened_at, passed_at, best_score) VALUES
        ('chapter1', 'learner', 1, 2, 70),
        ('chapter2', 'owner', 1, 2, 100);
      INSERT INTO book_quiz_attempts (id, chapter_id, user_id, score, passed, answers, submitted_at) VALUES
        ('attempt1', 'chapter1', 'learner', 70, 1, '[]', 2),
        ('attempt2', 'chapter2', 'owner', 100, 1, '[]', 2);
    `);
    const newTables = ["books", "book_chapters", "book_chapter_progress", "book_quiz_attempts"];
    const counts = () =>
      newTables.map((table) => sqlite.prepare(`SELECT count(*) AS n FROM ${table}`).get()?.n);
    expect(counts()).toEqual([2, 2, 2, 2]);
    sqlite.exec("DELETE FROM profiles WHERE id = 'owner'");
    expect(counts()).toEqual([1, 1, 1, 1]);
    sqlite.exec("DELETE FROM books WHERE id = 'book1'");
    expect(counts()).toEqual([0, 0, 0, 0]);
    expect(oldTables.map((table) => sqlite.prepare(`SELECT * FROM ${table}`).all())).toEqual(
      oldRows,
    );
    expect(sqlite.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  } finally {
    sqlite.close();
  }
});
