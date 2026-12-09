import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { expect, it } from "vitest";
import { sqliteD1 } from "../testing/sqlite-d1.js";

const TAG = "0125_article_reports";

it("0125 は記事の行を残し、報告の表と連鎖削除を足す", () => {
  const { sqlite } = sqliteD1({ beforeMigration: TAG });
  try {
    sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, role, created_at) VALUES
        ('author', 'ses', '作者', 'student', 1),
        ('r1', 'ses', '読者1', 'student', 1),
        ('r2', 'ses', '読者2', 'student', 1);
      INSERT INTO articles (
        id, package_id, title, summary, key_points, body, tags, questions, content_hash,
        status, published_at, revision, author_id, created_at, updated_at
      ) VALUES
        ('a1', 'pkg-1', '題', '要約', '[]', '本文', '[]', '[]', 'hash', 'published', 10, 1, 'author', 1, 2),
        ('a2', 'pkg-2', '題2', '要約', '[]', '本文', '[]', '[]', 'hash', 'published', 10, 1, 'author', 1, 2);
    `);
    const articlesBefore = sqlite.prepare("SELECT * FROM articles ORDER BY id").all();

    const migration = readFileSync(new URL(`../../drizzle/${TAG}.sql`, import.meta.url), "utf8");
    for (const statement of migration.split("--> statement-breakpoint")) sqlite.exec(statement);

    expect(sqlite.prepare("SELECT * FROM articles ORDER BY id").all()).toEqual(articlesBefore);
    expect(
      sqlite
        .prepare(
          "SELECT name FROM sqlite_master WHERE type = 'index' AND name IN ('article_reports_reporter_idx', 'article_reports_open_idx') ORDER BY name",
        )
        .all(),
    ).toEqual([{ name: "article_reports_open_idx" }, { name: "article_reports_reporter_idx" }]);

    const report = sqlite.prepare(
      "INSERT INTO article_reports (article_id, reporter_id, reason, created_at) VALUES (?, ?, ?, 1)",
    );
    report.run("a1", "r1", "誤りがあります");
    expect(() => report.run("a1", "r1", "もう一度")).toThrow("UNIQUE");
    expect(() => report.run("missing", "r2", "理由")).toThrow("FOREIGN KEY");
    expect(() => report.run("a1", "missing", "理由")).toThrow("FOREIGN KEY");
    expect(() => report.run("a1", "r2", "")).toThrow("CHECK");
    expect(() => report.run("a1", "r2", "あ".repeat(501))).toThrow("CHECK");
    report.run("a1", "r2", "あ".repeat(500));
    report.run("a2", "r1", "別の記事");
    expect(
      sqlite.prepare("SELECT resolved_at FROM article_reports WHERE article_id = 'a2'").get(),
    ).toEqual({
      resolved_at: null,
    });

    // 報告者を消すと、その人の報告だけが消える。
    sqlite.exec("DELETE FROM profiles WHERE id = 'r2'");
    expect(
      sqlite
        .prepare("SELECT article_id, reporter_id FROM article_reports ORDER BY article_id")
        .all(),
    ).toEqual([
      { article_id: "a1", reporter_id: "r1" },
      { article_id: "a2", reporter_id: "r1" },
    ]);
    // 記事を消すと、その記事の報告が消える。
    sqlite.exec("DELETE FROM articles WHERE id = 'a1'");
    expect(sqlite.prepare("SELECT article_id FROM article_reports").all()).toEqual([
      { article_id: "a2" },
    ]);
    expect(sqlite.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  } finally {
    sqlite.close();
  }
});
