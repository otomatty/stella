import type { ArticlePackage } from "@stella/shared/articles/article-package";
import type { BookPackage } from "@stella/shared/books/book-package";
import type { ReadingQuestion } from "@stella/shared/reading/question";
import type {
  SrsAnswerResult,
  SrsTodaySummary,
  SrsTodayQuestion,
  SrsTrainingQuestions,
  SrsTrainingSummary,
} from "@stella/shared/srs/types";
import { eq } from "drizzle-orm";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { type Db, getDb } from "../db/client.js";
import { reviewCards } from "../db/schema.js";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { answerCard, buildReadingCardStatements, loadReadingCards } from "../lib/srs-cards.js";
import { loadQuestions } from "../lib/srs-queries.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { adminArticlesRoute } from "./admin-articles.js";
import { articlesRoute } from "./articles.js";
import { booksRoute } from "./books.js";
import { srsRoute } from "./srs.js";
import { srsTrainingRoute } from "./srs-training.js";

const SECRET = "srs-reading-test-secret";
const today = "2026-12-01";
const evening = Date.parse("2026-12-01T06:00:00Z");
const dayStart = Date.parse("2026-11-30T15:00:00Z");
const HASH = "h".repeat(64);

function question(id: string, extra: Partial<ReadingQuestion> = {}): ReadingQuestion {
  return {
    id,
    kind: "single",
    prompt: `問題 ${id}`,
    options: [
      { label: "正解", correct: true },
      { label: "不正解", correct: false },
    ],
    explanation: `解説 ${id}`,
    ...extra,
  };
}

const keys = (count: number) => Array.from({ length: count }, (_, i) => `q${i + 1}`);

describe("本と記事の復習カード", () => {
  let database: ReturnType<typeof sqliteD1>;
  let api: ReturnType<typeof mountTestApp>;
  let tokens: Record<string, string>;
  let db: Db;

  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(evening - 1);
    database = sqliteD1();
    database.sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, email, role, created_at, books_enabled) VALUES
        ('learner', 'ses', '受講者', 'learner@example.com', 'student', 1, 1),
        ('other', 'ses', '別の受講者', 'other@example.com', 'student', 1, 1),
        ('off', 'ses', '本の設定がオフ', 'off@example.com', 'student', 1, 0),
        ('admin', 'ses', '管理者', 'admin@example.com', 'admin', 1, 1);
    `);
    api = mountTestApp(
      { DB: database.binding, AUTH_JWT_SECRET: SECRET } as Env,
      srsRoute,
      srsTrainingRoute,
    );
    api.app.route("/", adminArticlesRoute);
    api.app.route("/", booksRoute);
    api.app.route("/", articlesRoute);
    tokens = Object.fromEntries(
      await Promise.all(
        ["learner", "other", "off", "admin"].map(
          async (id) => [id, await signAccessToken(SECRET, id, `${id}@example.com`)] as const,
        ),
      ),
    );
    db = getDb(api.env);
  });

  afterEach(() => {
    vi.useRealTimers();
    database.sqlite.close();
  });

  const sql = () => database.sqlite;

  function send(path: string, method = "GET", body?: unknown, user = "learner") {
    return request(api.app, api.env, path, {
      method,
      token: tokens[user],
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }

  function article(id: string, questions: ReadingQuestion[], status = "published") {
    sql()
      .prepare(`
      INSERT INTO articles (id, package_id, title, summary, key_points, body, tags, questions,
        content_hash, status, published_at, created_at, updated_at)
      VALUES (?, ?, ?, '要約', '[]', '本文', '[]', ?, ?, ?, 1, 1, 1)
    `)
      .run(id, `package-${id}`, `記事 ${id}`, JSON.stringify(questions), HASH, status);
  }

  function book(id: string, owner = "learner", reviewEnabled = 1) {
    sql()
      .prepare(`
      INSERT INTO books (id, owner_id, package_id, title, review_enabled, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 1, 1)
    `)
      .run(id, owner, `package-${id}`, `本 ${id}`, reviewEnabled);
  }

  function chapter(id: string, bookId: string, order: number, questions: unknown[]) {
    sql()
      .prepare(`
      INSERT INTO book_chapters (id, book_id, key, "order", title, key_points, summary, questions,
        content_hash, updated_at)
      VALUES (?, ?, ?, ?, ?, '[]', '要約', ?, ?, 1)
    `)
      .run(id, bookId, `key-${id}`, order, `章 ${id}`, JSON.stringify(questions), HASH);
  }

  function card(
    id: string,
    target: { chapter?: string; article?: string },
    key: string,
    { user = "learner", due = today, training = false } = {},
  ) {
    sql()
      .prepare(`
      INSERT INTO review_cards (id, tenant_id, user_id, book_chapter_id, article_id, question_key,
        due_date, last_reviewed_at, created_at, lapses, training_since)
      VALUES (?, 'ses', ?, ?, ?, ?, ?, ?, 1, ?, ?)
    `)
      .run(
        id,
        user,
        target.chapter ?? null,
        target.article ?? null,
        key,
        due,
        dayStart - 1,
        training ? 2 : 0,
        training ? dayStart - 1 : null,
      );
  }

  function stageCard(id: string, due = today) {
    const s = sql();
    if (!s.prepare("SELECT 1 FROM stages WHERE id = 'stage'").get()) {
      s.exec(`
        INSERT INTO stages (id, tenant_id, slug, title, status, format, created_at, updated_at)
          VALUES ('stage', 'ses', 'stage', 'ステージ', 'published', 2, 1, 1);
        INSERT INTO sections (id, stage_id, title, created_at) VALUES ('sec', 'stage', '単元', 1);
        INSERT INTO lessons (id, section_id, title, type, created_at, updated_at)
          VALUES ('quiz-lesson', 'sec', '確認', 'quiz', 1, 1);
        INSERT INTO quizzes (id, lesson_id, source, created_at, updated_at)
          VALUES ('quiz', 'quiz-lesson', 'knowledge', 1, 1);
        INSERT INTO enrollments (id, tenant_id, user_id, stage_id, status, enrolled_at)
          VALUES ('enr', 'ses', 'learner', 'stage', 'active', 1);
      `);
    }
    s.prepare(
      `INSERT INTO quiz_questions (id, quiz_id, kind, prompt, explanation, created_at, updated_at)
       VALUES (?, 'quiz', 'single', ?, '解説', 1, 1)`,
    ).run(id, id);
    s.prepare(
      `INSERT INTO quiz_options (id, question_id, label, is_correct) VALUES (?, ?, '正', 1)`,
    ).run(`${id}-option`, id);
    s.prepare(
      `INSERT INTO review_cards (id, tenant_id, user_id, question_id, due_date, last_reviewed_at, created_at)
       VALUES (?, 'ses', 'learner', ?, ?, ?, 1)`,
    ).run(`card-${id}`, id, due, dayStart - 1);
  }

  /** 取り込みの「事前の読み取り」の直後に、別の取り込みが先に版を書き換えた状況を作る。 */
  function changeAfterRead(match: RegExp, update: string) {
    const real = api.env.DB;
    let fired = false;
    // biome-ignore lint/suspicious/noExplicitAny: テスト用の薄い包み
    const wrap = (statement: any, query: string): any => ({
      query,
      bind: (...params: unknown[]) => wrap(statement.bind(...params), query),
      all: () => statement.all(),
      first: (...args: unknown[]) => statement.first(...args),
      run: () => statement.run(),
      raw: async () => {
        const rows = await statement.raw();
        if (!fired && /^select/i.test(query) && match.test(query)) {
          fired = true;
          sql().exec(update);
        }
        return rows;
      },
    });
    api.env.DB = {
      prepare: (query: string) => wrap(real.prepare(query), query),
      // 事前の読み取りが batch のときは、その batch の直後に書き換える。
      batch: async (statements: { query?: string }[]) => {
        const results = await real.batch(statements as never);
        if (
          !fired &&
          statements.some(({ query }) => query && /^select/i.test(query) && match.test(query))
        ) {
          fired = true;
          sql().exec(update);
        }
        return results;
      },
    } as unknown as D1Database;
  }

  async function today_(user = "learner") {
    const response = await send("/api/srs/today", "GET", undefined, user);
    expect(response.status).toBe(200);
    return (await json<{ review: SrsTodaySummary<SrsTodayQuestion> }>(response)).review;
  }

  const cards = () =>
    sql()
      .prepare(
        "SELECT user_id, book_chapter_id, article_id, question_key FROM review_cards ORDER BY question_key",
      )
      .all();

  it("記事のクイズでカードができ、版が変わっていれば作らない", async () => {
    article("a1", [question("q1"), question("q2"), question("q3")]);
    sql().prepare("UPDATE articles SET content_hash = ? WHERE id = 'a1'").run(HASH);
    const response = await send("/api/articles/a1/quiz", "POST", {
      contentHash: HASH,
      answers: [
        { questionId: "q1", selected: [0] },
        { questionId: "q2", selected: [1] },
        { questionId: "q3", selected: [0] },
      ],
    });
    expect(response.status).toBe(200);
    expect(cards()).toEqual(
      ["q1", "q2", "q3"].map((key) => ({
        user_id: "learner",
        book_chapter_id: null,
        article_id: "a1",
        question_key: key,
      })),
    );
    const wrong = sql()
      .prepare("SELECT reps, lapses, recent_outcomes FROM review_cards WHERE question_key = 'q2'")
      .get();
    expect(wrong).toEqual({ reps: 0, lapses: 1, recent_outcomes: "0" });

    // 採点したあとに記事が更新された (content_hash が違う) 場合は書かない。
    sql().prepare("DELETE FROM review_cards").run();
    sql()
      .prepare(
        "INSERT INTO article_quiz_attempts (id, article_id, user_id, score, passed, answers, submitted_at) VALUES ('att', 'a1', 'learner', 100, 1, '[]', 1)",
      )
      .run();
    const outcomes = [{ questionKey: "q1", correct: true }];
    const source = { kind: "article", articleId: "a1" } as const;
    const write = async (hash: string, attemptId: string) => {
      const existing = await loadReadingCards(db, "learner", source, ["q1"]);
      const [first, ...rest] = buildReadingCardStatements(
        db,
        "learner",
        source,
        hash,
        attemptId,
        outcomes,
        existing,
        new Date(),
      );
      await db.batch([first, ...rest]);
    };
    await write("stale-hash", "att");
    expect(cards()).toEqual([]);
    // 受験が記録されていなければカードも書かない。
    await write(HASH, "no-such-attempt");
    expect(cards()).toEqual([]);
    await write(HASH, "att");
    expect(cards()).toHaveLength(1);

    // 読んだあとに別の採点がカードを進めていたら、この受験の分は飛ばす (上書きしない)。
    const existing = await loadReadingCards(db, "learner", source, ["q1"]);
    sql()
      .prepare("UPDATE review_cards SET reps = 7, last_reviewed_at = last_reviewed_at + 1")
      .run();
    const [first, ...rest] = buildReadingCardStatements(
      db,
      "learner",
      source,
      HASH,
      "att",
      outcomes,
      existing,
      new Date(),
    );
    await db.batch([first, ...rest]);
    expect(sql().prepare("SELECT reps FROM review_cards").get()).toEqual({ reps: 7 });

    // 読んだ reps = 0 のカードに、同じ時刻で先に誤答が反映された (reps・時刻は同じで lapses だけ増える)
    // あとは、古い状態から計算した正答の文を流しても上書きしない。
    sql().prepare("UPDATE review_cards SET reps = 0, lapses = 0").run();
    const stale = await loadReadingCards(db, "learner", source, ["q1"]);
    sql().prepare("UPDATE review_cards SET lapses = 1").run();
    const [again, ...others] = buildReadingCardStatements(
      db,
      "learner",
      source,
      HASH,
      "att",
      outcomes,
      stale,
      new Date(),
    );
    await db.batch([again, ...others]);
    expect(sql().prepare("SELECT reps, lapses FROM review_cards").get()).toEqual({
      reps: 0,
      lapses: 1,
    });
  });

  it("カードの書き込みが失敗したら受験も残らない (同じ batch で確定する)", async () => {
    article("a1", [question("q1")]);
    sql().prepare("UPDATE articles SET content_hash = ? WHERE id = 'a1'").run(HASH);
    sql().exec(
      "CREATE TRIGGER fail_card BEFORE INSERT ON review_cards BEGIN SELECT RAISE(ABORT, 'boom'); END",
    );
    const response = await send("/api/articles/a1/quiz", "POST", {
      contentHash: HASH,
      answers: [{ questionId: "q1", selected: [0] }],
    });
    expect(response.status).toBeGreaterThanOrEqual(500);
    expect(sql().prepare("SELECT count(*) AS n FROM article_quiz_attempts").get()).toEqual({
      n: 0,
    });
    expect(sql().prepare("SELECT count(*) AS n FROM article_progress").get()).toEqual({ n: 0 });
  });

  it("本のクイズでカードができ、「復習に入れる」がオフでも作る", async () => {
    book("b1", "learner", 0);
    chapter("c1", "b1", 0, [question("q1"), question("q2"), question("q3")]);
    const response = await send("/api/books/b1/chapters/c1/quiz", "POST", {
      contentHash: HASH,
      answers: ["q1", "q2", "q3"].map((questionId) => ({ questionId, selected: [0] })),
    });
    expect(response.status).toBe(200);
    expect(cards().map((c) => (c as { book_chapter_id: string }).book_chapter_id)).toEqual([
      "c1",
      "c1",
      "c1",
    ]);
    // 2 回目の受験は同じカードを更新する。
    await send("/api/books/b1/chapters/c1/quiz", "POST", {
      contentHash: HASH,
      answers: ["q1", "q2", "q3"].map((questionId) => ({ questionId, selected: [1] })),
    });
    expect(cards()).toHaveLength(3);
    expect(sql().prepare("SELECT DISTINCT lapses, reps FROM review_cards").all()).toEqual([
      { lapses: 1, reps: 0 },
    ]);
  });

  it("今日の復習に本と記事の問題を card: の ID と source つきで出す", async () => {
    article("a1", [question("q1"), question("q2"), question("q3")]);
    book("b1");
    chapter("c1", "b1", 2, [
      question("q1", { page: "12" } as never),
      question("q2"),
      question("q3"),
    ]);
    card("card-a", { article: "a1" }, "q1");
    card("card-b", { chapter: "c1" }, "q1");
    const review = await today_();
    expect(review.questions.map((q) => q.id).sort()).toEqual(["card:card-a", "card:card-b"]);
    const byId = new Map(review.questions.map((q) => [q.id, q]));
    expect(byId.get("card:card-a")).toMatchObject({
      prompt: "問題 q1",
      kind: "single",
      options: [
        { id: "0", label: "正解", order: 0 },
        { id: "1", label: "不正解", order: 1 },
      ],
      source: { kind: "article", article_id: "a1", title: "記事 a1" },
    });
    expect(byId.get("card:card-b")).toMatchObject({
      source: {
        kind: "book",
        book_id: "b1",
        book_title: "本 b1",
        chapter_id: "c1",
        chapter_title: "章 c1",
        chapter_number: 3,
        page: "12",
      },
    });
    // 正解は返さない。
    expect(JSON.stringify(review)).not.toContain("explanation");
  });

  it("本の「復習に入れる」オフ・利用設定オフ・他人の本・取り下げ・今は無い問題は出さない", async () => {
    article("a-draft", [question("q1")], "draft");
    article("a-withdrawn", [question("q1")], "withdrawn");
    article("a-gone", [question("q1")]);
    book("b-off", "learner", 0);
    chapter("c-off", "b-off", 0, [question("q1")]);
    book("b-other", "other");
    chapter("c-other", "b-other", 0, [question("q1")]);
    book("b-ok", "learner");
    chapter("c-ok", "b-ok", 0, [question("q1")]);
    card("k-draft", { article: "a-draft" }, "q1");
    card("k-withdrawn", { article: "a-withdrawn" }, "q1");
    card("k-gone", { article: "a-gone" }, "removed");
    card("k-off", { chapter: "c-off" }, "q1");
    card("k-other", { chapter: "c-other" }, "q1");
    card("k-ok", { chapter: "c-ok" }, "q1");
    expect((await today_()).questions.map((q) => q.id)).toEqual(["card:k-ok"]);

    sql().prepare("UPDATE books SET review_enabled = 1 WHERE id = 'b-off'").run();
    expect((await today_()).questions.map((q) => q.id).sort()).toEqual(["card:k-off", "card:k-ok"]);
    sql().prepare("UPDATE profiles SET books_enabled = 0 WHERE id = 'learner'").run();
    expect((await today_()).questions.map((q) => q.id)).toEqual([]);
    sql().prepare("UPDATE profiles SET books_enabled = 1 WHERE id = 'learner'").run();
    sql().prepare("UPDATE articles SET status = 'published' WHERE id = 'a-withdrawn'").run();
    expect((await today_()).questions.map((q) => q.id)).toContain("card:k-withdrawn");
  });

  it("本と記事は各回 4 問までで、ステージの問題が足りない回は残りを埋める", async () => {
    article("a1", [question("q1")]);
    sql()
      .prepare("UPDATE articles SET questions = ? WHERE id = 'a1'")
      .run(JSON.stringify(keys(6).map((id) => question(id))));
    for (const [i, key] of keys(6).entries())
      card(`r${i}`, { article: "a1" }, key, { due: "2026-11-20" });
    for (let i = 0; i < 8; i++) stageCard(`s${i}`, "2026-11-25");
    const full = (await today_()).questions.map((q) => q.id);
    expect(full).toHaveLength(10);
    expect(full.filter((id) => id.startsWith("card:"))).toHaveLength(4);

    sql().prepare("DELETE FROM review_cards WHERE question_id IS NOT NULL").run();
    sql().prepare("DELETE FROM quiz_questions").run();
    for (let i = 0; i < 3; i++) stageCard(`t${i}`, "2026-11-25");
    const short = (await today_()).questions.map((q) => q.id);
    // ステージが 3 問しかない回は、本・記事 6 問のうち 4 問 + 超過 2 問で残りの枠を埋める。
    expect(short).toHaveLength(9);
  });

  it("夜の解き直しの読書問題は、通常の読書問題の 4 問の枠から差し引かない", async () => {
    article("a1", [question("q1")]);
    sql()
      .prepare("UPDATE articles SET questions = ? WHERE id = 'a1'")
      .run(JSON.stringify(keys(9).map((id) => question(id))));
    // q1〜q3 は朝に間違えた (夜に解き直す)。q4〜q9 は通常の復習の対象。
    for (const [i, key] of keys(9).entries()) {
      card(`r${i}`, { article: "a1" }, key, { due: i < 3 ? today : "2026-11-20" });
    }
    for (let i = 0; i < 3; i++) {
      sql()
        .prepare(
          `INSERT INTO review_logs (id, tenant_id, user_id, card_id, question_id, correct, answered_at, source)
           VALUES (?, 'ses', 'learner', ?, NULL, 0, ?, 'daily')`,
        )
        .run(`log${i}`, `r${i}`, dayStart + 1000);
    }
    for (let i = 0; i < 8; i++) stageCard(`s${i}`, "2026-11-25");
    vi.setSystemTime(evening + 1000);
    const evening_ = (await today_()).questions;
    expect(evening_.filter((q) => q.relearn)).toHaveLength(3);
    expect(evening_.filter((q) => !q.relearn && q.id.startsWith("card:"))).toHaveLength(4);
  });

  it("POST /api/srs/answer で本と記事の問題を採点し、他人のカードは 404", async () => {
    article("a1", [
      question("q1"),
      question("q2", {
        kind: "multiple",
        options: [
          { label: "A", correct: true },
          { label: "B", correct: true },
          { label: "C", correct: false },
        ],
      }),
    ]);
    card("card-a1", { article: "a1" }, "q1", { training: true });
    card("card-a2", { article: "a1" }, "q2");
    card("card-other", { article: "a1" }, "q1", { user: "other" });
    const answer = (id: string, selected: string[], mode?: string, user = "learner") =>
      send(
        "/api/srs/answer",
        "POST",
        { question_id: id, selected_option_ids: selected, mode },
        user,
      );

    const right = await answer("card:card-a1", ["0"]);
    expect(right.status).toBe(200);
    const { result } = await json<{ result: SrsAnswerResult }>(right);
    expect(result).toMatchObject({
      question_id: "card:card-a1",
      correct: true,
      correct_option_ids: ["0"],
      explanation: "解説 q1",
      materials: [],
      source: { kind: "article", article_id: "a1", title: "記事 a1" },
      counted: true,
    });
    const logs = sql()
      .prepare("SELECT card_id, question_id, correct, source FROM review_logs")
      .all();
    expect(logs).toEqual([{ card_id: "card-a1", question_id: null, correct: 1, source: "daily" }]);

    const wrong = await json<{ result: SrsAnswerResult }>(await answer("card:card-a2", ["0"]));
    expect(wrong.result).toMatchObject({ correct: false, correct_option_ids: ["0", "1"] });
    const multiple = await json<{ result: SrsAnswerResult }>(
      await answer("card:card-a2", ["1", "0"], "retry"),
    );
    expect(multiple.result).toMatchObject({ correct: true, counted: false });

    expect((await answer("card:card-other", ["0"])).status).toBe(404);
    expect((await answer("card:missing", ["0"])).status).toBe(404);
    expect((await answer("card:card-a1", ["0"], undefined, "other")).status).toBe(404);
    // 利用できない出どころは 403。
    sql().prepare("UPDATE articles SET status = 'withdrawn'").run();
    expect((await answer("card:card-a1", ["0"])).status).toBe(403);
  });

  it("特訓の一覧と出題にも本と記事の問題を出す", async () => {
    article("a1", [question("q1")]);
    book("b1");
    chapter("c1", "b1", 0, [question("q1")]);
    card("card-a", { article: "a1" }, "q1", { training: true });
    card("card-b", { chapter: "c1" }, "q1", { training: true });
    const summary = await json<SrsTrainingSummary>(await send("/api/srs/training"));
    expect(summary.training_total).toBe(2);
    expect(summary.items).toEqual([
      expect.objectContaining({
        question_id: "card:card-a",
        prompt: "問題 q1",
        quiz_lesson_id: null,
        quiz_lesson_title: null,
        stage_id: null,
        stage_title: null,
        materials: [],
        source: { kind: "article", article_id: "a1", title: "記事 a1" },
      }),
      expect.objectContaining({
        question_id: "card:card-b",
        source: expect.objectContaining({ kind: "book", chapter_number: 1 }),
      }),
    ]);
    const questions = await json<SrsTrainingQuestions>(await send("/api/srs/training/questions"));
    expect(questions.questions.map((q) => q.id)).toEqual(["card:card-a", "card:card-b"]);
    expect(questions.questions[0].source).toMatchObject({ kind: "article" });
  });

  it("記事の取り込み直しで、変わった問題と消えた問題のカードだけ消える", async () => {
    const pkg: ArticlePackage = {
      format: "stella-article",
      version: 1,
      id: "a111b03f-0b32-41f0-ac3c-fba07eec5500",
      title: "資料を整理する",
      summary: "要約",
      keyPoints: ["1", "2", "3"],
      body: "本文",
      tags: [],
      questions: ["q1", "q2", "q3", "q4"].map((id) => question(id)),
    };
    const imported = await json<{ id: string }>(
      await send("/api/admin/articles/import", "POST", pkg, "admin"),
    );
    for (const key of ["q1", "q2", "q3", "q4"]) card(`card-${key}`, { article: imported.id }, key);
    card("card-other", { article: imported.id }, "q2", { user: "other" });
    sql()
      .prepare(
        "INSERT INTO review_logs (id, tenant_id, user_id, card_id, correct, answered_at) VALUES ('log', 'ses', 'learner', 'card-q2', 1, 1)",
      )
      .run();
    const next: ArticlePackage = {
      ...pkg,
      questions: [
        question("q1", { explanation: "解説だけ変更" }),
        question("q2", { prompt: "問題文を変更" }),
        question("q3", {
          options: [
            { label: "正解", correct: false },
            { label: "不正解", correct: true },
          ],
        }),
      ],
    };
    const response = await send("/api/admin/articles/import", "POST", next, "admin");
    expect(response.status).toBe(200);
    expect(sql().prepare("SELECT id FROM review_cards ORDER BY id").all()).toEqual([
      { id: "card-q1" },
    ]);
    expect(sql().prepare("SELECT count(*) AS n FROM review_logs").get()).toEqual({ n: 0 });
  });

  it("本の取り込み直しで、変わった問題と消えた問題のカードだけ消える", async () => {
    const pkg: BookPackage = {
      format: "stella-book",
      version: 2,
      id: "836389b4-3055-413f-b95f-af2d146590ac",
      title: "架空の本",
      authors: ["著者"],
      isbn: null,
      edition: null,
      chapters: ["ch-1", "ch-2"].map((id) => ({
        id,
        title: id,
        pages: null,
        keyPoints: ["1", "2", "3"],
        summary: "要約",
        questions: ["q1", "q2", "q3", "q4"].map((q) => ({ ...question(`${id}-${q}`), page: "5" })),
      })),
    } as never;
    const first = await send("/api/books/import", "POST", pkg);
    expect(await first.clone().json()).toEqual({ id: expect.any(String), mode: "create" });
    const imported = await json<{ id: string }>(first);
    const chapters = sql().prepare('SELECT id, key FROM book_chapters ORDER BY "order"').all() as {
      id: string;
      key: string;
    }[];
    for (const [i, c] of chapters.entries()) {
      for (const key of ["q1", "q2", "q3", "q4"])
        card(`card-${i}-${key}`, { chapter: c.id }, `${c.key}-${key}`);
    }
    expect(imported.id).toBeTruthy();
    const next = JSON.parse(JSON.stringify(pkg)) as BookPackage;
    next.chapters[0].questions[0] = {
      ...next.chapters[0].questions[0],
      page: "99",
      explanation: "変更",
    };
    next.chapters[0].questions[1] = { ...next.chapters[0].questions[1], prompt: "問題文を変更" };
    next.chapters[0].questions.splice(2, 1); // q3 を消す (q4 は残る)
    expect((await send("/api/books/import", "POST", next)).status).toBe(200);
    expect(sql().prepare("SELECT id FROM review_cards ORDER BY id").all()).toEqual([
      { id: "card-0-q1" },
      { id: "card-0-q4" },
      { id: "card-1-q1" },
      { id: "card-1-q2" },
      { id: "card-1-q3" },
      { id: "card-1-q4" },
    ]);
    expect(imported.id).toBeTruthy();
    // 章を消すとその章のカードも消える。
    next.chapters.splice(1, 1);
    expect((await send("/api/books/import", "POST", next)).status).toBe(200);
    expect(sql().prepare("SELECT id FROM review_cards ORDER BY id").all()).toEqual([
      { id: "card-0-q1" },
      { id: "card-0-q4" },
    ]);
  });

  it("取り込みの差分を取った版が現行でなくなっていたら、記事を保存せず 409 にする", async () => {
    const pkg: ArticlePackage = {
      format: "stella-article",
      version: 1,
      id: "a111b03f-0b32-41f0-ac3c-fba07eec5501",
      title: "資料を整理する",
      summary: "要約",
      keyPoints: ["1", "2", "3"],
      body: "本文",
      tags: [],
      questions: ["q1", "q2", "q3", "q4"].map((id) => question(id)),
    };
    const imported = await json<{ id: string }>(
      await send("/api/admin/articles/import", "POST", pkg, "admin"),
    );
    for (const key of ["q1", "q2", "q3", "q4"]) card(`card-${key}`, { article: imported.id }, key);
    changeAfterRead(
      /^select "id", "questions", "revision" from "articles"/,
      "UPDATE articles SET revision = revision + 1",
    );
    const next = {
      ...pkg,
      questions: ["q1", "q2", "q3", "q4"].map((id) =>
        question(id, id === "q2" ? { prompt: "変更" } : {}),
      ),
    };
    // 読んだあとに別の取り込みが入ったので、何も書かずに 409 を返す (本文もカードも古い差分で変えない)。
    expect((await send("/api/admin/articles/import", "POST", next, "admin")).status).toBe(409);
    expect(sql().prepare("SELECT questions FROM articles").get()?.questions).toBe(
      JSON.stringify(pkg.questions),
    );
    expect(sql().prepare("SELECT id FROM review_cards ORDER BY id").all()).toEqual([
      { id: "card-q1" },
      { id: "card-q2" },
      { id: "card-q3" },
      { id: "card-q4" },
    ]);
  });

  it("読んだあとに記事が別の id で作り直されていたら、記事もカードも変えず 409 にする", async () => {
    const pkg: ArticlePackage = {
      format: "stella-article",
      version: 1,
      id: "a111b03f-0b32-41f0-ac3c-fba07eec5502",
      title: "資料を整理する",
      summary: "要約",
      keyPoints: ["1", "2", "3"],
      body: "本文",
      tags: [],
      questions: ["q1", "q2", "q3", "q4"].map((id) => question(id)),
    };
    const imported = await json<{ id: string }>(
      await send("/api/admin/articles/import", "POST", pkg, "admin"),
    );
    for (const key of ["q1", "q2", "q3", "q4"]) card(`card-${key}`, { article: imported.id }, key);
    changeAfterRead(
      /^select "id", "questions", "revision" from "articles"/,
      "PRAGMA foreign_keys = OFF; UPDATE articles SET id = 'recreated'",
    );
    const next = { ...pkg, body: "別の本文", questions: pkg.questions.slice(0, 3) };
    expect((await send("/api/admin/articles/import", "POST", next, "admin")).status).toBe(409);
    expect(sql().prepare("SELECT id, body FROM articles").all()).toEqual([
      { id: "recreated", body: "本文" },
    ]);
    expect(sql().prepare("SELECT count(*) AS n FROM review_cards").get()).toEqual({ n: 4 });
  });

  it("取り込みの差分を取った版が現行でなくなっていたら、本を保存せず 409 にする", async () => {
    const pkg = {
      format: "stella-book",
      version: 2,
      id: "836389b4-3055-413f-b95f-af2d146590ad",
      title: "架空の本",
      authors: ["著者"],
      isbn: null,
      edition: null,
      chapters: [
        {
          id: "ch-1",
          title: "ch-1",
          pages: null,
          keyPoints: ["1", "2", "3"],
          summary: "要約",
          questions: ["q1", "q2", "q3", "q4"].map((q) => ({ ...question(q), page: "5" })),
        },
      ],
    } as unknown as BookPackage;
    expect((await send("/api/books/import", "POST", pkg)).status).toBe(201);
    const [chapterRow] = sql().prepare("SELECT id, key FROM book_chapters").all() as {
      id: string;
      key: string;
    }[];
    for (const key of ["q1", "q2", "q3", "q4"])
      card(`card-${key}`, { chapter: chapterRow.id }, key);
    changeAfterRead(
      /^select "id", "revision" from "books"/,
      // 別の取り込みが同じ旧版から先に確定した状態 (更新時刻が同じミリ秒でも、印が違えば後の取り込みは効かない)。
      "UPDATE books SET revision = revision + 1, import_token = 'other-import'",
    );
    const next = JSON.parse(JSON.stringify(pkg)) as BookPackage;
    next.chapters[0].questions[1] = { ...next.chapters[0].questions[1], prompt: "変更" };
    expect((await send("/api/books/import", "POST", next)).status).toBe(409);
    expect(
      JSON.parse(String(sql().prepare("SELECT questions FROM book_chapters").get()?.questions))[1]
        .prompt,
    ).toBe("問題 q2");
    expect(sql().prepare("SELECT id FROM review_cards ORDER BY id").all()).toEqual([
      { id: "card-q1" },
      { id: "card-q2" },
      { id: "card-q3" },
      { id: "card-q4" },
    ]);
  });

  it("読んだあとに本が別の id で作り直されていたら、本・章・カードを変えず 409 にする", async () => {
    const pkg = {
      format: "stella-book",
      version: 2,
      id: "836389b4-3055-413f-b95f-af2d146590ae",
      title: "架空の本",
      authors: ["著者"],
      isbn: null,
      edition: null,
      chapters: [
        {
          id: "ch-1",
          title: "ch-1",
          pages: null,
          keyPoints: ["1", "2", "3"],
          summary: "要約",
          questions: ["q1", "q2", "q3", "q4"].map((q) => ({ ...question(q), page: "5" })),
        },
      ],
    } as unknown as BookPackage;
    expect((await send("/api/books/import", "POST", pkg)).status).toBe(201);
    const [chapterRow] = sql().prepare("SELECT id FROM book_chapters").all() as { id: string }[];
    for (const key of ["q1", "q2", "q3", "q4"])
      card(`card-${key}`, { chapter: chapterRow.id }, key);
    changeAfterRead(
      /^select "id", "revision" from "books"/,
      "PRAGMA foreign_keys = OFF; UPDATE books SET id = 'recreated'",
    );
    const next = JSON.parse(JSON.stringify(pkg)) as BookPackage;
    next.chapters[0].questions[1] = { ...next.chapters[0].questions[1], prompt: "変更" };
    expect((await send("/api/books/import", "POST", next)).status).toBe(409);
    expect(sql().prepare("SELECT id, title FROM books").all()).toEqual([
      { id: "recreated", title: "架空の本" },
    ]);
    expect(
      JSON.parse(String(sql().prepare("SELECT questions FROM book_chapters").get()?.questions))[1]
        .prompt,
    ).toBe("問題 q2");
    expect(sql().prepare("SELECT count(*) AS n FROM review_cards").get()).toEqual({ n: 4 });
  });

  it("読んだあとにカードが消えていたら、古い状態で作り直さない", async () => {
    article("a1", [question("q1")]);
    card("card-q1", { article: "a1" }, "q1");
    const source = { kind: "article", articleId: "a1" } as const;
    const existing = await loadReadingCards(db, "learner", source, ["q1"]);
    sql().prepare("DELETE FROM review_cards").run();
    await db.batch(
      buildReadingCardStatements(
        db,
        "learner",
        source,
        HASH,
        "att",
        [{ questionKey: "q1", correct: true }],
        existing,
        new Date(),
      ) as never,
    );
    expect(cards()).toEqual([]);
  });

  it("今日の復習の解答は、読んだあとに同じ時刻で lapses だけ増えたカードを変えず retry にする", async () => {
    article("a1", [question("q1")]);
    card("card-q1", { article: "a1" }, "q1");
    // 読んだ状態 (復習側が持つ古い状態)。そのあと同じ時刻で本・記事の誤答が lapses だけ進める。
    const [read] = await db.select().from(reviewCards).where(eq(reviewCards.id, "card-q1"));
    sql().prepare("UPDATE review_cards SET lapses = lapses + 1 WHERE id = 'card-q1'").run();
    const before = sql().prepare("SELECT * FROM review_cards WHERE id = 'card-q1'").get();
    const result = await answerCard(db, read, true, new Date(evening), "daily");
    expect(result.counted).toBe(false);
    expect(sql().prepare("SELECT * FROM review_cards WHERE id = 'card-q1'").get()).toEqual(before);
    expect(sql().prepare("SELECT source FROM review_logs").all()).toEqual([{ source: "retry" }]);
  });

  it("loadQuestions は公開中の記事と「復習に入れる」オンの本の問題だけを引く", async () => {
    article("a-pub", [question("q1")]);
    article("a-draft", [question("q1")], "draft");
    book("b-on", "learner", 1);
    chapter("c-on", "b-on", 0, [question("q1")]);
    book("b-off", "learner", 0);
    chapter("c-off", "b-off", 0, [question("q1")]);
    card("k-pub", { article: "a-pub" }, "q1");
    card("k-draft", { article: "a-draft" }, "q1");
    card("k-on", { chapter: "c-on" }, "q1");
    card("k-off", { chapter: "c-off" }, "q1");
    const loaded = await loadQuestions(
      db,
      "learner",
      ["k-pub", "k-draft", "k-on", "k-off"].map((id) => ({
        questionId: `card:${id}`,
        cardId: id,
        trainingSince: null,
      })),
    );
    expect(loaded.map((q) => q.id)).toEqual(["card:k-pub", "card:k-on"]);
  });
});
