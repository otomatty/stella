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
import { and, asc, desc, eq, isNull, sql } from "drizzle-orm";
import { Hono } from "hono";
import type { Db } from "../db/client.js";
import {
  bookChapterProgress,
  bookChapters,
  bookQuizAttempts,
  books,
  profiles,
} from "../db/schema.js";
import type { Env } from "../env.js";
import { ApiError, errorResponse, getCaller, requireReturning } from "../lib/authz.js";
import { chunk, rowsPerInsert } from "../lib/enrollment-bulk.js";
import { sha256Hex } from "../lib/lesson-revision.js";
import { isExactSelection } from "../lib/quiz-grading.js";
import { enforceBookImportRateLimit } from "../lib/rate-limit.js";
import { notInIds } from "../lib/sql-in.js";

export const booksRoute = new Hono<{
  Bindings: Env;
  Variables: { db: Db; userId: string; enabled: boolean };
}>();

const BOOKS_PATH = "/api/books";
const CHAPTER_PATH = "/api/books/:id/chapters/:chapterId";
const PASS_SCORE = 70;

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
      passedAt: bookChapterProgress.passedAt,
    })
    .from(books)
    .innerJoin(bookChapters, eq(bookChapters.bookId, books.id))
    .leftJoin(bookChapterProgress, progressFor(userId))
    .where(eq(books.ownerId, userId))
    .orderBy(desc(books.updatedAt), asc(books.id), asc(bookChapters.order));

  const summaries = new Map<string, BookSummary>();
  for (const { chapter, passedAt, updatedAt, ...book } of rows) {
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
    else summary.nextChapter ??= chapter;
  }
  return c.json([...summaries.values()]);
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
  const details = {
    title: book.title,
    authors: book.authors,
    isbn: book.isbn,
    edition: book.edition,
  };
  const ownerPackage = and(eq(books.ownerId, userId), eq(books.packageId, book.id));
  const saveBook = db
    .insert(books)
    .values({ ownerId: userId, packageId: book.id, ...details, createdAt: now, updatedAt: now })
    .onConflictDoUpdate({
      target: [books.ownerId, books.packageId],
      set: { ...details, revision: sql`${books.revision} + 1`, updatedAt: now },
    })
    .returning({ id: books.id, revision: books.revision });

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
      where ${ownerPackage}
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
    ),
  );
  const [saved] = await db.batch([
    saveBook,
    ...chunk(rows, perInsert).map(saveChapters),
    removeChapters,
  ]);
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
        select ${bookChapters.id}, ${userId}, ${now}, null, null
        from ${bookChapters} inner join ${books} on ${books.id} = ${bookChapters.bookId}
        where ${scope}
      `)
      .onConflictDoUpdate({
        target: [bookChapterProgress.chapterId, bookChapterProgress.userId],
        set: { openedAt: sql`excluded.opened_at` },
        setWhere: isNull(bookChapterProgress.openedAt),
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

function gradeAnswers(raw: unknown, questions: BookQuestion[]) {
  if (
    !raw ||
    typeof raw !== "object" ||
    !("answers" in raw) ||
    !Array.isArray(raw.answers) ||
    raw.answers.length !== questions.length
  ) {
    throw new ApiError("すべての問題に回答してください", 400);
  }
  const byId = new Map(questions.map((question) => [question.id, question]));
  return raw.answers.map((answer: unknown) => {
    if (
      !answer ||
      typeof answer !== "object" ||
      !("questionId" in answer) ||
      typeof answer.questionId !== "string" ||
      !("selected" in answer) ||
      !Array.isArray(answer.selected) ||
      !answer.selected.length
    ) {
      throw new ApiError("クイズの回答を確認してください", 400);
    }
    const question = byId.get(answer.questionId);
    if (
      !question ||
      (question.kind === "single" && answer.selected.length !== 1) ||
      new Set(answer.selected).size !== answer.selected.length ||
      !answer.selected.every(
        (index: unknown): index is number =>
          typeof index === "number" &&
          Number.isInteger(index) &&
          index >= 0 &&
          index < question.options.length,
      )
    ) {
      throw new ApiError("クイズの回答を確認してください", 400);
    }
    byId.delete(question.id);
    const correctOptions = question.options.flatMap(({ correct }, index) =>
      correct ? [index] : [],
    );
    return {
      questionId: question.id,
      selected: answer.selected as number[],
      correct: isExactSelection(new Set(correctOptions), new Set<number>(answer.selected)),
      correctOptions,
      explanation: question.explanation,
      page: question.page,
    };
  });
}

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

  const graded = gradeAnswers(body, chapter.questions);
  const score = Math.round((100 * graded.filter(({ correct }) => correct).length) / graded.length);
  const passed = score >= PASS_SCORE;
  const attemptId = crypto.randomUUID();
  const now = Date.now();
  const answers = graded.map(({ questionId, selected, correct }) => ({
    questionId,
    selected,
    correct,
  }));
  // 採点中に章が更新された場合は保存しない。初回合格と最高点も同じ batch 内で決める。
  const [[previous], recorded, , chapters] = await db.batch([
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
    db
      .insert(bookChapterProgress)
      .select(sql`
      select chapter_id, user_id, null, case when passed then submitted_at end, score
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
  ]);
  if (!previous) throw chapterNotFound();
  if (!recorded.length) throw new ApiError("章が更新されました。開き直してください", 409);
  const nextChapterId = nextUnpassedChapter(chapters);
  const result: BookQuizResult = {
    score,
    passed,
    passScore: PASS_SCORE,
    results: graded.map(({ selected: _selected, ...result }) => result),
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
