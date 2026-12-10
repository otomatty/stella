import type {
  AdminArticleDetail,
  AdminArticleSummary,
  ArticleView,
} from "@stella/shared/articles/article-api";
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
        ('admin', 'ses', '管理者', 'admin@example.com', 'admin', 1),
        ('r1', 'ses', '読者1', 'r1@example.com', 'student', 1),
        ('r2', 'ses', '読者2', 'r2@example.com', 'student', 1);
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
        ["admin", "student", "r1", "r2"].map(async (id) => [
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
      [`${ROOT}/id`, "GET"],
      [`${ROOT}/report-count`, "GET"],
      [`${ROOT}/id`, "PATCH"],
      [`${ROOT}/id`, "DELETE"],
    ]) {
      expect((await send(path, method, undefined, "student")).status).toBe(403);
      expect((await send(path, method, undefined, "anonymous")).status).toBe(401);
    }
  });

  function publish(id: string) {
    database.sqlite
      .prepare("UPDATE articles SET status = 'published', published_at = 5 WHERE id = ?")
      .run(id);
  }

  function report(id: string, reporter: string, reason = "誤りがあります") {
    database.sqlite
      .prepare(
        "INSERT INTO article_reports (article_id, reporter_id, reason, created_at) VALUES (?, ?, ?, ?)",
      )
      .run(id, reporter, reason, Date.now());
  }

  it("一覧は未解決の報告の多い記事を先頭に並べ、作者・公開範囲・グループ名を返す", async () => {
    database.sqlite.exec(`
      INSERT INTO groups (id, name, allow_articles, created_at, updated_at) VALUES
        ('g1', 'いろは', 1, 1, 1), ('g2', 'あいう', 1, 1, 1);
    `);
    const quiet = createArticle();
    const one = createArticle();
    const two = createArticle();
    for (const { id } of [quiet, one, two]) publish(id);
    database.sqlite.prepare("UPDATE articles SET updated_at = 100 WHERE id = ?").run(quiet.id);
    database.sqlite.prepare("UPDATE articles SET updated_at = 50 WHERE id = ?").run(one.id);
    database.sqlite.prepare("UPDATE articles SET updated_at = 10 WHERE id = ?").run(two.id);
    database.sqlite.prepare("UPDATE articles SET audience = 'groups' WHERE id = ?").run(two.id);
    database.sqlite
      .prepare("INSERT INTO article_groups (article_id, group_id) VALUES (?, 'g1'), (?, 'g2')")
      .run(two.id, two.id);
    report(one.id, "r1");
    report(two.id, "r1");
    report(two.id, "r2");
    database.sqlite
      .prepare(
        "UPDATE article_reports SET resolved_at = 9 WHERE article_id = ? AND reporter_id = 'r2'",
      )
      .run(two.id);
    const list = await json<AdminArticleSummary[]>(await send(ROOT));
    expect(list.map(({ id, openReports }) => [id, openReports])).toEqual([
      [one.id, 1],
      [two.id, 1],
      [quiet.id, 0],
    ]);
    // 同数なら更新の新しい順。
    expect(list[0]).toMatchObject({ authorName: "受講者", audience: "app", groupNames: [] });
    expect(list[1]).toMatchObject({ audience: "groups", groupNames: ["あいう", "いろは"] });
    report(two.id, "admin");
    expect((await json<AdminArticleSummary[]>(await send(ROOT)))[0]?.id).toBe(two.id);
  });

  it("詳細は状態を問わず、正解つきの問題と報告の一覧を返す", async () => {
    const { id, path } = createArticle();
    expect((await send(`${ROOT}/missing`)).status).toBe(404);
    const draft = await json<AdminArticleDetail>(await send(path));
    expect(draft).toMatchObject({
      id,
      status: "draft",
      audience: "app",
      authorName: "受講者",
      withdrawReason: null,
      reports: [],
      body: expect.stringContaining("資料を分類"),
    });
    expect(draft.questions[0]?.options[0]).toEqual({ label: "目録", correct: true });
    publish(id);
    report(id, "r1", "個人情報があります");
    const detail = await json<AdminArticleDetail>(await send(path));
    expect(detail.reports).toEqual([
      {
        reason: "個人情報があります",
        createdAt: expect.stringMatching(/^\d{4}-/),
        resolvedAt: null,
        reporterName: "読者1",
      },
    ]);
  });

  it("取り下げは理由が必須で、報告を解決し、取り下げた管理者と理由を残す", async () => {
    const { id, path } = createArticle();
    // 公開中でなければ取り下げられない。
    expect((await send(path, "PATCH", { action: "withdraw", reason: "理由" })).status).toBe(409);
    expect(
      (await send(`${ROOT}/missing`, "PATCH", { action: "withdraw", reason: "理由" })).status,
    ).toBe(404);
    publish(id);
    report(id, "r1");
    for (const reason of [undefined, "", "   ", "あ".repeat(501)]) {
      expect((await send(path, "PATCH", { action: "withdraw", reason })).status).toBe(400);
    }
    // 旧来の状態変更は受け付けない。
    expect((await send(path, "PATCH", { status: "published" })).status).toBe(400);
    expect((await send(path, "PATCH", { action: "unknown" })).status).toBe(400);
    const row = await json<AdminArticleSummary>(
      await send(path, "PATCH", { action: "withdraw", reason: " 個人情報を含むため " }),
    );
    expect(row).toMatchObject({ status: "withdrawn", openReports: 0, revision: 2 });
    expect(
      database.sqlite
        .prepare("SELECT status, withdrawn_by, withdraw_reason FROM articles WHERE id = ?")
        .get(id),
    ).toEqual({
      status: "withdrawn",
      withdrawn_by: "admin",
      withdraw_reason: "個人情報を含むため",
    });
    expect(
      database.sqlite
        .prepare("SELECT resolved_at FROM article_reports WHERE article_id = ?")
        .get(id),
    ).toEqual({ resolved_at: expect.any(Number) });
    // 2 回目は公開中でないので 409。
    expect((await send(path, "PATCH", { action: "withdraw", reason: "再度" })).status).toBe(409);
    const audit = database.sqlite
      .prepare("SELECT action, metadata FROM audit_logs WHERE target_id = ?")
      .all(id) as { action: string; metadata: string }[];
    expect(audit.map((entry) => entry.action)).toEqual(["article_withdraw"]);
    expect(audit[0]?.metadata).not.toContain("個人情報");
    expect(JSON.parse(audit[0]?.metadata ?? "{}")).toEqual({ reasonLength: 9 });
    // 作者の古い画面 (版 1) は 409。読み込み直した版 2 でも再公開は 403。
    expect(
      (
        await send(
          `/api/articles/${id}`,
          "PATCH",
          { revision: 1, status: "published", ownWords: true },
          "student",
        )
      ).status,
    ).toBe(409);
    const response = await send(
      `/api/articles/${id}`,
      "PATCH",
      { revision: 2, status: "published", ownWords: true },
      "student",
    );
    expect(response.status).toBe(403);
  });

  it("問題なしとして閉じると、記事は公開のまま報告だけが解決済みになる", async () => {
    const { id, path } = createArticle();
    publish(id);
    report(id, "r1");
    expect(await json(await send(`${ROOT}/report-count`))).toEqual({ count: 1 });
    expect((await send(`${ROOT}/missing`, "PATCH", { action: "resolve" })).status).toBe(404);
    expect(await json(await send(path, "PATCH", { action: "resolve" }))).toMatchObject({
      status: "published",
      openReports: 0,
    });
    expect(await json(await send(`${ROOT}/report-count`))).toEqual({ count: 0 });
    expect(
      database.sqlite.prepare("SELECT action FROM audit_logs WHERE target_id = ?").all(id),
    ).toEqual([{ action: "article_reports_resolve" }]);
    // 解決済みでも、同じ人は同じ記事をもう一度報告できない。
    const again = await send(`/api/articles/${id}/report`, "POST", { reason: "再度" }, "r1");
    expect(again.status).toBe(409);
  });

  it("読者の報告は、読める記事を作者以外が 1 人 1 回だけ送れる", async () => {
    const { id } = createArticle();
    const path = `/api/articles/${id}/report`;
    // 下書きは読めないので 404。
    expect((await send(path, "POST", { reason: "誤り" }, "r1")).status).toBe(404);
    publish(id);
    // 作者は自分の記事を報告できない。
    expect((await send(path, "POST", { reason: "誤り" }, "student")).status).toBe(404);
    for (const reason of [undefined, 3, "", "  ", "あ".repeat(501)]) {
      expect((await send(path, "POST", { reason }, "r1")).status).toBe(400);
    }
    expect(
      (await json<ArticleView>(await send(`/api/articles/${id}`, "GET", undefined, "r1"))).reported,
    ).toBe(false);
    const sent = await send(path, "POST", { reason: " 事実の誤りがあります " }, "r1");
    expect(sent.status).toBe(201);
    expect(await json(sent)).toEqual({ ok: true });
    expect(
      database.sqlite.prepare("SELECT reporter_id, reason FROM article_reports").all(),
    ).toEqual([{ reporter_id: "r1", reason: "事実の誤りがあります" }]);
    const second = await send(path, "POST", { reason: "もう一度" }, "r1");
    expect(second.status).toBe(409);
    expect(await json(second)).toEqual({ error: "この記事はすでに報告しています" });
    expect(
      (await json<ArticleView>(await send(`/api/articles/${id}`, "GET", undefined, "r1"))).reported,
    ).toBe(true);
    expect(
      (await json<ArticleView>(await send(`/api/articles/${id}`, "GET", undefined, "r2"))).reported,
    ).toBe(false);
    expect((await send(path, "POST", { reason: "500" }, "r2")).status).toBe(201);
    expect((await send(path, "POST", { reason: "あ".repeat(500) }, "admin")).status).toBe(201);
    // 取り下げた記事は読めないので、作者ではない読者の報告も 404。
    database.sqlite.prepare("UPDATE articles SET status = 'withdrawn' WHERE id = ?").run(id);
    expect((await send(path, "POST", { reason: "誤り" }, "r1")).status).toBe(404);
  });

  it("report-count は未解決の報告のある記事の数を返す", async () => {
    const a = createArticle();
    const b = createArticle();
    publish(a.id);
    publish(b.id);
    report(a.id, "r1");
    report(a.id, "r2");
    report(b.id, "r1");
    expect(await json(await send(`${ROOT}/report-count`))).toEqual({ count: 2 });
    await send(a.path, "PATCH", { action: "resolve" });
    expect(await json(await send(`${ROOT}/report-count`))).toEqual({ count: 1 });
  });

  it("管理者は記事を削除でき、報告も消える。削除は監査ログに残る", async () => {
    const { id, path } = createArticle();
    publish(id);
    report(id, "r1");
    expect((await send(path, "DELETE")).status).toBe(204);
    expect((await send(path, "DELETE")).status).toBe(404);
    expect(await json(await send(ROOT))).toEqual([]);
    expect(database.sqlite.prepare("SELECT * FROM article_reports").all()).toEqual([]);
    expect(
      database.sqlite.prepare("SELECT action FROM audit_logs WHERE target_id = ?").all(id),
    ).toEqual([{ action: "article_delete" }]);
  });

  it("記事の公開では通知を作らない", async () => {
    const { id } = createArticle();
    const published = await send(
      `/api/articles/${id}`,
      "PATCH",
      { revision: 1, status: "published", ownWords: true },
      "student",
    );
    expect(published.status).toBe(200);
    expect(
      database.sqlite
        .prepare("SELECT id FROM notifications WHERE type = 'article_published'")
        .all(),
    ).toEqual([]);
  });

  it("受講者だけを集計し、記事の削除で進み具合と受験を消す", async () => {
    const { id, path } = createArticle();
    // 管理者も他人の記事として解く (作者の閲覧・クイズは記録しないため、作者を外す)。
    database.sqlite.prepare("UPDATE articles SET author_id = NULL WHERE id = ?").run(id);
    const publicPath = `/api/articles/${id}`;
    publish(id);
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
