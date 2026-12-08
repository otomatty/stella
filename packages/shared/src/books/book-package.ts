import {
  READING_QUESTION_LIMITS,
  type ReadingQuestion,
  readReadingQuestion,
} from "../reading/question.js";
import { READING_MIN_TEXT_LENGTH, ReadingValidator } from "../reading/validator.js";

export { fenceOpening } from "../reading/markdown-check.js";
export type {
  ReadingQuestionKind as BookQuestionKind,
  ReadingQuestionOption as BookQuestionOption,
} from "../reading/question.js";
export { isReadingEntryId as isBookEntryId } from "../reading/validator.js";

export const BOOK_PACKAGE_FORMAT = "stella-book";
export const BOOK_PACKAGE_VERSION = 2;
export const BOOK_PACKAGE_EXTENSION = ".stellabook.json";

export const BOOK_PACKAGE_LIMITS = {
  maxBytes: 2_000_000,
  minTextLength: READING_MIN_TEXT_LENGTH,
  maxTitleLength: 200,
  maxAuthors: 10,
  maxAuthorLength: 100,
  isbn10Length: 10,
  isbn13Length: 13,
  maxEditionLength: 50,
  minChapters: 1,
  maxChapters: 100,
  minIdLength: READING_QUESTION_LIMITS.minIdLength,
  maxIdLength: READING_QUESTION_LIMITS.maxIdLength,
  maxPageLength: 50,
  minKeyPoints: 3,
  maxKeyPoints: 5,
  maxKeyPointLength: 200,
  maxSummaryLength: 4000,
  minQuestions: READING_QUESTION_LIMITS.minQuestions,
  maxQuestions: READING_QUESTION_LIMITS.maxQuestions,
  maxPromptLength: READING_QUESTION_LIMITS.maxPromptLength,
  minOptions: READING_QUESTION_LIMITS.minOptions,
  maxOptions: READING_QUESTION_LIMITS.maxOptions,
  maxLabelLength: READING_QUESTION_LIMITS.maxLabelLength,
  maxExplanationLength: READING_QUESTION_LIMITS.maxExplanationLength,
  singleCorrectOptions: READING_QUESTION_LIMITS.singleCorrectOptions,
  minMultipleCorrectOptions: READING_QUESTION_LIMITS.minMultipleCorrectOptions,
  minIncorrectOptions: READING_QUESTION_LIMITS.minIncorrectOptions,
  minOptionsForLengthWarning: 3,
  minQuestionsForLengthWarning: 5,
  longestCorrectWarningRatio: 0.7,
  shortSummaryLength: 300,
} as const;

const limits = BOOK_PACKAGE_LIMITS;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ISBN = new RegExp(
  `^(?:[0-9]{${limits.isbn10Length - 1}}[0-9X]|[0-9]{${limits.isbn13Length}})$`,
);
export type BookQuestion = ReadingQuestion & { page: string | null };

export interface BookChapter {
  id: string;
  title: string;
  pages: string | null;
  keyPoints: string[];
  summary: string;
  questions: BookQuestion[];
}

export interface BookPackage {
  format: typeof BOOK_PACKAGE_FORMAT;
  version: typeof BOOK_PACKAGE_VERSION;
  id: string;
  title: string;
  authors: string[];
  isbn: string | null;
  edition: string | null;
  chapters: BookChapter[];
}

export type BookParseResult<T> = { ok: true; value: T } | { ok: false; errors: string[] };

interface BookIds {
  chapters: Set<string>;
  questions: Set<string>;
}

function readBookChapter(
  input: unknown,
  field: string,
  validator: ReadingValidator,
  ids: BookIds,
): BookChapter | null {
  const chapter = validator.record(input, field, [
    "id",
    "title",
    "pages",
    "keyPoints",
    "summary",
    "questions",
  ]);
  if (!chapter) return null;

  const id = validator.id(chapter.id, `${field}.id`, ids.chapters);
  const title = validator.string(chapter.title, `${field}.title`, limits.maxTitleLength);
  const pages = validator.optionalString(chapter.pages, `${field}.pages`, limits.maxPageLength);
  const keyPoints = validator
    .list(chapter.keyPoints, `${field}.keyPoints`, limits.minKeyPoints, limits.maxKeyPoints)
    .map((point, index) =>
      validator.string(point, `${field}.keyPoints[${index}]`, limits.maxKeyPointLength, true),
    );
  const summary = validator.string(
    chapter.summary,
    `${field}.summary`,
    limits.maxSummaryLength,
    true,
  );
  const rawQuestions = validator.list(
    chapter.questions,
    `${field}.questions`,
    limits.minQuestions,
    limits.maxQuestions,
  );
  const questions: BookQuestion[] = [];
  for (const [index, rawQuestion] of rawQuestions.entries()) {
    const question = readReadingQuestion(
      rawQuestion,
      `${field}.questions[${index}]`,
      validator,
      ids.questions,
      { page: { maxLength: limits.maxPageLength } },
    );
    if (question) questions.push(question);
  }
  return { id, title, pages, keyPoints, summary, questions };
}

export function parseBookChapter(input: unknown, field: string): BookParseResult<BookChapter> {
  const validator = new ReadingValidator("book");
  const chapter = readBookChapter(input, field, validator, {
    chapters: new Set(),
    questions: new Set(),
  });
  if (!chapter || validator.errors.length) return { ok: false, errors: validator.errors };
  return { ok: true, value: chapter };
}

export function parseBookPackage(input: unknown): BookParseResult<BookPackage> {
  const validator = new ReadingValidator("book");
  const book = validator.record(input, "", [
    "format",
    "version",
    "id",
    "title",
    "authors",
    "isbn",
    "edition",
    "chapters",
  ]);
  if (!book) return { ok: false, errors: validator.errors };
  if (typeof book.format !== "string" || book.format.trim() !== BOOK_PACKAGE_FORMAT) {
    validator.add("format", `"${BOOK_PACKAGE_FORMAT}" を指定してください`);
  }
  if (book.version !== BOOK_PACKAGE_VERSION) {
    validator.add("version", `${BOOK_PACKAGE_VERSION} を指定してください`);
  }
  const id = typeof book.id === "string" ? book.id.trim().toLowerCase() : "";
  if (!UUID.test(id)) validator.add("id", "UUID を指定してください");
  const title = validator.string(book.title, "title", limits.maxTitleLength);
  const authors =
    book.authors === undefined
      ? []
      : validator
          .list(book.authors, "authors", 0, limits.maxAuthors)
          .map((author, index) =>
            validator.string(author, `authors[${index}]`, limits.maxAuthorLength),
          );
  let isbn: string | null = null;
  if (book.isbn !== undefined && book.isbn !== null) {
    isbn = typeof book.isbn === "string" ? book.isbn.replace(/[-\s]/g, "").toUpperCase() : "";
    if (!ISBN.test(isbn)) {
      validator.add(
        "isbn",
        `${limits.isbn10Length} 桁 (末尾は X も可) か ${limits.isbn13Length} 桁の ISBN を指定してください`,
      );
    }
  }
  const edition = validator.optionalString(book.edition, "edition", limits.maxEditionLength);
  const rawChapters = validator.list(
    book.chapters,
    "chapters",
    limits.minChapters,
    limits.maxChapters,
  );
  const chapters: BookChapter[] = [];
  const ids = { chapters: new Set<string>(), questions: new Set<string>() };
  for (const [index, rawChapter] of rawChapters.entries()) {
    const chapter = readBookChapter(rawChapter, `chapters[${index}]`, validator, ids);
    if (chapter) chapters.push(chapter);
  }
  if (validator.errors.length) return { ok: false, errors: validator.errors };
  const value: BookPackage = {
    format: BOOK_PACKAGE_FORMAT,
    version: BOOK_PACKAGE_VERSION,
    id,
    title,
    authors,
    isbn,
    edition,
    chapters,
  };
  return exceedsByteLimit(JSON.stringify(value)) ? bookTooLarge() : { ok: true, value };
}

function exceedsByteLimit(text: string): boolean {
  return text.length > limits.maxBytes || new TextEncoder().encode(text).length > limits.maxBytes;
}

function bookTooLarge(): BookParseResult<never> {
  return { ok: false, errors: [`book: UTF-8 で ${limits.maxBytes} バイトまでです`] };
}

export function parseBookPackageText(text: string): BookParseResult<BookPackage> {
  if (exceedsByteLimit(text)) return bookTooLarge();
  let input: unknown;
  try {
    input = JSON.parse(text);
  } catch {
    return { ok: false, errors: ["book: JSON として読めません"] };
  }
  return parseBookPackage(input);
}

export function bookPackageWarnings(pkg: BookPackage): string[] {
  let eligible = 0;
  const longestCorrect: string[] = [];
  for (const chapter of pkg.chapters) {
    for (const question of chapter.questions) {
      if (question.kind !== "single" || question.options.length < limits.minOptionsForLengthWarning)
        continue;
      eligible++;
      const correct = question.options.find((option) => option.correct);
      if (
        correct &&
        question.options.every(
          (option) => option.correct || option.label.length < correct.label.length,
        )
      ) {
        longestCorrect.push(`${chapter.id}/${question.id}`);
      }
    }
  }
  const warnings: string[] = [];
  if (
    eligible >= limits.minQuestionsForLengthWarning &&
    longestCorrect.length / eligible >= limits.longestCorrectWarningRatio
  ) {
    warnings.push(
      `本全体: 選択肢が ${limits.minOptionsForLengthWarning} 個以上の「1 つ選ぶ」問題 ${eligible} 問のうち、${longestCorrect.length} 問で正解がほかのどの選択肢よりも長いです (${longestCorrect.join("、")})`,
    );
  }
  for (const chapter of pkg.chapters) {
    const field = `章 ${chapter.id}「${chapter.title}」`;
    const missingPages = chapter.questions.filter((question) => question.page === null);
    if (missingPages.length) {
      warnings.push(
        `${field}: ページがない問題が ${missingPages.length} 問あります (${missingPages.map((question) => question.id).join("、")})`,
      );
    }
    if (chapter.summary.length < limits.shortSummaryLength) {
      warnings.push(`${field}: 要約が ${limits.shortSummaryLength} 文字未満です`);
    }
  }
  return warnings;
}

export function summarizeBookPackage(pkg: BookPackage) {
  return {
    chapterCount: pkg.chapters.length,
    questionCount: pkg.chapters.reduce((total, chapter) => total + chapter.questions.length, 0),
    chapters: pkg.chapters.map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      questionCount: chapter.questions.length,
      summaryLength: chapter.summary.length,
    })),
  };
}
