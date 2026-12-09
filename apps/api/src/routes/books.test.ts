import type {
  BookChapterView,
  BookDetail,
  BookImportPreview,
  BookQuizResult,
} from "@stella/shared/books/book-api";
import { BOOK_PACKAGE_LIMITS, type BookPackage } from "@stella/shared/books/book-package";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Env } from "../env.js";
import { signAccessToken } from "../lib/auth-jwt.js";
import { json, mountTestApp, request } from "../testing/route-harness.js";
import { sqliteD1 } from "../testing/sqlite-d1.js";
import { adminRoute } from "./admin.js";
import { booksRoute } from "./books.js";

const PATH = "/api/books";
const TITLE = "架空の図書館を組み立てる";
const SUMMARY = "架空の資料を分類する章の要約";
const EXPLANATION = "架空の資料の分類を説明します";
const SECRET = "books-test-secret";

function sample(count = 2): BookPackage {
  return {
    format: "stella-book",
    version: 2,
    id: "836389b4-3055-413f-b95f-af2d146590ac",
    title: TITLE,
    authors: ["架空の著者"],
    isbn: null,
    edition: null,
    chapters: Array.from({ length: count }, (_, chapter) => ({
      id: `ch-${chapter + 1}`,
      title: `章 ${chapter + 1}`,
      pages: null,
      keyPoints: ["資料を分ける", "記録をつける", "探し方を決める"],
      summary: SUMMARY,
      questions: Array.from({ length: 10 }, (_, question) => ({
        id: `ch-${chapter + 1}-q-${question + 1}`,
        kind: question === 0 ? "multiple" : "single",
        prompt: `資料を見つける方法は何ですか (${question + 1})`,
        options: [
          { label: "目録で探す", correct: true },
          { label: "題名を知らずに探す", correct: false },
          { label: "棚の案内で探す", correct: question === 0 },
        ],
        explanation: EXPLANATION,
        page: "10",
      })),
    })),
  };
}

function answers(chapter: number, correctCount: number) {
  return sample().chapters[chapter].questions.map(({ id, kind }, index) => ({
    questionId: id,
    selected: index >= correctCount ? [1] : kind === "multiple" ? [2, 0] : [0],
  }));
}

describe("本 API", () => {
  let database: ReturnType<typeof sqliteD1>;
  let env: Env;
  let api: ReturnType<typeof mountTestApp>;
  let tokens: Record<string, string>;

  beforeEach(async () => {
    database = sqliteD1();
    database.sqlite.exec(`
      INSERT INTO tenants (id, name, created_at, updated_at) VALUES ('ses', 'SES', 1, 1);
      INSERT INTO profiles (id, tenant_id, display_name, email, role, created_at, books_enabled) VALUES
        ('owner', 'ses', '本の利用者', 'owner@example.com', 'student', 1, 1),
        ('other', 'ses', '別の利用者', 'other@example.com', 'student', 1, 1),
        ('off', 'ses', '利用設定がオフの人', 'off@example.com', 'student', 1, 0),
        ('admin', 'ses', '管理者', 'admin@example.com', 'admin', 1, 1);
    `);
    env = {
      DB: database.binding,
      AUTH_JWT_SECRET: SECRET,
      ANTHROPIC_API_KEY: "",
      ALLOWED_ORIGINS: "",
    };
    api = mountTestApp(env, adminRoute);
    api.app.route("/", booksRoute);
    tokens = Object.fromEntries(
      await Promise.all(
        ["owner", "other", "off", "admin"].map(
          async (id) => [id, await signAccessToken(SECRET, id, `${id}@example.com`)] as const,
        ),
      ),
    );
  });

  afterEach(() => database.sqlite.close());

  function send(path: string, method = "GET", body?: unknown, user = "owner") {
    return request(api.app, env, path, {
      method,
      token: tokens[user],
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }

  async function createBook() {
    const response = await send(`${PATH}/import`, "POST", sample());
    expect(response.status).toBe(201);
    const { id } = await json<{ id: string; mode: "create" }>(response);
    const detail = await json<BookDetail>(await send(`${PATH}/${id}`));
    return { id, path: `${PATH}/${id}`, chapters: detail.chapters };
  }

  async function chapterContentHash(chapterPath: string) {
    const { chapter } = await json<BookChapterView>(await send(chapterPath));
    return chapter.contentHash;
  }

  function count(table: string) {
    return database.sqlite.prepare(`SELECT count(*) AS n FROM ${table}`).get()?.n;
  }

  it("利用設定がオフなら capabilities 以外は 404 を返す", async () => {
    const { path, chapters } = await createBook();
    expect(await json(await send(`${PATH}/capabilities`, "GET", undefined, "off"))).toEqual({
      enabled: false,
    });
    expect(await json(await send(`${PATH}/capabilities`))).toEqual({ enabled: true });
    const chapter = `${path}/chapters/${chapters[0].id}`;
    for (const [url, method] of [
      [`${PATH}/mine`, "GET"],
      [`${PATH}/import`, "POST"],
      [path, "GET"],
      [chapter, "GET"],
      [`${chapter}/quiz`, "POST"],
      [path, "PATCH"],
      [path, "DELETE"],
    ]) {
      expect((await send(url, method, undefined, "off")).status).toBe(404);
    }
  });

  it("取り込み直しても本と章の ID・進捗・復習設定を保ち、確認では変更を書き込まない", async () => {
    const initial = await send(`${PATH}/import?dryRun=1`, "POST", sample());
    expect(initial.status).toBe(200);
    expect(await json(initial)).toMatchObject({
      mode: "create",
      title: TITLE,
      chapterCount: 2,
      questionCount: 20,
      warnings: expect.any(Array),
    });
    expect(count("books")).toBe(0);

    const { id, path, chapters } = await createBook();
    const chapterPath = `${path}/chapters/${chapters[0].id}`;
    expect((await send(chapterPath)).status).toBe(200);
    expect((await send(path, "PATCH", { reviewEnabled: false })).status).toBe(200);
    expect(await json(await send(`${PATH}/mine`))).toMatchObject([
      {
        id,
        title: TITLE,
        chapterCount: 2,
        passedChapterCount: 0,
        nextChapter: { id: chapters[0].id, key: chapters[0].key },
        reviewEnabled: false,
      },
    ]);
    const repeat = await send(`${PATH}/import`, "POST", sample());
    expect(repeat.status).toBe(200);
    expect(await json(repeat)).toEqual({ id, mode: "update" });
    expect(await json(await send(path))).toMatchObject({
      revision: 2,
      reviewEnabled: false,
      chapters: [
        { id: chapters[0].id, status: "opened", questionCount: 10 },
        { id: chapters[1].id, status: "new" },
      ],
    });

    const edited = sample(3);
    edited.chapters.splice(1, 1);
    edited.chapters[0].questions[0].prompt = "資料を見つけるにはどうしますか";
    edited.chapters[0].questions[1].explanation = "説明だけを補足します";
    edited.chapters[0].questions.push({ ...edited.chapters[0].questions[1], id: "q-new" });
    const preview = await json<BookImportPreview>(
      await send(`${PATH}/import?dryRun=1`, "POST", edited),
    );
    expect(preview).toMatchObject({
      mode: "update",
      chapterCount: 2,
      questionCount: 21,
      changes: {
        addedChapters: 1,
        removedChapters: 1,
        changedChapters: 1,
        unchangedChapters: 0,
        changedQuestions: 2,
      },
    });
    expect(await json(await send(path))).toMatchObject({
      revision: 2,
      chapters: [{ key: "ch-1" }, { key: "ch-2" }],
    });

    const removedChapterPath = `${path}/chapters/${chapters[1].id}`;
    const contentHash = await chapterContentHash(removedChapterPath);
    expect(
      (await send(`${removedChapterPath}/quiz`, "POST", { contentHash, answers: answers(1, 10) }))
        .status,
    ).toBe(200);
    expect((await send(`${PATH}/import`, "POST", edited)).status).toBe(200);
    expect(await json(await send(path))).toMatchObject({
      revision: 3,
      chapters: [
        { id: chapters[0].id, status: "opened", questionCount: 11 },
        { key: "ch-3", status: "new" },
      ],
    });
    expect(count("book_chapter_progress")).toBe(1);
    expect(count("book_quiz_attempts")).toBe(0);
  });

  it("100 章を D1 のバインド制限内で取り込む", async () => {
    expect((await send(`${PATH}/import`, "POST", sample(100))).status).toBe(201);
    expect(count("book_chapters")).toBe(100);
  });

  it("形式エラーは 400、上限を超える申告と実バイト数は 413 を返す", async () => {
    const invalid = await send(`${PATH}/import`, "POST", { format: "invalid" });
    expect(invalid.status).toBe(400);
    expect(await json(invalid)).toMatchObject({
      error: expect.any(String),
      errors: expect.arrayContaining([expect.any(String)]),
    });
    const endpoint = `${PATH}/import`;
    const declared = await request(api.app, env, endpoint, {
      method: "POST",
      token: tokens.owner,
      body: "{}",
      headers: { "Content-Length": String(BOOK_PACKAGE_LIMITS.maxBytes + 1) },
    });
    expect(declared.status).toBe(413);
    const body = JSON.stringify("あ".repeat(Math.ceil(BOOK_PACKAGE_LIMITS.maxBytes / 3)));
    for (const headers of [undefined, { "Content-Length": "1" }]) {
      expect(
        (
          await request(api.app, env, endpoint, {
            method: "POST",
            token: tokens.owner,
            body,
            headers,
          })
        ).status,
      ).toBe(413);
    }
    expect(count("books")).toBe(0);
  });

  it("確認だけの取り込みにも利用者 ID のレート制限をかける", async () => {
    const limit = vi
      .fn()
      .mockResolvedValueOnce({ success: true })
      .mockResolvedValueOnce({ success: false })
      .mockResolvedValueOnce({ success: true });
    env.BOOK_IMPORT_RATE_LIMITER = { limit } as RateLimit;
    expect((await send(`${PATH}/import?dryRun=1`, "POST", sample())).status).toBe(200);
    expect((await send(`${PATH}/import`, "POST", sample())).status).toBe(429);
    expect((await send(`${PATH}/import`, "POST", sample(), "other")).status).toBe(201);
    expect(limit.mock.calls).toEqual([[{ key: "owner" }], [{ key: "owner" }], [{ key: "other" }]]);
  });

  it("他人の本と別の本の章は、管理者にも返さない", async () => {
    const { path, chapters } = await createBook();
    const chapterPath = `${path}/chapters/${chapters[0].id}`;
    const contentHash = database.sqlite
      .prepare("SELECT content_hash FROM book_chapters WHERE id = ?")
      .get(chapters[0].id)?.content_hash;
    const submission = { contentHash, answers: answers(0, 10) };
    for (const user of ["other", "admin"]) {
      expect(await json(await send(`${PATH}/mine`, "GET", undefined, user))).toEqual([]);
      for (const [url, method, body] of [
        [path, "GET", undefined],
        [chapterPath, "GET", undefined],
        [`${chapterPath}/quiz`, "POST", submission],
        [path, "PATCH", { reviewEnabled: false }],
        [path, "DELETE", undefined],
      ] as const) {
        expect((await send(url, method, body, user)).status).toBe(404);
      }
    }
    const another = sample();
    another.id = crypto.randomUUID();
    const additional = await json<{ id: string }>(await send(`${PATH}/import`, "POST", another));
    const wrong = `${PATH}/${additional.id}/chapters/${chapters[0].id}`;
    expect((await send(wrong)).status).toBe(404);
    expect((await send(`${wrong}/quiz`, "POST", submission)).status).toBe(404);
    expect(count("book_chapter_progress")).toBe(0);
    expect(count("book_quiz_attempts")).toBe(0);
  });

  it("章の取得時は正解と解説を隠し、初めて開いた日時を保つ", async () => {
    const { path, chapters } = await createBook();
    const chapterPath = `${path}/chapters/${chapters[1].id}`;
    const response = await send(chapterPath);
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    const view = await json<BookChapterView>(response);
    expect(view).toMatchObject({
      chapter: { summary: SUMMARY, contentHash: expect.stringMatching(/^[a-f0-9]{64}$/) },
      prevChapterId: chapters[0].id,
      nextChapterId: null,
      progress: { status: "opened", bestScore: null },
    });
    expect(view.questions[0]).toEqual({
      id: "ch-2-q-1",
      kind: "multiple",
      prompt: "資料を見つける方法は何ですか (1)",
      options: [
        { label: "目録で探す" },
        { label: "題名を知らずに探す" },
        { label: "棚の案内で探す" },
      ],
      page: "10",
    });
    expect(JSON.stringify(view)).not.toContain(EXPLANATION);
    const opened = () =>
      database.sqlite.prepare("SELECT opened_at FROM book_chapter_progress").get()?.opened_at;
    expect(opened()).toBeTypeOf("number");
    database.sqlite.exec("UPDATE book_chapter_progress SET opened_at = 1");
    expect((await send(chapterPath)).status).toBe(200);
    expect(opened()).toBe(1);
  });

  it("章を開き直すと last_opened_at だけ更新し、/mine の lastOpenedAt も新しくなる", async () => {
    const { path, chapters } = await createBook();
    const chapterPath = `${path}/chapters/${chapters[0].id}`;
    expect((await send(chapterPath)).status).toBe(200);
    // 初回の閲覧が古い日時だったことにする。
    database.sqlite.exec(
      "UPDATE book_chapter_progress SET opened_at = 1000, last_opened_at = 1000",
    );
    expect((await send(chapterPath)).status).toBe(200);
    expect(
      database.sqlite.prepare("SELECT opened_at, last_opened_at FROM book_chapter_progress").get(),
    ).toEqual({ opened_at: 1000, last_opened_at: expect.any(Number) });
    const [summary] = await json<{ lastOpenedAt: string }[]>(await send(`${PATH}/mine`));
    expect(Date.parse(summary.lastOpenedAt)).toBeGreaterThan(1000);
  });

  it("古い要求の閲覧が、新しい last_opened_at を戻さない", async () => {
    const { path, chapters } = await createBook();
    const chapterPath = `${path}/chapters/${chapters[0].id}`;
    expect((await send(chapterPath)).status).toBe(200);
    // いまより先の時刻が記録済み (新しい閲覧が先に確定した状態)。
    const future = Date.now() + 60_000;
    database.sqlite.exec(`UPDATE book_chapter_progress SET last_opened_at = ${future}`);
    expect((await send(chapterPath)).status).toBe(200);
    expect(
      database.sqlite.prepare("SELECT last_opened_at FROM book_chapter_progress").get(),
    ).toEqual({ last_opened_at: future });
    // 既存が NULL でも更新できる。
    database.sqlite.exec("UPDATE book_chapter_progress SET last_opened_at = NULL");
    expect((await send(chapterPath)).status).toBe(200);
    expect(
      database.sqlite.prepare("SELECT last_opened_at FROM book_chapter_progress").get(),
    ).toEqual({ last_opened_at: expect.any(Number) });
  });

  it("章の前後は章順で返し、本の続きは最初の未合格の章を返す", async () => {
    const { path, chapters } = await createBook();
    const first = await json<BookChapterView>(await send(`${path}/chapters/${chapters[0].id}`));
    const last = await json<BookChapterView>(await send(`${path}/chapters/${chapters[1].id}`));
    expect(first).toMatchObject({ prevChapterId: null, nextChapterId: chapters[1].id });
    expect(last).toMatchObject({ prevChapterId: chapters[0].id, nextChapterId: null });
    expect(await json<BookDetail>(await send(path))).toMatchObject({
      nextChapterId: chapters[0].id,
    });
  });

  it("全問を採点し、初回合格と最高点を保って全章合格を返す", async () => {
    const { path, chapters } = await createBook();
    const chapterPaths = chapters.map(({ id }) => `${path}/chapters/${id}`);
    const hashes = await Promise.all(chapterPaths.map(chapterContentHash));
    const quiz = (chapter: number) => `${chapterPaths[chapter]}/quiz`;
    const incomplete = answers(0, 7).slice(0, -1);
    const duplicate = [...incomplete, incomplete[0]];
    const badOption = answers(0, 7);
    badOption[0].selected = [99];
    for (const invalid of [incomplete, duplicate, badOption]) {
      expect(
        (await send(quiz(0), "POST", { contentHash: hashes[0], answers: invalid })).status,
      ).toBe(400);
    }
    expect(count("book_quiz_attempts")).toBe(0);
    const submit = async (chapter: number, correct: number) =>
      json<BookQuizResult>(
        await send(quiz(chapter), "POST", {
          contentHash: hashes[chapter],
          answers: answers(chapter, correct),
        }),
      );
    expect(await submit(0, 6)).toMatchObject({
      score: 60,
      passed: false,
      chapterPassedNow: false,
      bookCompleted: false,
      nextChapterId: chapters[0].id,
    });
    const pass = await submit(0, 7);
    expect(pass).toMatchObject({
      score: 70,
      passScore: 70,
      passed: true,
      chapterPassedNow: true,
      bookCompleted: false,
      nextChapterId: chapters[1].id,
    });
    expect(pass.results[0]).toEqual({
      questionId: "ch-1-q-1",
      correct: true,
      correctOptions: [0, 2],
      explanation: EXPLANATION,
      page: "10",
    });
    database.sqlite
      .prepare("UPDATE book_chapter_progress SET passed_at = 1 WHERE chapter_id = ?")
      .run(chapters[0].id);
    expect(await submit(0, 10)).toMatchObject({ score: 100, chapterPassedNow: false });
    expect(await submit(0, 5)).toMatchObject({ score: 50, chapterPassedNow: false });
    expect(
      database.sqlite
        .prepare("SELECT passed_at, best_score FROM book_chapter_progress WHERE chapter_id = ?")
        .get(chapters[0].id),
    ).toEqual({ passed_at: 1, best_score: 100 });
    expect(await submit(1, 10)).toMatchObject({
      chapterPassedNow: true,
      bookCompleted: true,
      nextChapterId: null,
    });
    expect(await json(await send(`${PATH}/mine`))).toMatchObject([
      { chapterCount: 2, passedChapterCount: 2, nextChapter: null },
    ]);
    expect(count("book_quiz_attempts")).toBe(5);
    // 2 章 × 10 問。受験を記録できた章の問題は復習カードになる。
    expect(count("review_cards")).toBe(20);
  });

  it("章に初めて合格した受験だけを、日別・時間帯別の学習ログの完了レッスンに足す", async () => {
    const { path, chapters } = await createBook();
    const chapterPaths = chapters.map(({ id }) => `${path}/chapters/${id}`);
    const hashes = await Promise.all(chapterPaths.map(chapterContentHash));
    const submit = (chapter: number, correct: number) =>
      send(`${chapterPaths[chapter]}/quiz`, "POST", {
        contentHash: hashes[chapter],
        answers: answers(chapter, correct),
      });
    const logged = () => ({
      days: database.sqlite
        .prepare("SELECT sum(completed_lessons) AS n FROM study_activity WHERE user_id = ?")
        .get("owner") as { n: number | null },
      hours: database.sqlite
        .prepare("SELECT sum(completed_lessons) AS n FROM study_activity_hours WHERE user_id = ?")
        .get("owner") as { n: number | null },
    });
    expect((await submit(0, 6)).status).toBe(200);
    expect(logged()).toEqual({ days: { n: null }, hours: { n: null } });
    expect((await submit(0, 7)).status).toBe(200);
    expect(logged()).toEqual({ days: { n: 1 }, hours: { n: 1 } });
    // ホームの「本の続き」用に、次の章の番号と最後に開いた日時を返す。
    expect(await json(await send(`${PATH}/mine`))).toMatchObject([
      { nextChapterNumber: 2, lastOpenedAt: expect.any(String) },
    ]);
    for (const correct of [10, 5]) expect((await submit(0, correct)).status).toBe(200);
    expect(logged()).toEqual({ days: { n: 1 }, hours: { n: 1 } });
    expect((await submit(1, 10)).status).toBe(200);
    expect(logged()).toEqual({ days: { n: 2 }, hours: { n: 2 } });
  });

  it("__proto__ と constructor の問題にも採点結果に元のページを返す", async () => {
    const book = sample(1);
    const { questions } = book.chapters[0];
    questions[0].id = "__proto__";
    questions[0].page = "12–13";
    questions[1].id = "constructor";
    questions[1].page = "24";

    const imported = await send(`${PATH}/import`, "POST", book);
    expect(imported.status).toBe(201);
    const { id } = await json<{ id: string }>(imported);
    const path = `${PATH}/${id}`;
    const { chapters } = await json<BookDetail>(await send(path));
    const chapterPath = `${path}/chapters/${chapters[0].id}`;
    const response = await send(`${chapterPath}/quiz`, "POST", {
      contentHash: await chapterContentHash(chapterPath),
      answers: questions.map(({ id, kind }) => ({
        questionId: id,
        selected: kind === "multiple" ? [2, 0] : [0],
      })),
    });
    expect(response.status).toBe(200);
    const { results } = await json<BookQuizResult>(response);
    expect(results.map(({ questionId, page }) => ({ questionId, page }))).toEqual(
      questions.map(({ id, page }) => ({ questionId: id, page })),
    );
  });

  it("選択肢の並びが変わった章に古い版で送ると 409 を返し、受験と進捗を記録しない", async () => {
    const { path, chapters } = await createBook();
    const chapterPath = `${path}/chapters/${chapters[0].id}`;
    const contentHash = await chapterContentHash(chapterPath);
    const edited = sample();
    edited.chapters[0].questions[1].options.reverse();
    expect((await send(`${PATH}/import`, "POST", edited)).status).toBe(200);
    expect(await chapterContentHash(chapterPath)).not.toBe(contentHash);

    const progress = database.sqlite.prepare("SELECT * FROM book_chapter_progress");
    const before = progress.all();
    const response = await send(`${chapterPath}/quiz`, "POST", {
      contentHash,
      answers: answers(0, 10),
    });
    expect(response.status).toBe(409);
    expect(await json(response)).toMatchObject({ error: "章が更新されました。開き直してください" });
    expect(count("book_quiz_attempts")).toBe(0);
    expect(progress.all()).toEqual(before);
  });

  it("章の版がない、または文字列でない解答は 400 を返す", async () => {
    const { path, chapters } = await createBook();
    const quiz = `${path}/chapters/${chapters[0].id}/quiz`;
    for (const contentHash of [undefined, 123]) {
      const response = await send(quiz, "POST", { contentHash, answers: answers(0, 10) });
      expect(response.status).toBe(400);
      expect(await json(response)).toMatchObject({ error: "クイズの回答を確認してください" });
    }
    expect(count("book_quiz_attempts")).toBe(0);
    expect(count("book_chapter_progress")).toBe(0);
  });

  it("復習設定の PATCH と本の削除で関連する章・進捗・受験を扱う", async () => {
    const { path, chapters } = await createBook();
    expect((await send(path, "PATCH", { reviewEnabled: "false" })).status).toBe(400);
    expect(await json(await send(path, "PATCH", { reviewEnabled: false }))).toEqual({
      reviewEnabled: false,
    });
    expect(await json(await send(path))).toMatchObject({ reviewEnabled: false, revision: 1 });
    const chapterPath = `${path}/chapters/${chapters[0].id}`;
    const contentHash = await chapterContentHash(chapterPath);
    expect(
      (await send(`${chapterPath}/quiz`, "POST", { contentHash, answers: answers(0, 10) })).status,
    ).toBe(200);
    expect((await send(path, "DELETE")).status).toBe(204);
    expect((await send(path)).status).toBe(404);
    for (const table of ["books", "book_chapters", "book_chapter_progress", "book_quiz_attempts"]) {
      expect(count(table)).toBe(0);
    }
  });

  it("管理者が利用を切り替えられ、ユーザー詳細と監査ログに本の中身を出さない", async () => {
    await createBook();
    const toggle = "/api/admin/users/books";
    expect((await send(toggle, "POST", { userId: "owner", enabled: false })).status).toBe(403);
    expect(
      (await send(toggle, "POST", { userId: "missing", enabled: false }, "admin")).status,
    ).toBe(404);
    expect(
      (await send(toggle, "POST", { userId: "owner", enabled: "false" }, "admin")).status,
    ).toBe(400);
    expect((await send(toggle, "POST", { userId: "owner", enabled: false }, "admin")).status).toBe(
      200,
    );
    expect(await json(await send(`${PATH}/capabilities`))).toEqual({ enabled: false });
    const detail = await send("/api/admin/users/owner", "GET", undefined, "admin");
    expect(detail.status).toBe(200);
    const content = await detail.text();
    expect(JSON.parse(content)).toMatchObject({ profile: { booksEnabled: false } });
    for (const privateText of [
      TITLE,
      SUMMARY,
      EXPLANATION,
      sample().chapters[0].questions[0].prompt,
      "chapterCount",
    ]) {
      expect(content).not.toContain(privateText);
    }
    expect(
      database.sqlite
        .prepare("SELECT metadata FROM audit_logs WHERE action = 'user_books_toggle'")
        .all(),
    ).toEqual([{ metadata: '{"enabled":false}' }]);
    expect((await send(toggle, "POST", { userId: "owner", enabled: true }, "admin")).status).toBe(
      200,
    );
    expect(await json(await send(`${PATH}/capabilities`))).toEqual({ enabled: true });
  });

  it("管理者の受講者削除で本・章・進捗・受験も消す", async () => {
    const { path, chapters } = await createBook();
    const chapterPath = `${path}/chapters/${chapters[0].id}`;
    const contentHash = await chapterContentHash(chapterPath);
    expect(
      (await send(`${chapterPath}/quiz`, "POST", { contentHash, answers: answers(0, 10) })).status,
    ).toBe(200);
    const deleted = await send(
      "/api/admin/users/delete",
      "POST",
      {
        userId: "owner",
        confirmEmail: "owner@example.com",
      },
      "admin",
    );
    expect(deleted.status).toBe(200);
    for (const table of ["books", "book_chapters", "book_chapter_progress", "book_quiz_attempts"]) {
      expect(count(table)).toBe(0);
    }
  });
});
