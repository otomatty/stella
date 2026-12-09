import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0121_review_card_sources";

it("0121 は復習カードとログの全行・索引を保ち、出どころの制約と連鎖削除を強制する", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, role, created_at) VALUES
        ('learner', 'ses', '受講者', 'student', 1),
        ('other', 'ses', '別の受講者', 'student', 1);
      INSERT INTO stages (id, tenant_id, slug, title, created_at, updated_at)
        VALUES ('stage', 'ses', 'stage', 'ステージ', 1, 1);
      INSERT INTO sections (id, stage_id, title, created_at) VALUES ('unit', 'stage', '単元', 1);
      INSERT INTO lessons (id, section_id, title, type, created_at, updated_at)
        VALUES ('lesson', 'unit', '確認クイズ', 'quiz', 1, 1);
      INSERT INTO quizzes (id, lesson_id, created_at, updated_at) VALUES ('quiz', 'lesson', 1, 1);
      INSERT INTO quiz_questions (id, quiz_id, kind, created_at, updated_at) VALUES
        ('question1', 'quiz', 'single', 1, 2),
        ('question2', 'quiz', 'single', 1, 2);
      INSERT INTO review_cards (id, tenant_id, user_id, question_id, ease, interval_days, reps,
          due_date, last_reviewed_at, created_at, lapses, last_lapse_at, recent_outcomes,
          streak_days, last_correct_date, training_since, mastered_at)
        VALUES
          ('card1', 'ses', 'learner', 'question1', 2.1, 4, 3, '2026-12-02', 100, 1, 2, 90, '0101',
           1, '2026-12-01', 80, NULL),
          ('card2', 'ses', 'learner', 'question2', 2.5, 1, 0, '2026-12-03', 101, 2, 0, NULL, '',
           0, NULL, NULL, 95);
      INSERT INTO review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at, source)
        VALUES
          ('log1', 'ses', 'learner', 'card1', 'question1', 1, 100, 'daily'),
          ('log2', 'ses', 'learner', 'card1', 'question1', 0, 101, 'training'),
          ('log3', 'ses', 'learner', 'card2', 'question2', 1, 102, 'retry');
    `);
    const tables = ["quizzes", "quiz_questions", "review_cards", "review_logs"];
    const rowsOf = (table: string) =>
      sqlite.prepare(`SELECT * FROM ${table} ORDER BY id`).all() as Record<string, unknown>[];
    const before = Object.fromEntries(tables.map((table) => [table, rowsOf(table)]));
    const indexNames = () =>
      (
        sqlite
          .prepare(
            "SELECT name FROM sqlite_master WHERE type = 'index' AND tbl_name IN ('review_cards', 'review_logs') AND name NOT LIKE 'sqlite_%' ORDER BY name",
          )
          .all() as { name: string }[]
      ).map(({ name }) => name);
    const oldIndexes = indexNames();

    const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");
    for (const statement of migration.split("--> statement-breakpoint")) sqlite.exec(statement);

    expect(rowsOf("quizzes")).toEqual(before.quizzes);
    expect(rowsOf("quiz_questions")).toEqual(before.quiz_questions);
    expect(rowsOf("review_logs")).toEqual(before.review_logs);
    expect(rowsOf("review_cards")).toEqual(
      before.review_cards.map((row) => ({
        ...row,
        book_chapter_id: null,
        article_id: null,
        question_key: null,
      })),
    );
    expect(indexNames()).toEqual(
      [
        ...oldIndexes,
        "review_cards_user_chapter_question_uq",
        "review_cards_user_article_question_uq",
        "review_cards_book_chapter_id_idx",
        "review_cards_article_id_idx",
      ].sort(),
    );
    expect(sqlite.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
    const logForeignKeys = sqlite.prepare("PRAGMA foreign_key_list(review_logs)").all() as {
      table: string;
      on_delete: string;
    }[];
    expect(logForeignKeys.find(({ table }) => table.startsWith("review_cards"))).toMatchObject({
      table: "review_cards",
      on_delete: "CASCADE",
    });

    sqlite.exec(`
      INSERT INTO books (id, owner_id, package_id, title, created_at, updated_at)
        VALUES ('book', 'learner', 'package', '架空の本', 1, 1);
      INSERT INTO book_chapters (id, book_id, key, "order", title, key_points, summary, questions, content_hash, updated_at)
        VALUES ('chapter', 'book', 'ch', 0, '章', '[]', '要約', '[]', 'hash', 1);
      INSERT INTO articles (id, package_id, title, summary, key_points, body, tags, questions, content_hash, created_by, created_at, updated_at)
        VALUES ('article', 'pkg', '記事', '要約', '[]', '本文', '[]', '[]', 'hash', 'learner', 1, 1);
    `);
    const insert = (
      id: string,
      user: string,
      question: string | null,
      chapter: string | null,
      article: string | null,
      key: string | null,
    ) =>
      sqlite
        .prepare(
          `INSERT INTO review_cards (id, tenant_id, user_id, question_id, book_chapter_id, article_id,
             question_key, due_date, last_reviewed_at, created_at)
           VALUES (?, 'ses', ?, ?, ?, ?, ?, '2026-12-08', 1, 1)`,
        )
        .run(id, user, question, chapter, article, key);
    // CHECK: 出どころはちょうど 1 つ。
    expect(() => insert("bad1", "learner", null, null, null, null)).toThrow("CHECK");
    expect(() => insert("bad2", "learner", "question1", "chapter", null, "q1")).toThrow("CHECK");
    expect(() => insert("bad3", "learner", null, "chapter", "article", "q1")).toThrow("CHECK");
    expect(() => insert("bad4", "learner", null, "chapter", null, null)).toThrow("CHECK");
    expect(() => insert("bad5", "learner", "question1", null, null, "q1")).toThrow("CHECK");
    expect(() => insert("bad6", "learner", null, null, "article", null)).toThrow("CHECK");
    // 一意制約。
    insert("bookCard", "learner", null, "chapter", null, "q1");
    expect(() => insert("dup1", "learner", null, "chapter", null, "q1")).toThrow("UNIQUE");
    insert("articleCard", "learner", null, null, "article", "q1");
    expect(() => insert("dup2", "learner", null, null, "article", "q1")).toThrow("UNIQUE");
    expect(() => insert("dup3", "learner", "question1", null, null, null)).toThrow("UNIQUE");
    // 別の問題・別の人は並べられる。
    insert("bookCard2", "learner", null, "chapter", null, "q2");
    insert("otherCard", "other", null, "chapter", null, "q1");

    const log = sqlite.prepare(
      `INSERT INTO review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at)
       VALUES (?, 'ses', 'learner', ?, NULL, 1, 1)`,
    );
    log.run("bookLog", "bookCard");
    log.run("articleLog", "articleCard");
    const count = (table: string) =>
      (sqlite.prepare(`SELECT count(*) AS n FROM ${table}`).get() as { n: number }).n;

    // 章・記事・設問の削除でカードとログが消える。
    sqlite.exec("DELETE FROM book_chapters WHERE id = 'chapter'");
    expect(count("review_cards")).toBe(2 + 1);
    expect(count("review_logs")).toBe(3 + 1);
    sqlite.exec("DELETE FROM articles WHERE id = 'article'");
    expect(count("review_cards")).toBe(2);
    expect(count("review_logs")).toBe(3);
    sqlite.exec("DELETE FROM quiz_questions WHERE id = 'question1'");
    expect(count("review_cards")).toBe(1);
    expect(count("review_logs")).toBe(1);
    expect(sqlite.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  } finally {
    sqlite.close();
  }
});
