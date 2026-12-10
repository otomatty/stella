import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0124_article_audience";

it("0124 は記事とグループの行を残し、公開範囲の列と連鎖削除を足す", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, role, created_at) VALUES
        ('author', 'ses', '作者', 'student', 1),
        ('other', 'ses', '別の利用者', 'student', 1);
      INSERT INTO groups (id, name, share_progress, created_at, updated_at)
        VALUES ('group', 'グループ', 1, 1, 1);
      INSERT INTO articles (
        id, package_id, title, summary, key_points, body, tags, questions, content_hash,
        status, published_at, revision, created_by, created_at, updated_at
      ) VALUES
        ('a1', 'pkg-1', '題', '要約', '[]', '本文', '[]', '[]', 'hash', 'published', 10, 1, 'author', 1, 2),
        ('a2', 'pkg-2', '題2', '要約', '[]', '本文', '[]', '[]', 'hash', 'draft', NULL, 1, NULL, 1, 2);
      INSERT INTO article_progress (article_id, user_id, opened_at, passed_at, best_score)
        VALUES ('a1', 'author', 3, 4, 80);
      INSERT INTO article_quiz_attempts (id, article_id, user_id, score, passed, answers, submitted_at)
        VALUES ('attempt', 'a1', 'author', 80, 1, '[]', 4);
    `);
    const articleColumns = `
      id, package_id, title, summary, key_points, body, tags, questions, content_hash,
      status, published_at, revision, created_by, created_at, updated_at
    `;
    const articlesBefore = sqlite
      .prepare(`SELECT ${articleColumns} FROM articles ORDER BY id`)
      .all();
    const progressBefore = sqlite.prepare("SELECT * FROM article_progress").all();
    const attemptsBefore = sqlite.prepare("SELECT * FROM article_quiz_attempts").all();
    const groupBefore = sqlite
      .prepare("SELECT id, name, share_progress, share_activity FROM groups")
      .all();

    const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");
    for (const statement of migration.split("--> statement-breakpoint")) sqlite.exec(statement);

    expect(sqlite.prepare(`SELECT ${articleColumns} FROM articles ORDER BY id`).all()).toEqual(
      articlesBefore,
    );
    expect(sqlite.prepare("SELECT * FROM article_progress").all()).toEqual(progressBefore);
    expect(sqlite.prepare("SELECT * FROM article_quiz_attempts").all()).toEqual(attemptsBefore);
    expect(
      sqlite.prepare("SELECT id, name, share_progress, share_activity FROM groups").all(),
    ).toEqual(groupBefore);
    expect(
      sqlite
        .prepare(
          `SELECT id, author_id, audience, withdrawn_by, withdraw_reason, own_words_confirmed_at
           FROM articles ORDER BY id`,
        )
        .all(),
    ).toEqual([
      {
        id: "a1",
        author_id: "author",
        audience: "app",
        withdrawn_by: null,
        withdraw_reason: null,
        own_words_confirmed_at: null,
      },
      {
        id: "a2",
        author_id: null,
        audience: "app",
        withdrawn_by: null,
        withdraw_reason: null,
        own_words_confirmed_at: null,
      },
    ]);
    expect(sqlite.prepare("SELECT id, allow_articles FROM groups").all()).toEqual([
      { id: "group", allow_articles: 0 },
    ]);
    expect(
      sqlite
        .prepare(
          "SELECT name FROM sqlite_master WHERE type = 'index' AND name IN ('articles_author_idx', 'article_groups_group_idx') ORDER BY name",
        )
        .all(),
    ).toEqual([{ name: "article_groups_group_idx" }, { name: "articles_author_idx" }]);

    const setAudience = sqlite.prepare("UPDATE articles SET audience = ? WHERE id = 'a2'");
    expect(() => setAudience.run("public")).toThrow("CHECK");
    setAudience.run("groups");
    const setReason = sqlite.prepare("UPDATE articles SET withdraw_reason = ? WHERE id = 'a2'");
    expect(() => setReason.run("あ".repeat(501))).toThrow("CHECK");
    setReason.run("あ".repeat(500));
    expect(
      sqlite.prepare("SELECT audience, withdraw_reason FROM articles WHERE id = 'a2'").get(),
    ).toEqual({ audience: "groups", withdraw_reason: "あ".repeat(500) });
    expect(() => sqlite.exec("UPDATE groups SET allow_articles = 2 WHERE id = 'group'")).toThrow(
      "CHECK",
    );
    sqlite.exec(`
      INSERT INTO groups (id, name, created_at, updated_at) VALUES ('fresh', '新しい', 1, 1);
    `);
    expect(sqlite.prepare("SELECT allow_articles FROM groups WHERE id = 'fresh'").get()).toEqual({
      allow_articles: 0,
    });

    const link = sqlite.prepare("INSERT INTO article_groups (article_id, group_id) VALUES (?, ?)");
    link.run("a1", "group");
    expect(() => link.run("a1", "group")).toThrow("UNIQUE");
    expect(() => link.run("missing", "group")).toThrow("FOREIGN KEY");
    sqlite.exec(`
      INSERT INTO groups (id, name, created_at, updated_at) VALUES ('group2', '別のグループ', 1, 1);
    `);
    link.run("a1", "group2");
    link.run("a2", "group");
    sqlite.exec("DELETE FROM groups WHERE id = 'group2'");
    expect(
      sqlite
        .prepare("SELECT article_id, group_id FROM article_groups ORDER BY article_id, group_id")
        .all(),
    ).toEqual([
      { article_id: "a1", group_id: "group" },
      { article_id: "a2", group_id: "group" },
    ]);
    sqlite.exec("DELETE FROM articles WHERE id = 'a2'");
    expect(sqlite.prepare("SELECT article_id, group_id FROM article_groups").all()).toEqual([
      { article_id: "a1", group_id: "group" },
    ]);
    expect(sqlite.prepare("SELECT article_id, user_id FROM article_progress").all()).toEqual([
      { article_id: "a1", user_id: "author" },
    ]);

    sqlite.exec(`
      INSERT INTO articles (
        id, package_id, title, summary, key_points, body, questions, content_hash,
        author_id, created_by, withdrawn_by, created_at, updated_at
      ) VALUES (
        'a3', 'pkg-3', '題3', '要約', '[]', '本文', '[]', 'hash',
        'other', 'other', 'author', 1, 2
      );
    `);
    sqlite.exec("DELETE FROM profiles WHERE id = 'author'");
    expect(sqlite.prepare("SELECT id FROM articles ORDER BY id").all()).toEqual([{ id: "a3" }]);
    expect(sqlite.prepare("SELECT count(*) AS n FROM article_progress").get()).toEqual({ n: 0 });
    expect(sqlite.prepare("SELECT count(*) AS n FROM article_quiz_attempts").get()).toEqual({
      n: 0,
    });
    expect(sqlite.prepare("SELECT count(*) AS n FROM article_groups").get()).toEqual({ n: 0 });
    expect(
      sqlite
        .prepare("SELECT author_id, created_by, withdrawn_by FROM articles WHERE id = 'a3'")
        .get(),
    ).toEqual({ author_id: "other", created_by: "other", withdrawn_by: null });
    expect(sqlite.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  } finally {
    sqlite.close();
  }
});
