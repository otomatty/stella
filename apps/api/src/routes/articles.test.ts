import type {
  ArticleQuizResult,
  ArticleSummary,
  ArticleView,
} from "@stella/shared/articles/article-api";
import type { ReadingQuestion } from "@stella/shared/reading/question";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { signAccessToken } from "../lib/auth-jwt.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { articlesRoute } from "./articles.js";

const ROOT = "/api/articles";
const SECRET = "articles-test-secret";
const CONTENT_HASH = "a".repeat(64);
const EXPLANATION = "目録には資料の一覧があります。";
const questions: ReadingQuestion[] = Array.from({ length: 10 }, (_, index) => ({
  id: `q${index + 1}`,
  kind: index === 0 ? "multiple" : "single",
  prompt: `どこで資料を探せますか (${index + 1})`,
  options: [
    { label: "目録", correct: true },
    { label: "日誌", correct: false },
    { label: "棚の案内", correct: index === 0 },
  ],
  explanation: EXPLANATION,
}));

function answers(correct: number) {
  return questions.map(({ id, kind }, index) => ({
    questionId: id,
    selected: index < correct ? (kind === "multiple" ? [2, 0] : [0]) : [1],
  }));
}

describe("受講者の記事 API", () => {
  let database: ReturnType<typeof sqliteD1>;
  let api: ReturnType<typeof mountTestApp>;
  let tokens: Record<string, string>;

  beforeEach(async () => {
    database = sqliteD1();
    database.sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, email, role, created_at, disabled) VALUES
        ('student', 'ses', '受講者', 'student@example.com', 'student', 1, 0),
        ('admin', 'ses', '管理者', 'admin@example.com', 'admin', 1, 0),
        ('disabled', 'ses', '無効な受講者', 'disabled@example.com', 'student', 1, 1);
    `);
    const insert = database.sqlite.prepare(`
      INSERT INTO articles (
        id, package_id, title, summary, key_points, body, tags, questions,
        content_hash, status, published_at, created_at, updated_at
      ) VALUES (?, ?, '記事の題', '記事の要約', '["要点"]', '記事の本文', '["資料"]', ?, ?, ?, ?, 1, 2)
    `);
    for (const [id, status, publishedAt] of [
      ["older", "published", 10],
      ["current", "published", 20],
      ["draft", "draft", null],
      ["withdrawn", "withdrawn", 30],
    ] as const) {
      insert.run(
        id,
        crypto.randomUUID(),
        JSON.stringify(questions),
        CONTENT_HASH,
        status,
        publishedAt,
      );
    }
    api = mountTestApp({
      DB: database.binding,
      AUTH_JWT_SECRET: SECRET,
      ANTHROPIC_API_KEY: "",
      ALLOWED_ORIGINS: "",
    });
    api.app.route("/", articlesRoute);
    tokens = Object.fromEntries(
      await Promise.all(
        ["student", "admin", "disabled"].map(async (id) => [
          id,
          await signAccessToken(SECRET, id, `${id}@example.com`),
        ]),
      ),
    );
  });

  afterEach(() => database.sqlite.close());

  function send(path: string, method = "GET", body?: unknown, user = "student") {
    return request(api.app, api.env, path, {
      method,
      token: tokens[user],
      body: JSON.stringify(body),
    });
  }

  function submit(correct: number) {
    return send(`${ROOT}/current/quiz`, "POST", {
      contentHash: CONTENT_HASH,
      answers: answers(correct),
    });
  }

  it("有効な利用者に公開中の記事だけを新しい順で返す", async () => {
    expect((await send(ROOT, "GET", undefined, "anonymous")).status).toBe(401);
    expect((await send(ROOT, "GET", undefined, "disabled")).status).toBe(403);
    const list = await json<ArticleSummary[]>(await send(ROOT));
    expect(list).toEqual(
      [
        ["current", 20],
        ["older", 10],
      ].map(([id, date]) => ({
        id,
        title: "記事の題",
        summary: "記事の要約",
        tags: ["資料"],
        publishedAt: new Date(date).toISOString(),
        progress: { status: "new", bestScore: null },
        isNew: false,
        authorName: null,
      })),
    );
    for (const id of ["draft", "withdrawn", "missing"]) {
      const detail = await send(`${ROOT}/${id}`);
      const quiz = await send(`${ROOT}/${id}/quiz`, "POST", {
        contentHash: CONTENT_HASH,
        answers: answers(10),
      });
      for (const response of [detail, quiz]) {
        expect(response.status).toBe(404);
        expect(await json(response)).toEqual({ error: "記事が見つかりません" });
      }
    }
    expect(database.sqlite.prepare("SELECT * FROM article_progress").all()).toEqual([]);
    expect(database.sqlite.prepare("SELECT * FROM article_quiz_attempts").all()).toEqual([]);
  });

  it("詳細では正解と解説を隠し、本人の初回の閲覧日時を保つ", async () => {
    const path = `${ROOT}/current`;
    const response = await send(path);
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    const view = await json<ArticleView>(response);
    expect(view).toMatchObject({
      contentHash: CONTENT_HASH,
      body: "記事の本文",
      keyPoints: ["要点"],
      updatedAt: new Date(2).toISOString(),
      progress: { status: "opened", bestScore: null },
    });
    expect(view.questions).toEqual(
      questions.map(({ id, prompt, kind, options }) => ({
        id,
        prompt,
        kind,
        options: options.map(({ label }) => ({ label })),
      })),
    );
    const opened = database.sqlite.prepare(
      "SELECT opened_at FROM article_progress WHERE user_id = 'student'",
    );
    expect(opened.get()?.opened_at).toBeTypeOf("number");
    database.sqlite.exec("UPDATE article_progress SET opened_at = 1");
    expect((await send(path)).status).toBe(200);
    expect(opened.get()?.opened_at).toBe(1);
    for (const [user, status] of [
      ["student", "opened"],
      ["admin", "new"],
    ]) {
      expect(await json(await send(ROOT, "GET", undefined, user))).toMatchObject([
        { id: "current", progress: { status } },
        { id: "older", progress: { status: "new" } },
      ]);
    }
  });

  it("全問を採点し、70 点で合格し、初回合格と最高点を保つ", async () => {
    expect(await json(await submit(6))).toMatchObject({
      score: 60,
      passed: false,
      passedNow: false,
    });
    const pass = await json<ArticleQuizResult>(await submit(7));
    expect(pass).toMatchObject({ score: 70, passScore: 70, passed: true, passedNow: true });
    expect(pass.results[0]).toEqual({
      questionId: "q1",
      correct: true,
      correctOptions: [0, 2],
      explanation: EXPLANATION,
    });
    database.sqlite.exec("UPDATE article_progress SET passed_at = 1");
    expect(await json(await submit(10))).toMatchObject({
      score: 100,
      passed: true,
      passedNow: false,
    });
    expect(await json(await submit(5))).toMatchObject({
      score: 50,
      passed: false,
      passedNow: false,
    });
    expect(
      database.sqlite.prepare("SELECT passed_at, best_score FROM article_progress").get(),
    ).toEqual({
      passed_at: 1,
      best_score: 100,
    });
    const attempts = database.sqlite
      .prepare("SELECT score, passed, answers FROM article_quiz_attempts ORDER BY rowid")
      .all();
    expect(attempts).toMatchObject([
      { score: 60, passed: 0 },
      { score: 70, passed: 1 },
      { score: 100, passed: 1 },
      { score: 50, passed: 0 },
    ]);
    expect(JSON.parse(String(attempts[1].answers))[0]).toEqual({
      questionId: "q1",
      selected: [2, 0],
      correct: true,
    });
    expect(await json(await send(ROOT))).toMatchObject([
      { id: "current", progress: { status: "passed", bestScore: 100 } },
      { id: "older" },
    ]);
  });

  it.each([
    { state: "進捗がまだない", openedAt: undefined },
    { state: "既存の進捗に閲覧日時がない", openedAt: null },
    { state: "既存の進捗に閲覧日時がある", openedAt: 1 },
  ])("$state とき、採点で初回の閲覧日時を記録・保持する", async ({ openedAt }) => {
    if (openedAt !== undefined) {
      database.sqlite
        .prepare("INSERT INTO article_progress (article_id, user_id, opened_at) VALUES (?, ?, ?)")
        .run("current", "student", openedAt);
    }
    const response = await submit(6);
    expect(response.status).toBe(200);
    expect(await json(response)).toMatchObject({ passed: false });
    const attempt = database.sqlite.prepare("SELECT submitted_at FROM article_quiz_attempts").get();
    expect(attempt?.submitted_at).toBeTypeOf("number");
    expect(database.sqlite.prepare("SELECT opened_at FROM article_progress").get()).toEqual({
      opened_at: openedAt ?? attempt?.submitted_at,
    });
    expect(await json(await send(ROOT))).toMatchObject([
      { id: "current", progress: { status: "opened", bestScore: 60 } },
      { id: "older", progress: { status: "new" } },
    ]);
  });

  it("記事に初めて合格した受験だけを、日別・時間帯別の学習ログの完了レッスンに足す", async () => {
    const logged = () =>
      [
        database.sqlite
          .prepare("SELECT sum(completed_lessons) AS n FROM study_activity WHERE user_id = ?")
          .get("student") as { n: number | null },
        database.sqlite
          .prepare("SELECT sum(completed_lessons) AS n FROM study_activity_hours WHERE user_id = ?")
          .get("student") as { n: number | null },
      ].map(({ n }) => n);
    expect((await submit(6)).status).toBe(200);
    expect(logged()).toEqual([null, null]);
    expect((await submit(7)).status).toBe(200);
    expect(logged()).toEqual([1, 1]);
    for (const correct of [10, 5]) expect((await submit(correct)).status).toBe(200);
    expect(logged()).toEqual([1, 1]);
  });

  it("古い版と不正な回答を拒否し、進み具合や受験を記録しない", async () => {
    const path = `${ROOT}/current/quiz`;
    const stale = await send(path, "POST", { contentHash: "old", answers: answers(10) });
    expect(stale.status).toBe(409);
    expect(await json(stale)).toEqual({ error: "記事が更新されました。開き直してください" });
    const incomplete = await send(path, "POST", {
      contentHash: CONTENT_HASH,
      answers: answers(9).slice(0, 9),
    });
    expect(incomplete.status).toBe(400);
    expect(await json(incomplete)).toEqual({ error: "すべての問題に回答してください" });
    const badOption = answers(10);
    badOption[0].selected = [99];
    for (const body of [
      { contentHash: 123, answers: answers(10) },
      { contentHash: CONTENT_HASH, answers: badOption },
    ]) {
      const invalid = await send(path, "POST", body);
      expect(invalid.status).toBe(400);
      expect(await json(invalid)).toEqual({ error: "クイズの回答を確認してください" });
    }
    expect(database.sqlite.prepare("SELECT * FROM article_progress").all()).toEqual([]);
    expect(database.sqlite.prepare("SELECT * FROM article_quiz_attempts").all()).toEqual([]);
  });

  it("未読の数は、他人の未開封で読める記事のうち、登録以降かつ 30 日以内だけを数える", async () => {
    const now = Date.now();
    const day = 24 * 60 * 60 * 1000;
    // 受講者は 10 日前の登録 (30 日より新しいので、登録日時が境界)。
    // 管理者は 100 日前の登録 (30 日が境界)。
    const createdAt = now - 10 * day;
    database.sqlite
      .prepare("UPDATE profiles SET created_at = ? WHERE id = ?")
      .run(createdAt, "student");
    database.sqlite
      .prepare("UPDATE profiles SET created_at = ? WHERE id = ?")
      .run(now - 100 * day, "admin");
    database.sqlite.exec(`
      INSERT INTO groups (id, name, allow_articles, created_at, updated_at) VALUES
        ('open-group', '記事を許可', 1, 1, 1),
        ('closed-group', '記事を不許可', 0, 1, 1),
        ('other-group', '別のグループ', 1, 1, 1);
      INSERT INTO group_members (group_id, profile_id, joined_at) VALUES
        ('open-group', 'student', 1),
        ('closed-group', 'student', 1);
    `);
    const insert = database.sqlite.prepare(`
      INSERT INTO articles (
        id, package_id, title, summary, key_points, body, tags, questions,
        content_hash, status, audience, author_id, published_at, created_at, updated_at
      ) VALUES (
        ?, ?, '記事の題', '記事の要約', '[]', '本文', '[]', '[]',
        ?, ?, ?, ?, ?, 1, 2
      )
    `);
    const cases: [string, string, string, number][] = [
      ["recent", "published", "app", now - day],
      ["mine", "published", "app", now - day],
      ["opened", "published", "app", now - day],
      ["unopened-row", "published", "app", now - day],
      ["inside-window", "published", "app", now - 29 * day],
      ["old", "published", "app", now - 31 * day],
      ["before-signup", "published", "app", createdAt - 1],
      ["at-signup", "published", "app", createdAt],
      ["group-open", "published", "groups", now - day],
      ["group-closed", "published", "groups", now - day],
      ["group-outsider", "published", "groups", now - day],
      ["draft-recent", "draft", "app", now - day],
      ["null-author", "published", "app", now - day],
    ];
    const authoredByStudent = new Set(["mine", "inside-window", "old"]);
    for (const [id, status, audience, publishedAt] of cases) {
      const authorId =
        id === "null-author" ? null : authoredByStudent.has(id) ? "student" : "admin";
      insert.run(id, `pkg-${id}`, CONTENT_HASH, status, audience, authorId, publishedAt);
    }
    database.sqlite.exec(`
      INSERT INTO article_groups (article_id, group_id) VALUES
        ('group-open', 'open-group'),
        ('group-closed', 'closed-group'),
        ('group-outsider', 'other-group');
      INSERT INTO article_progress (article_id, user_id, opened_at) VALUES
        ('opened', 'student', ${now}),
        ('unopened-row', 'student', NULL);
    `);

    const unread = await send(`${ROOT}/unread-count`);
    expect(unread.status).toBe(200);
    expect(unread.headers.get("Cache-Control")).toBe("no-store");
    expect(await json(unread)).toEqual({ count: 5 });
    expect((await send(`${ROOT}/unread-count`, "GET", undefined, "anonymous")).status).toBe(401);

    const flags = Object.fromEntries(
      (await json<ArticleSummary[]>(await send(ROOT))).map((article) => [
        article.id,
        article.isNew,
      ]),
    );
    expect(flags.recent).toBe(true);
    expect(flags["unopened-row"]).toBe(true);
    expect(flags["at-signup"]).toBe(true);
    expect(flags["group-open"]).toBe(true);
    expect(flags["null-author"]).toBe(true);
    expect(flags.mine).toBe(false);
    expect(flags["inside-window"]).toBe(false);
    expect(flags.opened).toBe(false);
    expect(flags.old).toBe(false);
    expect(flags["before-signup"]).toBe(false);
    expect(flags.current).toBe(false);
    expect(flags["group-closed"]).toBeUndefined();
    expect(flags["group-outsider"]).toBeUndefined();
    expect(flags["draft-recent"]).toBeUndefined();

    // 登録が 30 日より前の管理者は、30 日より前の他人の記事を数えない。
    const adminFlags = Object.fromEntries(
      (await json<ArticleSummary[]>(await send(ROOT, "GET", undefined, "admin"))).map((article) => [
        article.id,
        article.isNew,
      ]),
    );
    expect(await json(await send(`${ROOT}/unread-count`, "GET", undefined, "admin"))).toEqual({
      count: 3,
    });
    expect(adminFlags["inside-window"]).toBe(true);
    expect(adminFlags.mine).toBe(true);
    expect(adminFlags["null-author"]).toBe(true);
    expect(adminFlags.old).toBe(false);
    expect(adminFlags.recent).toBe(false);

    expect((await send(`${ROOT}/recent`)).status).toBe(200);
    expect(await json(await send(`${ROOT}/unread-count`))).toEqual({ count: 4 });
    const afterOpen = Object.fromEntries(
      (await json<ArticleSummary[]>(await send(ROOT))).map((article) => [
        article.id,
        article.isNew,
      ]),
    );
    expect(afterOpen.recent).toBe(false);
    expect(afterOpen["null-author"]).toBe(true);
  });

  it("採点後に記事が更新された場合も記録せず 409 を返す", async () => {
    const batch = database.binding.batch.bind(database.binding);
    vi.spyOn(database.binding, "batch").mockImplementationOnce((statements) => {
      database.sqlite.exec("UPDATE articles SET content_hash = 'new' WHERE id = 'current'");
      return batch(statements);
    });
    const response = await submit(10);
    expect(response.status).toBe(409);
    expect(await json(response)).toEqual({ error: "記事が更新されました。開き直してください" });
    expect(database.sqlite.prepare("SELECT * FROM article_progress").all()).toEqual([]);
    expect(database.sqlite.prepare("SELECT * FROM article_quiz_attempts").all()).toEqual([]);
  });
});
