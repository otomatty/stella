import type {
  ArticleAudienceGroup,
  ArticleEditView,
  ArticleQuizResult,
  ArticleView,
  AuthorArticleSummary,
} from "@stella/shared/articles/article-api";
import { ARTICLE_OUTLINE_MARKER } from "@stella/shared/articles/article-package";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { signAccessToken } from "../lib/auth-jwt.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { articlesRoute } from "./articles.js";

const ROOT = "/api/articles";
const SECRET = "articles-author-test-secret";

function question(index: number) {
  return {
    id: `q${index + 1}`,
    kind: "single",
    prompt: `どこで資料を探せますか (${index + 1})`,
    options: [
      { label: "目録", correct: true },
      { label: "日誌", correct: false },
    ],
    explanation: "目録には資料の一覧があります。",
  };
}

const publishable = {
  title: "記事の題",
  summary: "記事の要約",
  keyPoints: ["要点 1", "要点 2", "要点 3"],
  body: "本文です。",
  tags: ["資料"],
  questions: [0, 1, 2].map(question),
};

describe("作者の記事 API", () => {
  let database: ReturnType<typeof sqliteD1>;
  let api: ReturnType<typeof mountTestApp>;
  let tokens: Record<string, string>;

  beforeEach(async () => {
    database = sqliteD1();
    database.sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, email, role, created_at, disabled) VALUES
        ('author', 'ses', '作者', 'author@example.com', 'student', 1, 0),
        ('reader', 'ses', '読者', 'reader@example.com', 'student', 1, 0),
        ('admin', 'ses', '管理者', 'admin@example.com', 'admin', 1, 0);
      INSERT INTO groups (id, name, allow_articles, created_at, updated_at) VALUES
        ('open', 'あいう', 1, 1, 1),
        ('open2', 'かきく', 1, 1, 1),
        ('closed', '記事オフ', 0, 1, 1),
        ('foreign', '他人の', 1, 1, 1);
      INSERT INTO group_members (group_id, profile_id, joined_at, hidden) VALUES
        ('open', 'author', 1, 1),
        ('open2', 'author', 1, 0),
        ('closed', 'author', 1, 0),
        ('foreign', 'reader', 1, 0);
    `);
    api = mountTestApp({
      DB: database.binding,
      AUTH_JWT_SECRET: SECRET,
      ANTHROPIC_API_KEY: "",
      ALLOWED_ORIGINS: "",
    });
    api.app.route("/", articlesRoute);
    tokens = Object.fromEntries(
      await Promise.all(
        ["author", "reader", "admin"].map(async (id) => [
          id,
          await signAccessToken(SECRET, id, `${id}@example.com`),
        ]),
      ),
    );
  });

  afterEach(() => database.sqlite.close());

  function send(path: string, method = "GET", body?: unknown, user = "author") {
    return request(api.app, api.env, path, {
      method,
      token: tokens[user],
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }

  async function create(content: unknown = publishable, extra: object = {}, user = "author") {
    const response = await send(ROOT, "POST", { content, ...extra }, user);
    expect(response.status).toBe(201);
    return json<{ id: string; revision: number }>(response);
  }

  function publish(id: string, revision: number, extra: object = {}, user = "author") {
    return send(
      `${ROOT}/${id}`,
      "PATCH",
      { revision, status: "published", ownWords: true, ...extra },
      user,
    );
  }

  const count = (sql: string) =>
    (database.sqlite.prepare(`SELECT count(*) AS n FROM ${sql}`).get() as { n: number }).n;

  it("作成 → 編集 → 公開 → 取り下げ → 再公開できる", async () => {
    const { id, revision } = await create({ title: "下書き" });
    expect(revision).toBe(1);
    const edit = await json<ArticleEditView>(await send(`${ROOT}/${id}/edit`));
    expect(edit).toMatchObject({
      title: "下書き",
      status: "draft",
      audience: "app",
      questions: [],
    });
    expect(edit.questions).toEqual([]);

    const saved = await send(`${ROOT}/${id}`, "PATCH", { revision: 1, content: publishable });
    expect(await json(saved)).toEqual({ id, revision: 2, status: "draft" });

    const published = await publish(id, 2);
    expect(await json(published)).toEqual({ id, revision: 2, status: "published" });
    const row = database.sqlite
      .prepare("SELECT published_at, own_words_confirmed_at, author_id FROM articles WHERE id = ?")
      .get(id) as { published_at: number; own_words_confirmed_at: number; author_id: string };
    expect(row.published_at).toBeGreaterThan(0);
    expect(row.own_words_confirmed_at).toBeGreaterThan(0);
    expect(row.author_id).toBe("author");
    expect((await json<unknown[]>(await send(ROOT, "GET", undefined, "reader"))).length).toBe(1);

    const withdrawn = await send(`${ROOT}/${id}`, "PATCH", { revision: 2, status: "withdrawn" });
    expect(await json(withdrawn)).toEqual({ id, revision: 2, status: "withdrawn" });
    expect((await json<unknown[]>(await send(ROOT, "GET", undefined, "reader"))).length).toBe(0);
    const again = await publish(id, 2);
    expect(again.status).toBe(200);

    const mine = await json<AuthorArticleSummary[]>(await send(`${ROOT}/mine`));
    expect(mine).toHaveLength(1);
    expect(mine[0]).toMatchObject({
      id,
      status: "published",
      withdrawnByAdmin: false,
      groupIds: [],
    });
    expect(await json(await send(`${ROOT}/mine`, "GET", undefined, "reader"))).toEqual([]);
  });

  it("作者以外の edit・PATCH・DELETE は 404、古い revision は 409", async () => {
    const { id } = await create();
    for (const [path, method, body] of [
      [`${ROOT}/${id}/edit`, "GET", undefined],
      [`${ROOT}/${id}`, "PATCH", { revision: 1, content: publishable }],
      [`${ROOT}/${id}`, "DELETE", undefined],
    ] as const) {
      for (const user of ["reader", "admin"]) {
        expect((await send(path, method, body, user)).status).toBe(404);
      }
    }
    expect(count("articles")).toBe(1);
    const first = await send(`${ROOT}/${id}`, "PATCH", {
      revision: 1,
      content: { ...publishable, title: "新" },
    });
    expect(first.status).toBe(200);
    const stale = await send(`${ROOT}/${id}`, "PATCH", {
      revision: 1,
      content: { ...publishable, title: "古" },
    });
    expect(stale.status).toBe(409);
    expect(await json(stale)).toEqual({
      error: "ほかの画面で更新されました。読み込み直してください",
    });
    expect((await send(`${ROOT}/${id}`, "DELETE")).status).toBe(204);
    expect(count("articles")).toBe(0);
  });

  it("公開の検査: 問題が足りない・目印が残る・ownWords なしは 400", async () => {
    const short = await create({ ...publishable, questions: publishable.questions.slice(0, 2) });
    expect((await publish(short.id, 1)).status).toBe(400);
    const marked = await create({ ...publishable, body: `${ARTICLE_OUTLINE_MARKER}` });
    expect((await publish(marked.id, 1)).status).toBe(400);
    const ok = await create();
    const noWords = await send(`${ROOT}/${ok.id}`, "PATCH", { revision: 1, status: "published" });
    expect(noWords.status).toBe(400);
    const published = await publish(ok.id, 1);
    expect(published.status).toBe(200);
    // 公開中の内容の変更も公開の検査を通す。
    const broken = await send(`${ROOT}/${ok.id}`, "PATCH", {
      revision: 1,
      content: { ...publishable, questions: [] },
    });
    expect(broken.status).toBe(400);
    expect((await send(`${ROOT}/${ok.id}`, "PATCH", { revision: 1, status: "draft" })).status).toBe(
      400,
    );
    expect(count("articles WHERE status = 'published'")).toBe(1);
  });

  it("取り下げた管理者が消えても、理由が残る限り作者は再公開できない", async () => {
    const { id } = await create();
    await publish(id, 1);
    database.sqlite
      .prepare(
        "UPDATE articles SET status = 'withdrawn', withdrawn_by = NULL, withdraw_reason = '理由' WHERE id = ?",
      )
      .run(id);
    expect((await publish(id, 1)).status).toBe(403);
    const [mine] = await json<AuthorArticleSummary[]>(await send(`${ROOT}/mine`));
    expect(mine).toMatchObject({ withdrawnByAdmin: true });
  });

  it("作者自身の取り下げ (withdrawnBy・理由とも null) は再公開できる", async () => {
    const { id } = await create();
    await publish(id, 1);
    database.sqlite
      .prepare(
        "UPDATE articles SET status = 'withdrawn', withdrawn_by = NULL, withdraw_reason = NULL WHERE id = ?",
      )
      .run(id);
    expect((await publish(id, 1)).status).toBe(200);
  });

  it("管理者が取り下げた記事は作者が再公開できない", async () => {
    const { id } = await create();
    await publish(id, 1);
    database.sqlite
      .prepare(
        "UPDATE articles SET status = 'withdrawn', withdrawn_by = 'admin', withdraw_reason = '理由' WHERE id = ?",
      )
      .run(id);
    const response = await publish(id, 1);
    expect(response.status).toBe(403);
    expect(await json(response)).toEqual({ error: "管理者が取り下げた記事は公開できません" });
    const [mine] = await json<AuthorArticleSummary[]>(await send(`${ROOT}/mine`));
    expect(mine).toMatchObject({ withdrawnByAdmin: true, withdrawReason: "理由" });
    // 編集はできる。
    const edit = await send(`${ROOT}/${id}`, "PATCH", {
      revision: 1,
      content: { ...publishable, title: "直した" },
    });
    expect(edit.status).toBe(200);
  });

  it("グループ: メンバーでない・許可のないグループは選べず、抜けたグループは残せる", async () => {
    const groups = await json<ArticleAudienceGroup[]>(await send(`${ROOT}/audience-groups`));
    expect(groups).toEqual([
      { id: "open", name: "あいう", hidden: true },
      { id: "open2", name: "かきく", hidden: false },
    ]);
    for (const bad of ["closed", "foreign", "missing"]) {
      const response = await send(ROOT, "POST", {
        content: publishable,
        audience: "groups",
        groupIds: [bad],
      });
      expect(response.status).toBe(400);
    }
    const { id } = await create(publishable, { audience: "groups", groupIds: ["open"] });
    expect((await publish(id, 1)).status).toBe(200);
    const readable = async (user: string) =>
      (await json<unknown[]>(await send(ROOT, "GET", undefined, user))).length;
    expect(await readable("reader")).toBe(0);

    // 作者が open から抜けても、残したままの更新は通る。追加はできない。
    database.sqlite.prepare("DELETE FROM group_members WHERE group_id = 'open'").run();
    const keep = await send(`${ROOT}/${id}`, "PATCH", {
      revision: 1,
      groupIds: ["open", "open2"],
      content: { ...publishable, title: "更新" },
    });
    expect(keep.status).toBe(200);
    const [mine] = await json<AuthorArticleSummary[]>(await send(`${ROOT}/mine`));
    expect(mine?.groupIds).toEqual(["open", "open2"]);
    const rejected = await send(`${ROOT}/${id}`, "PATCH", {
      revision: 2,
      groupIds: ["open", "foreign"],
    });
    expect(rejected.status).toBe(400);

    // グループを 1 つも選ばずに公開はできない。全体にすると article_groups は空になる。
    const none = await create(publishable, { audience: "groups", groupIds: [] });
    expect((await publish(none.id, 1)).status).toBe(400);
    const app = await send(`${ROOT}/${id}`, "PATCH", { revision: 2, audience: "app" });
    expect(app.status).toBe(200);
    // 公開範囲だけの変更でも版が上がり、古い版からの保存は 409。
    expect(await json(app)).toMatchObject({ id, revision: 3 });
    const stale = await send(`${ROOT}/${id}`, "PATCH", {
      revision: 2,
      content: { ...publishable, title: "古い版" },
    });
    expect(stale.status).toBe(409);
    expect(count(`article_groups WHERE article_id = '${id}'`)).toBe(0);
    expect(await readable("reader")).toBe(1);
  });

  it("上限を超える作成は 429 で、記事もグループの行も残さない", async () => {
    for (let i = 0; i < 20; i++) await create({ title: `下書き ${i}` });
    const over = await send(ROOT, "POST", {
      content: publishable,
      audience: "groups",
      groupIds: ["open"],
    });
    expect(over.status).toBe(429);
    expect(count("articles")).toBe(20);
    expect(count("article_groups")).toBe(0);
  });

  it("上限: 下書き 21 本目と、その日 6 本目の公開は 429", async () => {
    for (let i = 0; i < 20; i++) await create({ title: `下書き ${i}` });
    const over = await send(ROOT, "POST", { content: { title: "21 本目" } });
    expect(over.status).toBe(429);
    expect(await json(over)).toEqual({ error: "下書きは 20 本までです" });
    // 公開すれば下書きの枠が空く。
    const ids = database.sqlite.prepare("SELECT id FROM articles ORDER BY id").all() as {
      id: string;
    }[];
    database.sqlite.prepare("DELETE FROM articles").run();
    for (const { id } of ids.slice(0, 6)) {
      database.sqlite
        .prepare(
          `INSERT INTO articles (id, package_id, title, summary, key_points, body, tags, questions, content_hash, status, author_id, created_by, created_at, updated_at)
           VALUES (?, ?, '題', '要約', ?, '本文', '[]', ?, 'h', 'draft', 'author', 'author', 1, 1)`,
        )
        .run(id, id, JSON.stringify(publishable.keyPoints), JSON.stringify(publishable.questions));
    }
    for (const { id } of ids.slice(0, 5)) expect((await publish(id, 1)).status).toBe(200);
    const sixth = await publish(ids[5]?.id ?? "", 1);
    expect(sixth.status).toBe(429);
    expect(await json(sixth)).toEqual({ error: "記事の公開は 1 日 5 本までです" });
    // すでに公開したことのある記事の再公開は数えない。
    const first = ids[0]?.id ?? "";
    await send(`${ROOT}/${first}`, "PATCH", { revision: 1, status: "withdrawn" });
    expect((await publish(first, 1)).status).toBe(200);
  });

  it("作者の閲覧は進み具合を作らず、クイズは採点だけで何も記録しない", async () => {
    const { id } = await create();
    const draftView = await json<ArticleView>(await send(`${ROOT}/${id}`));
    expect(draftView.isAuthor).toBe(true);
    await publish(id, 1);
    const view = await json<ArticleView>(await send(`${ROOT}/${id}`));
    expect(view.isAuthor).toBe(true);
    expect(count("article_progress")).toBe(0);

    const answers = publishable.questions.map(({ id: questionId }) => ({
      questionId,
      selected: [0],
    }));
    const quiz = await send(`${ROOT}/${id}/quiz`, "POST", {
      contentHash: view.contentHash,
      answers,
    });
    const result = await json<ArticleQuizResult>(quiz);
    expect(result).toMatchObject({ passed: true, passedNow: false, score: 100 });
    expect(count("article_quiz_attempts")).toBe(0);
    expect(count("article_progress")).toBe(0);
    expect(count("study_activity")).toBe(0);
    expect(count("review_cards")).toBe(0);

    // 作者以外は今までどおり記録する。
    const readerView = await json<ArticleView>(
      await send(`${ROOT}/${id}`, "GET", undefined, "reader"),
    );
    expect(readerView.isAuthor).toBe(false);
    const readerQuiz = await send(
      `${ROOT}/${id}/quiz`,
      "POST",
      { contentHash: readerView.contentHash, answers },
      "reader",
    );
    expect((await json<ArticleQuizResult>(readerQuiz)).passedNow).toBe(true);
    expect(count("article_quiz_attempts")).toBe(1);
    expect(count("article_progress WHERE user_id = 'reader'")).toBe(1);
    // 下書きは作者以外には見えない。
    const draft = await create({ title: "別の下書き" });
    expect((await send(`${ROOT}/${draft.id}`, "GET", undefined, "reader")).status).toBe(404);
  });

  it("問題が変わった・消えた問題の復習カードを記事の更新と同じ batch で消す", async () => {
    const { id } = await create();
    await publish(id, 1);
    database.sqlite
      .prepare(
        `INSERT INTO review_cards (id, tenant_id, user_id, article_id, question_key, due_date, last_reviewed_at, created_at)
         SELECT 'card-' || k, 'ses', 'reader', ?, k, '2026-12-10', 1, 1 FROM (SELECT 'q1' AS k UNION SELECT 'q2' UNION SELECT 'q3')`,
      )
      .run(id);
    const changed = {
      ...publishable,
      questions: [
        question(0),
        { ...question(1), prompt: "変わった問題文" },
        { ...question(2), explanation: "解説だけ変更" },
      ],
    };
    const response = await send(`${ROOT}/${id}`, "PATCH", { revision: 1, content: changed });
    expect(await json(response)).toEqual({ id, revision: 2, status: "published" });
    const keys = database.sqlite
      .prepare("SELECT question_key AS k FROM review_cards ORDER BY question_key")
      .all() as { k: string }[];
    expect(keys.map((row) => row.k)).toEqual(["q1", "q3"]);
  });
});
