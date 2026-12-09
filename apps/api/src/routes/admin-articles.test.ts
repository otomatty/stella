import type { AdminArticleSummary, ArticleView } from "@stella/shared/articles/article-api";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { signAccessToken } from "../lib/auth-jwt.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { adminArticlesRoute } from "./admin-articles.js";
import { articlesRoute } from "./articles.js";

const ROOT = "/api/admin/articles";
const SECRET = "admin-articles-test-secret";

const questions = Array.from({ length: 4 }, (_, index) => ({
  id: `q${index + 1}`,
  kind: "single",
  prompt: `資料はどこで探しますか (${index + 1})`,
  options: [
    { label: "目録", correct: true },
    { label: "日誌", correct: false },
  ],
  explanation: "目録には資料の一覧があります。",
}));

describe("管理者の記事 API", () => {
  let database: ReturnType<typeof sqliteD1>;
  let api: ReturnType<typeof mountTestApp>;
  let tokens: Record<string, string>;

  beforeEach(async () => {
    database = sqliteD1();
    database.sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, email, role, created_at) VALUES
        ('student', 'ses', '受講者', 'student@example.com', 'student', 1),
        ('admin', 'ses', '管理者', 'admin@example.com', 'admin', 1);
    `);
    api = mountTestApp({
      DB: database.binding,
      AUTH_JWT_SECRET: SECRET,
      ANTHROPIC_API_KEY: "",
      ALLOWED_ORIGINS: "",
    });
    api.app.route("/", adminArticlesRoute);
    api.app.route("/", articlesRoute);
    tokens = Object.fromEntries(
      await Promise.all(
        ["admin", "student"].map(async (id) => [
          id,
          await signAccessToken(SECRET, id, `${id}@example.com`),
        ]),
      ),
    );
  });

  afterEach(() => database.sqlite.close());

  function send(path: string, method = "GET", body?: unknown, user = "admin") {
    return request(api.app, api.env, path, {
      method,
      token: tokens[user],
      body: typeof body === "string" ? body : JSON.stringify(body),
    });
  }

  /** 受講者が書いた下書きの記事を DB に直接置く。 */
  function createArticle() {
    const id = crypto.randomUUID();
    database.sqlite
      .prepare(
        `INSERT INTO articles (id, package_id, title, summary, key_points, body, tags, questions,
          content_hash, status, author_id, created_by, created_at, updated_at)
         VALUES (?, ?, '資料を整理する', '資料を見つけやすくする手順', ?, ?, '["資料"]', ?, 'hash',
          'draft', 'student', 'student', 1, 1)`,
      )
      .run(
        id,
        crypto.randomUUID(),
        JSON.stringify(["分類する", "記録する", "検索する"]),
        "## 資料の整理\n\n資料を分類して、あとから見つけられるようにします。",
        JSON.stringify(questions),
      );
    return { id, path: `${ROOT}/${id}` };
  }

  it("管理者以外の呼び出しを拒否する", async () => {
    for (const [path, method] of [
      [ROOT, "GET"],
      [`${ROOT}/id`, "PATCH"],
      [`${ROOT}/id`, "DELETE"],
    ]) {
      expect((await send(path, method, undefined, "student")).status).toBe(403);
      expect((await send(path, method, undefined, "anonymous")).status).toBe(401);
    }
  });

  it("最初の公開日時を保ち、状態変更と削除を監査ログに記録する", async () => {
    const { id, path } = createArticle();
    expect(await json(await send(ROOT))).toMatchObject([
      {
        id,
        status: "draft",
        revision: 1,
        publishedAt: null,
        learnerCount: { opened: 0, passed: 0 },
      },
    ]);
    expect((await send(path, "PATCH", { status: "unknown" })).status).toBe(400);
    const published = await json<AdminArticleSummary>(
      await send(path, "PATCH", { status: "published" }),
    );
    expect(published.status).toBe("published");
    expect(published.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    database.sqlite.prepare("UPDATE articles SET published_at = 1 WHERE id = ?").run(id);
    // 時刻を離し、取り下げ・再公開で日時が変われば検出する。
    for (const status of ["withdrawn", "draft", "published"]) {
      expect(await json(await send(path, "PATCH", { status }))).toMatchObject({
        id,
        status,
        publishedAt: new Date(1).toISOString(),
        revision: 1,
      });
    }
    expect((await send(path, "DELETE")).status).toBe(204);
    expect((await send(path, "DELETE")).status).toBe(404);
    expect(await json(await send(ROOT))).toEqual([]);
    expect(
      database.sqlite
        .prepare("SELECT action FROM audit_logs WHERE target_id = ? ORDER BY rowid")
        .all(id),
    ).toEqual([
      { action: "article_publish" },
      { action: "article_withdraw" },
      { action: "article_unpublish" },
      { action: "article_publish" },
      { action: "article_delete" },
    ]);
  });

  it("記事を公開しても、公開の通知は作らない", async () => {
    const { path } = createArticle();
    const sent = () =>
      database.sqlite
        .prepare("SELECT id FROM notifications WHERE type = 'article_published'")
        .all();

    expect((await send(path, "PATCH", { status: "withdrawn" })).status).toBe(200);
    const published = await json<AdminArticleSummary>(
      await send(path, "PATCH", { status: "published" }),
    );
    expect(published.status).toBe("published");
    expect(published.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    for (const status of ["withdrawn", "published"]) {
      expect((await send(path, "PATCH", { status })).status).toBe(200);
    }
    expect(sent()).toEqual([]);
  });

  it("受講者だけを集計し、記事の削除で進み具合と受験を消す", async () => {
    const { id, path } = createArticle();
    // 管理者も他人の記事として解く (作者の閲覧・クイズは記録しないため、作者を外す)。
    database.sqlite.prepare("UPDATE articles SET author_id = NULL WHERE id = ?").run(id);
    const publicPath = `/api/articles/${id}`;
    expect((await send(path, "PATCH", { status: "published" })).status).toBe(200);
    const view = await json<ArticleView>(await send(publicPath));
    const answers = view.questions.map(({ id: questionId }) => ({ questionId, selected: [0] }));
    for (const user of ["admin", "student"]) {
      expect(
        (await send(`${publicPath}/quiz`, "POST", { contentHash: view.contentHash, answers }, user))
          .status,
      ).toBe(200);
    }
    expect(await json(await send(ROOT))).toMatchObject([
      { learnerCount: { opened: 1, passed: 1 } },
    ]);
    expect(
      database.sqlite.prepare("SELECT user_id FROM article_progress ORDER BY user_id").all(),
    ).toEqual([{ user_id: "admin" }, { user_id: "student" }]);
    expect((await send(path, "DELETE")).status).toBe(204);
    expect(database.sqlite.prepare("SELECT id FROM article_quiz_attempts").all()).toEqual([]);
    expect(database.sqlite.prepare("SELECT user_id FROM article_progress").all()).toEqual([]);
  });
});
