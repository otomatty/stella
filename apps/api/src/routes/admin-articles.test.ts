import type {
  AdminArticleSummary,
  ArticleImportPreview,
  ArticleView,
} from "@stella/shared/articles/article-api";
import {
  ARTICLE_PACKAGE_LIMITS,
  type ArticlePackage,
} from "@stella/shared/articles/article-package";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { signAccessToken } from "../lib/auth-jwt.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { adminArticlesRoute } from "./admin-articles.js";
import { articlesRoute } from "./articles.js";

const ROOT = "/api/admin/articles";
const SECRET = "admin-articles-test-secret";

function sample(): ArticlePackage {
  return {
    format: "stella-article",
    version: 1,
    id: "a111b03f-0b32-41f0-ac3c-fba07eec5500",
    title: "資料を整理する",
    summary: "資料を見つけやすくする手順",
    keyPoints: ["分類する", "記録する", "検索する"],
    body: "## 資料の整理\n\n資料を分類して、あとから見つけられるようにします。",
    tags: ["資料"],
    questions: Array.from({ length: 4 }, (_, index) => ({
      id: `q${index + 1}`,
      kind: "single",
      prompt: `資料はどこで探しますか (${index + 1})`,
      options: [
        { label: "目録", correct: true },
        { label: "日誌", correct: false },
      ],
      explanation: "目録には資料の一覧があります。",
    })),
  };
}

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

  async function createArticle() {
    const response = await send(`${ROOT}/import`, "POST", sample());
    expect(response.status).toBe(201);
    const saved = await json<{ id: string; mode: string }>(response);
    expect(saved.mode).toBe("create");
    expect(saved.id).not.toBe(sample().id);
    return { id: saved.id, path: `${ROOT}/${saved.id}` };
  }

  it("管理者以外の呼び出しを拒否する", async () => {
    for (const [path, method] of [
      [ROOT, "GET"],
      [`${ROOT}/import`, "POST"],
      [`${ROOT}/id`, "PATCH"],
      [`${ROOT}/id`, "DELETE"],
    ]) {
      expect((await send(path, method, undefined, "student")).status).toBe(403);
      expect((await send(path, method, undefined, "anonymous")).status).toBe(401);
    }
  });

  it("壊れた JSON、不正な形式、上限を超える UTF-8 のファイルを拒否する", async () => {
    for (const invalid of ["{", { ...sample(), version: 2 }]) {
      const response = await send(`${ROOT}/import`, "POST", invalid);
      expect(response.status).toBe(400);
      expect(await json(response)).toEqual({
        error: expect.any(String),
        errors: [expect.any(String)],
      });
    }
    const tooLarge = "あ".repeat(ARTICLE_PACKAGE_LIMITS.maxBytes / 3 + 1);
    expect((await send(`${ROOT}/import?dryRun=1`, "POST", tooLarge)).status).toBe(413);
    expect(await json(await send(ROOT))).toEqual([]);
  });

  it("確認では書き込まず、更新で公開状態と本文・要点・問題の差分を返す", async () => {
    const article = sample();
    const previewPath = `${ROOT}/import?dryRun=1`;
    expect(await json<ArticleImportPreview>(await send(previewPath, "POST", article))).toEqual({
      mode: "create",
      published: false,
      title: article.title,
      questionCount: 4,
      bodyLength: article.body.length,
      warnings: [expect.any(String)],
    });
    expect(await json(await send(ROOT))).toEqual([]);

    const { id, path } = await createArticle();
    expect(await json(await send(previewPath, "POST", article))).toMatchObject({
      mode: "update",
      published: false,
      changes: {
        bodyChanged: false,
        keyPointsChanged: false,
        addedQuestions: 0,
        changedQuestions: 0,
        removedQuestions: 0,
      },
    });
    const { publishedAt } = await json<AdminArticleSummary>(
      await send(path, "PATCH", { status: "published" }),
    );
    const publicPath = `/api/articles/${id}`;
    const original = await json<ArticleView>(await send(publicPath));
    const before = await json<AdminArticleSummary[]>(await send(ROOT));
    article.body += "\n\n分類の手順を追加します。";
    article.keyPoints[0] = "用途ごとに分類する";
    article.questions[0].options.reverse();
    article.questions[1].explanation = "目録を使うと資料を検索できます。";
    article.questions[2].options[0].correct = false;
    article.questions[2].options[1].correct = true;
    article.questions[3].id = "new-question";
    expect(
      await json<ArticleImportPreview>(await send(previewPath, "POST", article)),
    ).toMatchObject({
      mode: "update",
      published: true,
      changes: {
        bodyChanged: true,
        keyPointsChanged: true,
        addedQuestions: 1,
        changedQuestions: 3,
        removedQuestions: 1,
      },
    });
    expect(await json(await send(ROOT))).toEqual(before);
    expect(await json(await send(publicPath))).toEqual(original);

    const response = await send(`${ROOT}/import`, "POST", article);
    expect(response.status).toBe(200);
    expect(await json(response)).toEqual({ id, mode: "update" });
    expect(await json(await send(ROOT))).toMatchObject([
      {
        id,
        packageId: article.id,
        status: "published",
        publishedAt,
        revision: 2,
        questionCount: 4,
      },
    ]);
    const updated = await json<ArticleView>(await send(publicPath));
    expect(updated.body).toBe(article.body);
    expect(updated.contentHash).not.toBe(original.contentHash);
    const stale = await send(`${publicPath}/quiz`, "POST", { contentHash: original.contentHash });
    expect(stale.status).toBe(409);
    expect(
      database.sqlite
        .prepare(
          "SELECT target_id, metadata FROM audit_logs WHERE action = 'article_import' ORDER BY rowid",
        )
        .all(),
    ).toEqual([
      { target_id: id, metadata: '{"mode":"create","revision":1}' },
      { target_id: id, metadata: '{"mode":"update","revision":2}' },
    ]);
  });

  it("最初の公開日時を保ち、状態変更と削除を監査ログに記録する", async () => {
    const { id, path } = await createArticle();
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
      { action: "article_import" },
      { action: "article_publish" },
      { action: "article_withdraw" },
      { action: "article_unpublish" },
      { action: "article_publish" },
      { action: "article_delete" },
    ]);
  });

  it("初めて公開したときだけ、有効な受講者へ記事の公開を 1 通ずつ知らせる", async () => {
    database.sqlite.exec(`
      INSERT INTO profiles (id, tenant_id, display_name, email, role, disabled, created_at) VALUES
        ('student2', 'ses', '受講者2', 'student2@example.com', 'student', 0, 1),
        ('gone', 'ses', '無効な受講者', 'gone@example.com', 'student', 1, 1);
    `);
    const { id, path } = await createArticle();
    const sent = () =>
      database.sqlite
        .prepare(
          "SELECT id, user_id, payload FROM notifications WHERE type = 'article_published' ORDER BY user_id",
        )
        .all() as { id: string; user_id: string; payload: string }[];

    // 公開以外の状態の変更では送らない。
    expect((await send(path, "PATCH", { status: "withdrawn" })).status).toBe(200);
    expect(sent()).toEqual([]);

    expect((await send(path, "PATCH", { status: "published" })).status).toBe(200);
    const notices = sent();
    expect(notices.map((row) => row.user_id)).toEqual(["student", "student2"]);
    expect(notices[0]?.id).toBe(`article-published:${id}:student`);
    expect(JSON.parse(notices[0]?.payload ?? "{}")).toEqual({
      article_id: id,
      title: sample().title,
    });

    // 取り下げ後の再公開と取り込み直しでは送らない。
    for (const status of ["withdrawn", "published"]) {
      expect((await send(path, "PATCH", { status })).status).toBe(200);
    }
    expect((await send(`${ROOT}/import`, "POST", sample())).status).toBe(200);
    expect(sent()).toHaveLength(2);
  });

  it("受講者だけを集計し、記事の削除で進み具合と受験を消す", async () => {
    const { id, path } = await createArticle();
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
