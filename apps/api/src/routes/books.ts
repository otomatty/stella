import type {
  BookChapterProgress,
  BookChapterView,
  BookDetail,
  BookImportPreview,
  BookQuizResult,
  BookSummary,
} from "@stella/shared/books/book-api";
import {
  BOOK_PACKAGE_LIMITS,
  bookPackageWarnings,
  type BookPackage,
  type BookQuestion,
  parseBookPackageText,
} from "@stella/shared/books/book-package";
import { keptReadingQuestionIds } from "@stella/shared/reading/question";
import {
  gradeReadingAnswers,
  READING_PASS_SCORE,
  readingScore,
} from "@stella/shared/reading/grading";
import { and, asc, desc, eq, exists, sql } from "drizzle-orm";
import { Hono } from "hono";
import type { Db } from "../db/client.js";
import {
  bookChapterProgress,
  bookChapters,
  bookQuizAttempts,
  books,
  profiles,
  reviewCards,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { ApiError, errorResponse, getCaller, requireReturning } from "../lib/authz.js";
import { chunk, rowsPerInsert } from "../lib/enrollment-bulk.js";
import { buildFirstPassStudyActivity } from "../lib/study-activity.js";
import { buildReadingCardStatements, loadReadingCards } from "../lib/srs-cards.js";
import { sha256Hex } from "../lib/lesson-revision.js";
import { enforceBookImportRateLimit } from "../lib/rate-limit.js";
import { notInIds } from "../lib/sql-in.js";

export const booksRoute = new Hono<{
  Bindings: Env;
  Variables: { db: Db; userId: string; enabled: boolean };
}>();

const BOOKS_PATH = "/api/books";
const CHAPTER_PATH = "/api/books/:id/chapters/:chapterId";

function bookNotFound() {
  return new ApiError("本が見つかりません", 404);
}

function chapterNotFound() {
  return new ApiError("章が見つかりません", 404);
}

async function booksEnabled(db: Db, userId: string) {
  const [profile] = await db
    .select({ enabled: profiles.booksEnabled })
    .from(profiles)
    .where(eq(profiles.id, userId));
  return profile?.enabled ?? false;
}

booksRoute.use(`${BOOKS_PATH}/*`, async (c, next) => {
  c.header("Cache-Control", "no-store");
  try {
    const { caller, db } = await getCaller(c);
    const enabled = await booksEnabled(db, caller.id);
    if (!enabled && c.req.path !== `${BOOKS_PATH}/capabilities`) throw bookNotFound();
    c.set("db", db);
    c.set("userId", caller.id);
    c.set("enabled", enabled);
  } catch (error) {
    return errorResponse(c, error);
  }
  await next();
});

booksRoute.onError((error, c) => {
  // DB の例外には本の本文や回答などのバインド値が含まれる。
  if (!(error instanceof ApiError)) console.error("[books] 本の操作に失敗しました");
  return errorResponse(
    c,
    error instanceof ApiError ? error : new ApiError("内部エラーが発生しました", 500),
  );
});

booksRoute.get(`${BOOKS_PATH}/capabilities`, (c) => c.json({ enabled: c.var.enabled }));

const chapterHeading = {
  id: bookChapters.id,
  key: bookChapters.key,
  order: bookChapters.order,
  title: bookChapters.title,
  pages: bookChapters.pages,
};
const progressColumns = {
  openedAt: bookChapterProgress.openedAt,
  passedAt: bookChapterProgress.passedAt,
  bestScore: bookChapterProgress.bestScore,
};

function progressOf({
  openedAt,
  passedAt,
  bestScore,
}: {
  openedAt: Date | null;
  passedAt: Date | null;
  bestScore: number | null;
}): BookChapterProgress {
  return { status: passedAt ? "passed" : openedAt ? "opened" : "new", bestScore };
}

function progressFor(userId: string) {
  return and(
    eq(bookChapterProgress.chapterId, bookChapters.id),
    eq(bookChapterProgress.userId, userId),
  );
}

function ownedBook(userId: string, bookId: string) {
  return and(eq(books.id, bookId), eq(books.ownerId, userId));
}

function ownedChapter(userId: string, bookId: string, chapterId: string) {
  return and(ownedBook(userId, bookId), eq(bookChapters.id, chapterId));
}

function nextUnpassedChapter(chapters: { id: string; passedAt: Date | null }[]) {
  return chapters.find((chapter) => chapter.passedAt === null)?.id ?? null;
}

function chapterNavigation(db: Db, userId: string, bookId: string) {
  return db
    .select({ id: bookChapters.id, passedAt: bookChapterProgress.passedAt })
    .from(books)
    .innerJoin(bookChapters, eq(bookChapters.bookId, books.id))
    .leftJoin(bookChapterProgress, progressFor(userId))
    .where(ownedBook(userId, bookId))
    .orderBy(asc(bookChapters.order));
}

booksRoute.get(`${BOOKS_PATH}/mine`, async (c) => {
  const { db, userId } = c.var;
  const rows = await db
    .select({
      id: books.id,
      title: books.title,
      authors: books.authors,
      reviewEnabled: books.reviewEnabled,
      updatedAt: books.updatedAt,
      chapter: { id: bookChapters.id, key: bookChapters.key, title: bookChapters.title },
      openedAt: bookChapterProgress.openedAt,
      lastOpenedAt: bookChapterProgress.lastOpenedAt,
      passedAt: bookChapterProgress.passedAt,
    })
    .from(books)
    .innerJoin(bookChapters, eq(bookChapters.bookId, books.id))
    .leftJoin(bookChapterProgress, progressFor(userId))
    .where(eq(books.ownerId, userId))
    .orderBy(desc(books.updatedAt), asc(books.id), asc(bookChapters.order));

  const summaries = new Map<string, BookSummary>();
  const lastOpened = new Map<string, number>();
  for (const { chapter, openedAt, lastOpenedAt, passedAt, updatedAt, ...book } of rows) {
    let summary = summaries.get(book.id);
    if (!summary) {
      summary = {
        ...book,
        updatedAt: updatedAt.toISOString(),
        chapterCount: 0,
        passedChapterCount: 0,
        nextChapter: null,
      };
      summaries.set(book.id, summary);
    }
    summary.chapterCount++;
    if (passedAt) summary.passedChapterCount++;
    else if (!summary.nextChapter) {
      summary.nextChapter = chapter;
      summary.nextChapterNumber = summary.chapterCount;
    }
    // 章を開き直した日時を使う。古い行は last_opened_at が NULL なので初回の閲覧と合格で補う。
    const at = Math.max(
      lastOpenedAt?.getTime() ?? 0,
      openedAt?.getTime() ?? 0,
      passedAt?.getTime() ?? 0,
    );
    if (at > (lastOpened.get(book.id) ?? 0)) lastOpened.set(book.id, at);
  }
  return c.json(
    [...summaries.values()].map((summary) => ({
      ...summary,
      lastOpenedAt: lastOpened.has(summary.id)
        ? new Date(lastOpened.get(summary.id) ?? 0).toISOString()
        : null,
    })),
  );
});

async function readImportText(request: Request): Promise<string | null> {
  if (Number(request.headers.get("Content-Length")) > BOOK_PACKAGE_LIMITS.maxBytes) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  const chunks: string[] = [];
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > BOOK_PACKAGE_LIMITS.maxBytes) {
        await reader.cancel().catch(() => undefined);
        return null;
      }
      chunks.push(decoder.decode(value, { stream: true }));
    }
    chunks.push(decoder.decode());
    return chunks.join("");
  } finally {
    reader.releaseLock();
  }
}

type ImportedChapter = BookPackage["chapters"][number] & { order: number; contentHash: string };

async function prepareChapters(book: BookPackage): Promise<ImportedChapter[]> {
  return Promise.all(
    book.chapters.map(async (chapter, order) => {
      const { keyPoints, summary, questions } = chapter;
      const contentHash = await sha256Hex(JSON.stringify({ keyPoints, summary, questions }));
      return { ...chapter, order, contentHash };
    }),
  );
}

function changedQuestionCount(previous: BookQuestion[], incoming: BookQuestion[]) {
  const byId = new Map(previous.map((question) => [question.id, question]));
  return incoming.filter((question) => {
    const old = byId.get(question.id);
    return (
      !old ||
      old.prompt !== question.prompt ||
      JSON.stringify(old.options) !== JSON.stringify(question.options)
    );
  }).length;
}

async function previewImport(
  db: Db,
  userId: string,
  book: BookPackage,
  chapters: ImportedChapter[],
): Promise<BookImportPreview> {
  const existing = await db
    .select({
      key: bookChapters.key,
      contentHash: bookChapters.contentHash,
      questions: bookChapters.questions,
    })
    .from(books)
    .innerJoin(bookChapters, eq(bookChapters.bookId, books.id))
    .where(and(eq(books.ownerId, userId), eq(books.packageId, book.id)));
  const preview: BookImportPreview = {
    mode: existing.length ? "update" : "create",
    title: book.title,
    chapterCount: chapters.length,
    questionCount: chapters.reduce((total, chapter) => total + chapter.questions.length, 0),
    warnings: bookPackageWarnings(book),
  };
  if (existing.length) {
    const remaining = new Map(existing.map((chapter) => [chapter.key, chapter]));
    const changes = {
      addedChapters: 0,
      removedChapters: 0,
      changedChapters: 0,
      unchangedChapters: 0,
      changedQuestions: 0,
    };
    for (const chapter of chapters) {
      const old = remaining.get(chapter.id);
      remaining.delete(chapter.id);
      if (!old) changes.addedChapters++;
      else if (old.contentHash === chapter.contentHash) changes.unchangedChapters++;
      else {
        changes.changedChapters++;
        changes.changedQuestions += changedQuestionCount(old.questions, chapter.questions);
      }
    }
    changes.removedChapters = remaining.size;
    preview.changes = changes;
  }
  return preview;
}

async function saveImport(db: Db, userId: string, book: BookPackage, chapters: ImportedChapter[]) {
  const now = new Date();
  // この取り込みだけの印。同じ旧版・同じ時刻で始まった別の取り込みと、保存の成否を区別する。
  const importToken = crypto.randomUUID();
  const details = {
    title: book.title,
    authors: book.authors,
    isbn: book.isbn,
    edition: book.edition,
  };
  const ownerPackage = and(eq(books.ownerId, userId), eq(books.packageId, book.id));
  // 差分を読む。読んだ版 (revision) が今も現行のときだけ、この取り込みの書き込みをすべて効かせる。
  const [[before], previous] = await db.batch([
    db.select({ id: books.id, revision: books.revision }).from(books).where(ownerPackage),
    db
      .select({
        key: bookChapters.key,
        questions: bookChapters.questions,
      })
      .from(books)
      .innerJoin(bookChapters, eq(bookChapters.bookId, books.id))
      .where(ownerPackage),
  ]);
  const saveBook = db
    .insert(books)
    .values({
      ownerId: userId,
      packageId: book.id,
      ...details,
      importToken,
      createdAt: now,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: [books.ownerId, books.packageId],
      set: { ...details, importToken, revision: sql`${books.revision} + 1`, updatedAt: now },
      // 読んだ版が今も現行のときだけ上書きする。新規 (読んだときは行が無い) なのに
      // 先に別の取り込みが作っていた場合も上書きしない (戻りが空になり 409)。
      // 読んだあとに消されて別の id で作り直された本も上書きしない。読んだ本が消えていた
      // (行が無い) ときは INSERT が新しい本を作る。章もカードも消えているので、古い差分で
      // 消すカードは無い。
      setWhere: before ? and(eq(books.id, before.id), eq(books.revision, before.revision)) : sql`0`,
    })
    .returning({ id: books.id, revision: books.revision });
  // 後続の文は、先頭の saveBook がこの取り込みで本の行を書いたとき (行の取り込みの印が
  // この取り込みのもの) だけ効く。D1 の batch は 1 つのトランザクションなので、競合したときは
  // 何も書かれない。
  const savedByThisImport = eq(books.importToken, importToken);
  const bookSaved = exists(
    db.select({ one: sql`1` }).from(books).where(and(ownerPackage, savedByThisImport)),
  );

  // 本の ID は先頭の upsert 後に同じ batch 内で引く。同時に更新しても現行の行に書く。
  const rows = chapters.map(
    (chapter) => sql`
    select ${crypto.randomUUID()} as id, ${chapter.id} as key, ${chapter.order} as position,
      ${chapter.title} as title, ${chapter.pages} as pages,
      ${JSON.stringify(chapter.keyPoints)} as key_points, ${chapter.summary} as summary,
      ${JSON.stringify(chapter.questions)} as questions, ${chapter.contentHash} as content_hash
  `,
  );
  const saveChapters = (incoming: typeof rows) =>
    db
      .insert(bookChapters)
      .select(sql`
      select incoming.id, ${books.id}, incoming.key, incoming.position, incoming.title,
        incoming.pages, incoming.key_points, incoming.summary, incoming.questions,
        incoming.content_hash, ${now.getTime()}
      from (${sql.join(incoming, sql` union all `)}) incoming cross join ${books}
      where ${ownerPackage} and ${savedByThisImport}
    `)
      .onConflictDoUpdate({
        target: [bookChapters.bookId, bookChapters.key],
        set: {
          order: sql`excluded."order"`,
          title: sql`excluded.title`,
          pages: sql`excluded.pages`,
          keyPoints: sql`excluded.key_points`,
          summary: sql`excluded.summary`,
          questions: sql`excluded.questions`,
          contentHash: sql`excluded.content_hash`,
          updatedAt: now,
        },
      });
  const perInsert = rowsPerInsert((count) =>
    saveChapters(Array<(typeof rows)[number]>(count).fill(rows[0])),
  );
  const removeChapters = db.delete(bookChapters).where(
    and(
      eq(bookChapters.bookId, db.select({ id: books.id }).from(books).where(ownerPackage)),
      notInIds(
        bookChapters.key,
        chapters.map(({ id }) => id),
      ),
      bookSaved,
    ),
  );
  // 問題文・選択肢・正解が変わった問題と、消えた問題の復習カードは、章の更新と同じ batch で
  // 章の upsert より前に消す (ログは CASCADE)。解説・ページだけの変更はカードを保つ。消えた章は CASCADE で消える。
  const previousByKey = new Map(previous.map((chapter) => [chapter.key, chapter]));
  const removeCards = chapters.flatMap((chapter) => {
    const old = previousByKey.get(chapter.id)?.questions;
    if (!old) return [];
    const kept = keptReadingQuestionIds(old, chapter.questions);
    if (old.every(({ id }) => kept.includes(id))) return [];
    return [
      db.delete(reviewCards).where(
        and(
          eq(
            reviewCards.bookChapterId,
            db
              .select({ id: bookChapters.id })
              .from(bookChapters)
              .where(
                and(
                  eq(
                    bookChapters.bookId,
                    db.select({ id: books.id }).from(books).where(ownerPackage),
                  ),
                  eq(bookChapters.key, chapter.id),
                ),
              ),
          ),
          notInIds(reviewCards.questionKey, kept),
          bookSaved,
        ),
      ),
    ];
  });
  const [saved] = await db.batch([
    saveBook,
    ...removeCards,
    ...chunk(rows, perInsert).map(saveChapters),
    removeChapters,
  ]);
  // 読んだあとに別の取り込みが入った (saveBook が効かなかった) ときは何も書かれていない。
  if (saved.length === 0) {
    throw new ApiError("同時に更新されました。もう一度取り込んでください", 409);
  }
  const { id, revision } = requireReturning(saved, "本の取り込み");
  return { id, mode: revision === 1 ? ("create" as const) : ("update" as const) };
}

booksRoute.post(`${BOOKS_PATH}/import`, async (c) => {
  const { db, userId } = c.var;
  const limited = await enforceBookImportRateLimit(c, userId);
  if (limited) return limited;
  const text = await readImportText(c.req.raw);
  if (text === null) {
    return c.json({ error: `本のファイルは ${BOOK_PACKAGE_LIMITS.maxBytes} バイトまでです` }, 413);
  }
  const parsed = parseBookPackageText(text);
  if (!parsed.ok)
    return c.json(
      { error: "本のファイルを確認してください", errors: parsed.errors.slice(0, 10) },
      400,
    );
  const chapters = await prepareChapters(parsed.value);
  if (c.req.query("dryRun") === "1")
    return c.json(await previewImport(db, userId, parsed.value, chapters));
  const saved = await saveImport(db, userId, parsed.value, chapters);
  return c.json(saved, saved.mode === "create" ? 201 : 200);
});

booksRoute.get(`${BOOKS_PATH}/:id`, async (c) => {
  const { db, userId } = c.var;
  const bookId = c.req.param("id");
  const [[book], chapters] = await db.batch([
    db
      .select({
        id: books.id,
        title: books.title,
        authors: books.authors,
        isbn: books.isbn,
        edition: books.edition,
        reviewEnabled: books.reviewEnabled,
        revision: books.revision,
      })
      .from(books)
      .where(ownedBook(userId, bookId)),
    db
      .select({
        ...chapterHeading,
        ...progressColumns,
        questionCount: sql<number>`json_array_length(${bookChapters.questions})`,
      })
      .from(books)
      .innerJoin(bookChapters, eq(bookChapters.bookId, books.id))
      .leftJoin(bookChapterProgress, progressFor(userId))
      .where(ownedBook(userId, bookId))
      .orderBy(asc(bookChapters.order)),
  ]);
  if (!book) throw bookNotFound();
  const detail: BookDetail = {
    ...book,
    chapters: chapters.map(({ openedAt, passedAt, bestScore, ...chapter }) => ({
      ...chapter,
      ...progressOf({ openedAt, passedAt, bestScore }),
    })),
    nextChapterId: nextUnpassedChapter(chapters),
  };
  return c.json(detail);
});

booksRoute.get(CHAPTER_PATH, async (c) => {
  const { db, userId } = c.var;
  const { id: bookId, chapterId } = c.req.param();
  const scope = ownedChapter(userId, bookId, chapterId);
  const now = Date.now();
  const [, [row], chapters] = await db.batch([
    db
      .insert(bookChapterProgress)
      .select(sql`
        select ${bookChapters.id}, ${userId}, ${now}, null, null, ${now}
        from ${bookChapters} inner join ${books} on ${books.id} = ${bookChapters.bookId}
        where ${scope}
      `)
      .onConflictDoUpdate({
        target: [bookChapterProgress.chapterId, bookChapterProgress.userId],
        // opened_at は初回だけ、last_opened_at は開くたびに更新する (「本の続き」が使う)。
        set: {
          openedAt: sql`coalesce(${bookChapterProgress.openedAt}, excluded.opened_at)`,
          // 古い要求が新しい閲覧時刻を戻さない。
          lastOpenedAt: sql`max(coalesce(${bookChapterProgress.lastOpenedAt}, 0), excluded.last_opened_at)`,
        },
      }),
    db
      .select({
        book: {
          id: sql<string>`${books.id}`.as("book_id"),
          title: sql<string>`${books.title}`.as("book_title"),
        },
        chapter: {
          ...chapterHeading,
          keyPoints: bookChapters.keyPoints,
          summary: bookChapters.summary,
          contentHash: bookChapters.contentHash,
        },
        questions: bookChapters.questions,
        ...progressColumns,
      })
      .from(books)
      .innerJoin(bookChapters, eq(bookChapters.bookId, books.id))
      .leftJoin(bookChapterProgress, progressFor(userId))
      .where(scope),
    chapterNavigation(db, userId, bookId),
  ]);
  if (!row) throw chapterNotFound();
  const { book, chapter, questions, ...progress } = row;
  const position = chapters.findIndex(({ id }) => id === chapterId);
  const result: BookChapterView = {
    book,
    chapter,
    questions: questions.map(({ id, kind, prompt, options, page }) => ({
      id,
      kind,
      prompt,
      options: options.map(({ label }) => ({ label })),
      page,
    })),
    prevChapterId: chapters[position - 1]?.id ?? null,
    nextChapterId: chapters[position + 1]?.id ?? null,
    progress: progressOf(progress),
  };
  return c.json(result);
});

booksRoute.post(`${CHAPTER_PATH}/quiz`, async (c) => {
  const { db, userId } = c.var;
  const { id: bookId, chapterId } = c.req.param();
  const scope = ownedChapter(userId, bookId, chapterId);
  const [chapter] = await db
    .select({ questions: bookChapters.questions, contentHash: bookChapters.contentHash })
    .from(books)
    .innerJoin(bookChapters, eq(bookChapters.bookId, books.id))
    .where(scope);
  if (!chapter) throw chapterNotFound();

  const body = await c.req.json<{ contentHash?: unknown } | null>().catch(() => null);
  const contentHash = body?.contentHash;
  if (typeof contentHash !== "string") {
    throw new ApiError("クイズの回答を確認してください", 400);
  }
  if (contentHash !== chapter.contentHash) {
    throw new ApiError("章が更新されました。開き直してください", 409);
  }

  const grade = gradeReadingAnswers(body, chapter.questions);
  if (!grade.ok) throw new ApiError(grade.error, 400);
  const graded = grade.value;
  const { score, passed } = readingScore(graded);
  const attemptId = crypto.randomUUID();
  const now = Date.now();
  const answers = graded.map(({ questionId, selected, correct }) => ({
    questionId,
    selected,
    correct,
  }));
  const outcomes = graded.map(({ questionId, correct }) => ({ questionKey: questionId, correct }));
  const existingCards = await loadReadingCards(
    db,
    userId,
    { kind: "book", chapterId },
    outcomes.map((o) => o.questionKey),
  );
  // 採点中に章が更新された場合は保存しない。初回合格と最高点も同じ batch 内で決める。
  // 復習カードへの反映 (「復習に入れる」がオフでも作る) も同じ batch に入れ、受験とカードを
  // 一緒に確定する。
  const [[previous], recorded, , , , chapters] = await db.batch([
    db
      .select({ passedAt: bookChapterProgress.passedAt })
      .from(books)
      .innerJoin(bookChapters, eq(bookChapters.bookId, books.id))
      .leftJoin(bookChapterProgress, progressFor(userId))
      .where(scope),
    db
      .insert(bookQuizAttempts)
      .select(sql`
      select ${attemptId}, ${bookChapters.id}, ${userId}, ${score}, ${Number(passed)},
        ${JSON.stringify(answers)}, ${now}
      from ${bookChapters} inner join ${books} on ${books.id} = ${bookChapters.bookId}
      where ${scope} and ${eq(bookChapters.contentHash, contentHash)}
    `)
      .returning({ id: bookQuizAttempts.id }),
    // 章に初めて合格した受験なら、日別・時間帯別の学習ログに 1 件足す (進捗の upsert より前)。
    ...buildFirstPassStudyActivity(
      db,
      userId,
      sql`exists (
        select 1 from ${bookQuizAttempts} a
        where a.id = ${attemptId} and a.passed = 1
          and not exists (
            select 1 from ${bookChapterProgress} p
            where p.chapter_id = a.chapter_id and p.user_id = a.user_id and p.passed_at is not null
          )
      )`,
      now,
    ),
    db
      .insert(bookChapterProgress)
      .select(sql`
      select chapter_id, user_id, null, case when passed then submitted_at end, score, null
      from ${bookQuizAttempts} where ${eq(bookQuizAttempts.id, attemptId)}
    `)
      .onConflictDoUpdate({
        target: [bookChapterProgress.chapterId, bookChapterProgress.userId],
        set: {
          passedAt: sql`coalesce(${bookChapterProgress.passedAt}, excluded.passed_at)`,
          bestScore: sql`max(coalesce(${bookChapterProgress.bestScore}, 0), excluded.best_score)`,
        },
      }),
    chapterNavigation(db, userId, bookId),
    ...buildReadingCardStatements(
      db,
      userId,
      { kind: "book", chapterId },
      contentHash,
      attemptId,
      outcomes,
      existingCards,
      new Date(now),
    ),
  ]);
  if (!previous) throw chapterNotFound();
  if (!recorded.length) throw new ApiError("章が更新されました。開き直してください", 409);
  const nextChapterId = nextUnpassedChapter(chapters);
  const pages = new Map(chapter.questions.map(({ id, page }) => [id, page] as const));
  const result: BookQuizResult = {
    score,
    passed,
    passScore: READING_PASS_SCORE,
    results: graded.map(({ selected: _selected, ...result }) => ({
      ...result,
      page: pages.get(result.questionId) ?? null,
    })),
    chapterPassedNow: passed && previous.passedAt === null,
    bookCompleted: nextChapterId === null,
    nextChapterId,
  };
  return c.json(result);
});

booksRoute.patch(`${BOOKS_PATH}/:id`, async (c) => {
  const { db, userId } = c.var;
  const scope = ownedBook(userId, c.req.param("id"));
  const body = await c.req.json<{ reviewEnabled?: unknown } | null>().catch(() => null);
  if (typeof body?.reviewEnabled !== "boolean") {
    const [book] = await db.select({ id: books.id }).from(books).where(scope);
    if (!book) throw bookNotFound();
    throw new ApiError("reviewEnabled は真偽値である必要があります", 400);
  }
  const [updated] = await db
    .update(books)
    .set({ reviewEnabled: body.reviewEnabled })
    .where(scope)
    .returning({ reviewEnabled: books.reviewEnabled });
  if (!updated) throw bookNotFound();
  return c.json(updated);
});

booksRoute.delete(`${BOOKS_PATH}/:id`, async (c) => {
  const { db, userId } = c.var;
  const [deleted] = await db
    .delete(books)
    .where(ownedBook(userId, c.req.param("id")))
    .returning({ id: books.id });
  if (!deleted) throw bookNotFound();
  return c.body(null, 204);
});
