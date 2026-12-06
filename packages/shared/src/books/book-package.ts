export const BOOK_PACKAGE_FORMAT = "stella-book";
export const BOOK_PACKAGE_VERSION = 2;
export const BOOK_PACKAGE_EXTENSION = ".stellabook.json";

export const BOOK_PACKAGE_LIMITS = {
  maxBytes: 2_000_000,
  minTextLength: 1,
  maxTitleLength: 200,
  maxAuthors: 10,
  maxAuthorLength: 100,
  isbn10Length: 10,
  isbn13Length: 13,
  maxEditionLength: 50,
  minChapters: 1,
  maxChapters: 100,
  minIdLength: 1,
  maxIdLength: 64,
  maxPageLength: 50,
  minKeyPoints: 3,
  maxKeyPoints: 5,
  maxKeyPointLength: 200,
  maxSummaryLength: 4000,
  minQuestions: 3,
  maxQuestions: 20,
  maxPromptLength: 1000,
  minOptions: 2,
  maxOptions: 6,
  maxLabelLength: 500,
  maxExplanationLength: 2000,
  singleCorrectOptions: 1,
  minMultipleCorrectOptions: 2,
  minIncorrectOptions: 1,
  minOptionsForLengthWarning: 3,
  minQuestionsForLengthWarning: 5,
  longestCorrectWarningRatio: 0.7,
  shortSummaryLength: 300,
} as const;

const limits = BOOK_PACKAGE_LIMITS;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const BOOK_ENTRY_ID = new RegExp(`^[a-z0-9_-]{${limits.minIdLength},${limits.maxIdLength}}$`);
const ISBN = new RegExp(
  `^(?:[0-9]{${limits.isbn10Length - 1}}[0-9X]|[0-9]{${limits.isbn13Length}})$`,
);
export type BookQuestionKind = "single" | "multiple";

export interface BookQuestionOption {
  label: string;
  correct: boolean;
}

export interface BookQuestion {
  id: string;
  kind: BookQuestionKind;
  prompt: string;
  options: BookQuestionOption[];
  explanation: string;
  page: string | null;
}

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

export function isBookEntryId(value: unknown): value is string {
  return typeof value === "string" && BOOK_ENTRY_ID.test(value);
}

// フェンスの開始行か。バッククォートのフェンスは、開始行の残りにバッククォートを含められない。
export function fenceOpening(line: string): string | undefined {
  const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
  if (!marker) return undefined;
  return !marker[1].startsWith("`") || !marker[2].includes("`") ? marker[1] : undefined;
}

function stripFencedCode(text: string): string {
  let fence: string | undefined;
  return text
    .split(/\r\n?|\n/)
    .map((line) => {
      const marker = /^ {0,3}(`{3,}|~{3,})/.exec(line);
      if (fence) {
        if (marker?.[1].startsWith(fence) && !line.slice(marker[0].length).trim()) {
          fence = undefined;
        }
        return " ";
      }
      const opening = fenceOpening(line);
      if (opening) {
        fence = opening;
        return " ";
      }
      return line;
    })
    .join("\n");
}

function stripInlineCode(text: string): string {
  const runs = [...text.matchAll(/`+/g)];
  const nextByLength = new Map<number, number>();
  const closingRuns: (number | undefined)[] = [];
  for (let index = runs.length - 1; index >= 0; index--) {
    const length = runs[index][0].length;
    closingRuns[index] = nextByLength.get(length);
    nextByLength.set(length, index);
  }
  const parts: string[] = [];
  let start = 0;
  for (let index = 0; index < runs.length; index++) {
    const closing = closingRuns[index];
    if (closing === undefined) continue;
    parts.push(text.slice(start, runs[index].index), " ");
    start = runs[closing].index + runs[closing][0].length;
    index = closing;
  }
  parts.push(text.slice(start));
  return parts.join("");
}

function normalizeLabel(label: string): string {
  return label.trim().replace(/\s+/g, " ").toLowerCase();
}

function referenceLabels(paragraphs: string[]): Set<string> {
  const labels = new Set<string>();
  for (const paragraph of paragraphs) {
    for (const line of paragraph.split("\n")) {
      const definition = /^ {0,3}\[((?:[^[\]\\]|\\.)+)\]:/.exec(line);
      if (definition) labels.add(normalizeLabel(definition[1]));
    }
  }
  return labels;
}

// 角かっこの対応とエスケープを 1 回の走査で追い、`[` の位置から対応する `]` の位置への表を返す。
function bracketPairs(prose: string): Map<number, number> {
  const pairs = new Map<number, number>();
  const open: number[] = [];
  for (let index = 0; index < prose.length; index++) {
    const char = prose[index];
    if (char === "\\") index++;
    else if (char === "[") open.push(index);
    else if (char === "]") {
      const start = open.pop();
      if (start !== undefined) pairs.set(start, index);
    }
  }
  return pairs;
}

function hasMarkdownImage(text: string): boolean {
  if (!text.includes("![")) return false;
  const paragraphs = stripFencedCode(text)
    .split(/\n[ \t]*\n/)
    .map(stripInlineCode);
  const labels = referenceLabels(paragraphs);
  for (const prose of paragraphs) {
    const pairs = bracketPairs(prose);
    const lastParen = prose.lastIndexOf(")");
    const lastBracket = prose.lastIndexOf("]");
    for (let index = 0; index < prose.length; index++) {
      const char = prose[index];
      if (char === "\\") {
        index++;
        continue;
      }
      if (char !== "!" || prose[index + 1] !== "[") continue;
      const close = pairs.get(index + 1);
      if (close === undefined) continue;
      const delimiter = prose[close + 1];
      if (delimiter === "(") {
        if (lastParen >= close + 2) return true;
      } else if (delimiter === "[") {
        if (lastBracket >= close + 2) return true;
      } else if (labels.has(normalizeLabel(prose.slice(index + 2, close)))) {
        return true;
      }
    }
  }
  return false;
}

class BookValidator {
  readonly errors: string[] = [];

  add(field: string, message: string) {
    this.errors.push(`${field}: ${message}`);
  }

  record(input: unknown, field: string, keys: readonly string[]): Record<string, unknown> | null {
    if (typeof input !== "object" || input === null || Array.isArray(input)) {
      this.add(field || "book", "オブジェクトにしてください");
      return null;
    }
    for (const key of Object.keys(input)) {
      if (!keys.includes(key)) this.add(field ? `${field}.${key}` : key, "知らない項目です");
    }
    return Object.assign(Object.create(null), input);
  }

  list(input: unknown, field: string, min: number, max: number): unknown[] {
    if (!Array.isArray(input) || input.length < min || input.length > max) {
      const count = min === 0 ? `${max} 個まで` : `${min}〜${max} 個`;
      this.add(field, `${count}の配列にしてください`);
    }
    return Array.isArray(input) ? Array.from(input.slice(0, max)) : [];
  }

  string(input: unknown, field: string, max: number, markdown = false): string {
    const value = typeof input === "string" ? input.trim() : "";
    if (value.length < limits.minTextLength || value.length > max) {
      this.add(field, `${limits.minTextLength}〜${max} 文字で指定してください`);
    }
    if (markdown && hasMarkdownImage(value)) this.add(field, "画像の記法は使えません");
    return value;
  }

  optionalString(input: unknown, field: string, max: number): string | null {
    return input === undefined || input === null ? null : this.string(input, field, max);
  }

  unique(value: string, field: string, seen: Set<string>) {
    if (seen.has(value)) this.add(field, `${JSON.stringify(value)} が重複しています`);
    seen.add(value);
  }

  id(input: unknown, field: string, seen: Set<string>): string {
    const value = typeof input === "string" ? input.trim() : "";
    if (isBookEntryId(value)) this.unique(value, field, seen);
    else
      this.add(
        field,
        `英小文字・数字・-・_ の ${limits.minIdLength}〜${limits.maxIdLength} 文字で指定してください`,
      );
    return value;
  }
}

function readQuestion(
  input: unknown,
  field: string,
  validator: BookValidator,
  questionIds: Set<string>,
): BookQuestion | null {
  const question = validator.record(input, field, [
    "id",
    "kind",
    "prompt",
    "options",
    "explanation",
    "page",
  ]);
  if (!question) return null;

  const id = validator.id(question.id, `${field}.id`, questionIds);
  const kind = typeof question.kind === "string" ? question.kind.trim() : question.kind;
  if (kind !== "single" && kind !== "multiple") {
    validator.add(`${field}.kind`, '"single" か "multiple" を指定してください');
  }
  const prompt = validator.string(question.prompt, `${field}.prompt`, limits.maxPromptLength, true);
  const optionsField = `${field}.options`;
  const rawOptions = validator.list(
    question.options,
    optionsField,
    limits.minOptions,
    limits.maxOptions,
  );
  const options: BookQuestionOption[] = [];
  const labels = new Set<string>();
  let canCountAnswers = Array.isArray(question.options);
  for (const [index, inputOption] of rawOptions.entries()) {
    const at = `${optionsField}[${index}]`;
    const option = validator.record(inputOption, at, ["label", "correct"]);
    if (!option) {
      canCountAnswers = false;
      continue;
    }
    const label = validator.string(option.label, `${at}.label`, limits.maxLabelLength, true);
    if (label) validator.unique(label, `${at}.label`, labels);
    if (Object.hasOwn(option, "correct") && typeof option.correct !== "boolean") {
      validator.add(`${at}.correct`, "true か false を指定してください");
      canCountAnswers = false;
    }
    options.push({ label, correct: option.correct === true });
  }
  if (canCountAnswers) {
    const correctCount = options.filter((option) => option.correct).length;
    if (kind === "single" && correctCount !== limits.singleCorrectOptions) {
      validator.add(
        optionsField,
        `single の正解は ${limits.singleCorrectOptions} 個にしてください`,
      );
    }
    if (kind === "multiple" && correctCount < limits.minMultipleCorrectOptions) {
      validator.add(
        optionsField,
        `multiple の正解は ${limits.minMultipleCorrectOptions} 個以上にしてください`,
      );
    }
    if (options.length - correctCount < limits.minIncorrectOptions) {
      validator.add(
        optionsField,
        `不正解の選択肢を ${limits.minIncorrectOptions} 個以上入れてください`,
      );
    }
  }

  const explanation = validator.string(
    question.explanation,
    `${field}.explanation`,
    limits.maxExplanationLength,
    true,
  );
  const page = validator.optionalString(question.page, `${field}.page`, limits.maxPageLength);
  if (kind !== "single" && kind !== "multiple") return null;
  return { id, kind, prompt, options, explanation, page };
}

interface BookIds {
  chapters: Set<string>;
  questions: Set<string>;
}

function readBookChapter(
  input: unknown,
  field: string,
  validator: BookValidator,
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
    const question = readQuestion(
      rawQuestion,
      `${field}.questions[${index}]`,
      validator,
      ids.questions,
    );
    if (question) questions.push(question);
  }
  return { id, title, pages, keyPoints, summary, questions };
}

export function parseBookChapter(input: unknown, field: string): BookParseResult<BookChapter> {
  const validator = new BookValidator();
  const chapter = readBookChapter(input, field, validator, {
    chapters: new Set(),
    questions: new Set(),
  });
  if (!chapter || validator.errors.length) return { ok: false, errors: validator.errors };
  return { ok: true, value: chapter };
}

export function parseBookPackage(input: unknown): BookParseResult<BookPackage> {
  const validator = new BookValidator();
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
