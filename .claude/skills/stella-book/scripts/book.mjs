// 生成したファイルです。手で直さず、bun run book:bundle で作り直してください。
// source-hash: 3074abfcb8668060f4bbd0a2cb41bc09cebfa58496084aaf54b1ccd4d5f05582
// packages/shared/scripts/book-package-cli.ts
import { dirname as dirname2, join as join2, resolve as resolve2 } from "node:path";
import { fileURLToPath } from "node:url";

// packages/shared/scripts/book-package-files.ts
import { randomUUID } from "node:crypto";
import {
  chmod,
  lstat,
  mkdir,
  open,
  readFile,
  readdir,
  readlink,
  realpath,
  rename,
  stat,
  unlink,
  writeFile
} from "node:fs/promises";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";

// packages/shared/src/reading/markdown-check.ts
function fenceOpening(line) {
  const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
  if (!marker)
    return;
  return !marker[1].startsWith("`") || !marker[2].includes("`") ? marker[1] : undefined;
}
function closeOpenFence(text) {
  let fence;
  for (const line of text.split(/\r\n?|\n/)) {
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (marker?.[1].startsWith(fence) && !marker[2].trim())
        fence = undefined;
      continue;
    }
    fence = fenceOpening(line);
  }
  return fence ? `${text}
${fence}` : text;
}
function stripFencedCode(text) {
  let fence;
  return text.split(/\r\n?|\n/).map((line) => {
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
  }).join(`
`);
}
function stripInlineCode(text) {
  const runs = [...text.matchAll(/`+/g)];
  const nextByLength = new Map;
  const closingRuns = [];
  for (let index = runs.length - 1;index >= 0; index--) {
    const length = runs[index][0].length;
    closingRuns[index] = nextByLength.get(length);
    nextByLength.set(length, index);
  }
  const parts = [];
  let start = 0;
  for (let index = 0;index < runs.length; index++) {
    const closing = closingRuns[index];
    if (closing === undefined)
      continue;
    parts.push(text.slice(start, runs[index].index), " ");
    start = runs[closing].index + runs[closing][0].length;
    index = closing;
  }
  parts.push(text.slice(start));
  return parts.join("");
}
function normalizeLabel(label) {
  return label.trim().replace(/\s+/g, " ").toLowerCase();
}
function referenceLabels(paragraphs) {
  const labels = new Set;
  for (const paragraph of paragraphs) {
    for (const line of paragraph.split(`
`)) {
      const definition = /^ {0,3}\[((?:[^[\]\\]|\\.)+)\]:/.exec(line);
      if (definition)
        labels.add(normalizeLabel(definition[1]));
    }
  }
  return labels;
}
function bracketPairs(prose) {
  const pairs = new Map;
  const open = [];
  for (let index = 0;index < prose.length; index++) {
    const char = prose[index];
    if (char === "\\")
      index++;
    else if (char === "[")
      open.push(index);
    else if (char === "]") {
      const start = open.pop();
      if (start !== undefined)
        pairs.set(start, index);
    }
  }
  return pairs;
}
function hasMarkdownImage(text) {
  if (!text.includes("!["))
    return false;
  const paragraphs = stripFencedCode(text).split(/\n[ \t]*\n/).map(stripInlineCode);
  const labels = referenceLabels(paragraphs);
  for (const prose of paragraphs) {
    const pairs = bracketPairs(prose);
    const lastParen = prose.lastIndexOf(")");
    const lastBracket = prose.lastIndexOf("]");
    for (let index = 0;index < prose.length; index++) {
      const char = prose[index];
      if (char === "\\") {
        index++;
        continue;
      }
      if (char !== "!" || prose[index + 1] !== "[")
        continue;
      const close = pairs.get(index + 1);
      if (close === undefined)
        continue;
      const delimiter = prose[close + 1];
      if (delimiter === "(") {
        if (lastParen >= close + 2)
          return true;
      } else if (delimiter === "[") {
        if (lastBracket >= close + 2)
          return true;
      } else if (labels.has(normalizeLabel(prose.slice(index + 2, close)))) {
        return true;
      }
    }
  }
  return false;
}

// packages/shared/src/reading/validator.ts
var READING_MIN_TEXT_LENGTH = 1;
var READING_ENTRY_ID_LIMITS = {
  minIdLength: 1,
  maxIdLength: 64
};
var { minIdLength, maxIdLength } = READING_ENTRY_ID_LIMITS;
var READING_ENTRY_ID = new RegExp(`^[a-z0-9_-]{${minIdLength},${maxIdLength}}$`);
function isReadingEntryId(value) {
  return typeof value === "string" && READING_ENTRY_ID.test(value);
}

class ReadingValidator {
  rootField;
  errors = [];
  constructor(rootField) {
    this.rootField = rootField;
  }
  add(field, message) {
    this.errors.push(`${field}: ${message}`);
  }
  record(input, field, keys) {
    if (typeof input !== "object" || input === null || Array.isArray(input)) {
      this.add(field || this.rootField, "オブジェクトにしてください");
      return null;
    }
    for (const key of Object.keys(input)) {
      if (!keys.includes(key))
        this.add(field ? `${field}.${key}` : key, "知らない項目です");
    }
    return Object.assign(Object.create(null), input);
  }
  list(input, field, min, max) {
    if (!Array.isArray(input) || input.length < min || input.length > max) {
      const count = min === 0 ? `${max} 個まで` : `${min}〜${max} 個`;
      this.add(field, `${count}の配列にしてください`);
    }
    return Array.isArray(input) ? Array.from(input.slice(0, max)) : [];
  }
  string(input, field, max, markdown = false) {
    const value = typeof input === "string" ? input.trim() : "";
    if (value.length < READING_MIN_TEXT_LENGTH || value.length > max) {
      this.add(field, `${READING_MIN_TEXT_LENGTH}〜${max} 文字で指定してください`);
    }
    if (markdown && hasMarkdownImage(value))
      this.add(field, "画像の記法は使えません");
    return value;
  }
  optionalString(input, field, max) {
    return input === undefined || input === null ? null : this.string(input, field, max);
  }
  unique(value, field, seen) {
    if (seen.has(value))
      this.add(field, `${JSON.stringify(value)} が重複しています`);
    seen.add(value);
  }
  id(input, field, seen) {
    const value = typeof input === "string" ? input.trim() : "";
    if (isReadingEntryId(value))
      this.unique(value, field, seen);
    else
      this.add(field, `英小文字・数字・-・_ の ${minIdLength}〜${maxIdLength} 文字で指定してください`);
    return value;
  }
}

// packages/shared/src/reading/question.ts
var READING_QUESTION_LIMITS = {
  ...READING_ENTRY_ID_LIMITS,
  minQuestions: 3,
  maxQuestions: 20,
  maxPromptLength: 1000,
  minOptions: 2,
  maxOptions: 6,
  maxLabelLength: 500,
  maxExplanationLength: 2000,
  singleCorrectOptions: 1,
  minMultipleCorrectOptions: 2,
  minIncorrectOptions: 1
};
var limits = READING_QUESTION_LIMITS;
var READING_QUESTION_WARNING_LIMITS = {
  minOptionsForLengthWarning: 3,
  minQuestionsForLengthWarning: 5,
  longestCorrectWarningRatio: 0.7
};
function longestCorrectAnswerWarning(field, groups) {
  const { minOptionsForLengthWarning, minQuestionsForLengthWarning, longestCorrectWarningRatio } = READING_QUESTION_WARNING_LIMITS;
  let eligible = 0;
  const longestCorrect = [];
  for (const { questions, idPrefix = "" } of groups) {
    for (const question of questions) {
      if (question.kind !== "single" || question.options.length < minOptionsForLengthWarning)
        continue;
      eligible++;
      const correct = question.options.find((option) => option.correct);
      if (correct && question.options.every((option) => option.correct || option.label.length < correct.label.length)) {
        longestCorrect.push(`${idPrefix}${question.id}`);
      }
    }
  }
  if (eligible >= minQuestionsForLengthWarning && longestCorrect.length / eligible >= longestCorrectWarningRatio) {
    return `${field}: 選択肢が ${minOptionsForLengthWarning} 個以上の「1 つ選ぶ」問題 ${eligible} 問のうち、${longestCorrect.length} 問で正解がほかのどの選択肢よりも長いです (${longestCorrect.join("、")})`;
  }
}
function readReadingQuestion(input, field, validator, questionIds, settings) {
  const keys = ["id", "kind", "prompt", "options", "explanation"];
  if (settings)
    keys.push("page");
  const question = validator.record(input, field, keys);
  if (!question)
    return null;
  const id = validator.id(question.id, `${field}.id`, questionIds);
  const kind = typeof question.kind === "string" ? question.kind.trim() : question.kind;
  if (kind !== "single" && kind !== "multiple") {
    validator.add(`${field}.kind`, '"single" か "multiple" を指定してください');
  }
  const prompt = validator.string(question.prompt, `${field}.prompt`, limits.maxPromptLength, true);
  const optionsField = `${field}.options`;
  const rawOptions = validator.list(question.options, optionsField, limits.minOptions, limits.maxOptions);
  const options = [];
  const labels = new Set;
  let canCountAnswers = Array.isArray(question.options);
  for (const [index, inputOption] of rawOptions.entries()) {
    const at = `${optionsField}[${index}]`;
    const option = validator.record(inputOption, at, ["label", "correct"]);
    if (!option) {
      canCountAnswers = false;
      continue;
    }
    const label = validator.string(option.label, `${at}.label`, limits.maxLabelLength, true);
    if (label)
      validator.unique(label, `${at}.label`, labels);
    if (Object.hasOwn(option, "correct") && typeof option.correct !== "boolean") {
      validator.add(`${at}.correct`, "true か false を指定してください");
      canCountAnswers = false;
    }
    options.push({ label, correct: option.correct === true });
  }
  if (canCountAnswers) {
    const correctCount = options.filter((option) => option.correct).length;
    if (kind === "single" && correctCount !== limits.singleCorrectOptions) {
      validator.add(optionsField, `single の正解は ${limits.singleCorrectOptions} 個にしてください`);
    }
    if (kind === "multiple" && correctCount < limits.minMultipleCorrectOptions) {
      validator.add(optionsField, `multiple の正解は ${limits.minMultipleCorrectOptions} 個以上にしてください`);
    }
    if (options.length - correctCount < limits.minIncorrectOptions) {
      validator.add(optionsField, `不正解の選択肢を ${limits.minIncorrectOptions} 個以上入れてください`);
    }
  }
  const explanation = validator.string(question.explanation, `${field}.explanation`, limits.maxExplanationLength, true);
  const page = settings ? validator.optionalString(question.page, `${field}.page`, settings.page.maxLength) : undefined;
  if (kind !== "single" && kind !== "multiple")
    return null;
  const result = { id, kind, prompt, options, explanation };
  return page === undefined ? result : { ...result, page };
}
function readReadingQuestions(input, field, validator, { min, max, questionIds = new Set, page }) {
  const rawQuestions = validator.list(input, field, min, max);
  const pageSettings = page ? { page } : undefined;
  const questions = [];
  for (const [index, rawQuestion] of rawQuestions.entries()) {
    const question = readReadingQuestion(rawQuestion, `${field}[${index}]`, validator, questionIds, pageSettings);
    if (question)
      questions.push(question);
  }
  return questions;
}

// packages/shared/src/books/book-package.ts
var BOOK_PACKAGE_FORMAT = "stella-book";
var BOOK_PACKAGE_VERSION = 2;
var BOOK_PACKAGE_EXTENSION = ".stellabook.json";
var BOOK_PACKAGE_LIMITS = {
  maxBytes: 2000000,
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
  ...READING_QUESTION_WARNING_LIMITS,
  shortSummaryLength: 300
};
var limits2 = BOOK_PACKAGE_LIMITS;
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var ISBN = new RegExp(`^(?:[0-9]{${limits2.isbn10Length - 1}}[0-9X]|[0-9]{${limits2.isbn13Length}})$`);
function readBookChapter(input, field, validator, ids) {
  const chapter = validator.record(input, field, [
    "id",
    "title",
    "pages",
    "keyPoints",
    "summary",
    "questions"
  ]);
  if (!chapter)
    return null;
  const id = validator.id(chapter.id, `${field}.id`, ids.chapters);
  const title = validator.string(chapter.title, `${field}.title`, limits2.maxTitleLength);
  const pages = validator.optionalString(chapter.pages, `${field}.pages`, limits2.maxPageLength);
  const keyPoints = validator.list(chapter.keyPoints, `${field}.keyPoints`, limits2.minKeyPoints, limits2.maxKeyPoints).map((point, index) => validator.string(point, `${field}.keyPoints[${index}]`, limits2.maxKeyPointLength, true));
  const summary = validator.string(chapter.summary, `${field}.summary`, limits2.maxSummaryLength, true);
  const questions = readReadingQuestions(chapter.questions, `${field}.questions`, validator, {
    min: limits2.minQuestions,
    max: limits2.maxQuestions,
    questionIds: ids.questions,
    page: { maxLength: limits2.maxPageLength }
  });
  return { id, title, pages, keyPoints, summary, questions };
}
function parseBookChapter(input, field) {
  const validator = new ReadingValidator("book");
  const chapter = readBookChapter(input, field, validator, {
    chapters: new Set,
    questions: new Set
  });
  if (!chapter || validator.errors.length)
    return { ok: false, errors: validator.errors };
  return { ok: true, value: chapter };
}
function parseBookPackage(input) {
  const validator = new ReadingValidator("book");
  const book = validator.record(input, "", [
    "format",
    "version",
    "id",
    "title",
    "authors",
    "isbn",
    "edition",
    "chapters"
  ]);
  if (!book)
    return { ok: false, errors: validator.errors };
  if (typeof book.format !== "string" || book.format.trim() !== BOOK_PACKAGE_FORMAT) {
    validator.add("format", `"${BOOK_PACKAGE_FORMAT}" を指定してください`);
  }
  if (book.version !== BOOK_PACKAGE_VERSION) {
    validator.add("version", `${BOOK_PACKAGE_VERSION} を指定してください`);
  }
  const id = typeof book.id === "string" ? book.id.trim().toLowerCase() : "";
  if (!UUID.test(id))
    validator.add("id", "UUID を指定してください");
  const title = validator.string(book.title, "title", limits2.maxTitleLength);
  const authors = book.authors === undefined ? [] : validator.list(book.authors, "authors", 0, limits2.maxAuthors).map((author, index) => validator.string(author, `authors[${index}]`, limits2.maxAuthorLength));
  let isbn = null;
  if (book.isbn !== undefined && book.isbn !== null) {
    isbn = typeof book.isbn === "string" ? book.isbn.replace(/[-\s]/g, "").toUpperCase() : "";
    if (!ISBN.test(isbn)) {
      validator.add("isbn", `${limits2.isbn10Length} 桁 (末尾は X も可) か ${limits2.isbn13Length} 桁の ISBN を指定してください`);
    }
  }
  const edition = validator.optionalString(book.edition, "edition", limits2.maxEditionLength);
  const rawChapters = validator.list(book.chapters, "chapters", limits2.minChapters, limits2.maxChapters);
  const chapters = [];
  const ids = { chapters: new Set, questions: new Set };
  for (const [index, rawChapter] of rawChapters.entries()) {
    const chapter = readBookChapter(rawChapter, `chapters[${index}]`, validator, ids);
    if (chapter)
      chapters.push(chapter);
  }
  if (validator.errors.length)
    return { ok: false, errors: validator.errors };
  const value = {
    format: BOOK_PACKAGE_FORMAT,
    version: BOOK_PACKAGE_VERSION,
    id,
    title,
    authors,
    isbn,
    edition,
    chapters
  };
  return exceedsByteLimit(JSON.stringify(value)) ? bookTooLarge() : { ok: true, value };
}
function exceedsByteLimit(text) {
  return text.length > limits2.maxBytes || new TextEncoder().encode(text).length > limits2.maxBytes;
}
function bookTooLarge() {
  return { ok: false, errors: [`book: UTF-8 で ${limits2.maxBytes} バイトまでです`] };
}
function parseBookPackageText(text) {
  if (exceedsByteLimit(text))
    return bookTooLarge();
  let input;
  try {
    input = JSON.parse(text);
  } catch {
    return { ok: false, errors: ["book: JSON として読めません"] };
  }
  return parseBookPackage(input);
}
function bookPackageWarnings(pkg) {
  const warnings = [];
  const lengthWarning = longestCorrectAnswerWarning("本全体", pkg.chapters.map(({ id, questions }) => ({ questions, idPrefix: `${id}/` })));
  if (lengthWarning)
    warnings.push(lengthWarning);
  for (const chapter of pkg.chapters) {
    const field = `章 ${chapter.id}「${chapter.title}」`;
    const missingPages = chapter.questions.filter((question) => question.page === null);
    if (missingPages.length) {
      warnings.push(`${field}: ページがない問題が ${missingPages.length} 問あります (${missingPages.map((question) => question.id).join("、")})`);
    }
    if (chapter.summary.length < limits2.shortSummaryLength) {
      warnings.push(`${field}: 要約が ${limits2.shortSummaryLength} 文字未満です`);
    }
  }
  return warnings;
}
function summarizeBookPackage(pkg) {
  return {
    chapterCount: pkg.chapters.length,
    questionCount: pkg.chapters.reduce((total, chapter) => total + chapter.questions.length, 0),
    chapters: pkg.chapters.map((chapter) => ({
      id: chapter.id,
      title: chapter.title,
      questionCount: chapter.questions.length,
      summaryLength: chapter.summary.length
    }))
  };
}

// packages/shared/src/books/book-preview.ts
function inline(text) {
  return text.replace(/\s*\r?\n\s*/g, " ");
}
function listItem(text) {
  return `- ${text.replace(/\r?\n/g, `
  `)}`;
}
function summaryBelowHeading(summary) {
  const lines = summary.split(/\r?\n/);
  const blocks = [];
  let shallowest = 6;
  let fence;
  for (let index = 0;index < lines.length; index++) {
    const line = lines[index];
    const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      if (marker?.[1].startsWith(fence) && !marker[2].trim())
        fence = undefined;
      blocks.push(line);
      continue;
    }
    const opening = fenceOpening(line);
    if (opening) {
      fence = opening;
      blocks.push(line);
      continue;
    }
    const heading = /^ {0,3}(#{1,6})(?=\s|$)(.*)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      blocks.push({ level, text: heading[2] });
      shallowest = Math.min(shallowest, level);
      continue;
    }
    const underline = /^ {0,3}(=+|-+)\s*$/.exec(lines[index + 1] ?? "");
    const blockMarker = /^ {0,3}(?:(?:[-+*>]|\d+[.)])\s|(?:-\s*){3,}$|(?:\*\s*){3,}$|(?:_\s*){3,}$)/;
    if (underline && /^ {0,3}\S/.test(line) && !blockMarker.test(line)) {
      const level = underline[1].startsWith("=") ? 1 : 2;
      blocks.push({ level, text: ` ${line.trim()}` });
      shallowest = Math.min(shallowest, level);
      index++;
      continue;
    }
    blocks.push(line);
  }
  if (fence)
    blocks.push(fence);
  return blocks.map((block) => typeof block === "string" ? block : `${"#".repeat(Math.min(6, block.level - shallowest + 4))}${block.text}`).join(`
`);
}
function renderBookPreview(pkg) {
  const sections = [`# ${inline(pkg.title)}`];
  const metadata = [];
  if (pkg.authors.length)
    metadata.push(`- 著者 ${pkg.authors.map(inline).join("、")}`);
  if (pkg.edition)
    metadata.push(`- 版 ${inline(pkg.edition)}`);
  if (pkg.isbn)
    metadata.push(`- ISBN ${pkg.isbn}`);
  if (metadata.length)
    sections.push(metadata.join(`
`));
  for (const chapter of pkg.chapters) {
    const pages = chapter.pages ? ` (${inline(chapter.pages)})` : "";
    sections.push(`## ${inline(chapter.title)}${pages}`);
    sections.push("### 要点", chapter.keyPoints.map(listItem).join(`
`));
    sections.push("### 要約", summaryBelowHeading(chapter.summary));
    sections.push("### 問題");
    for (const [index, question] of chapter.questions.entries()) {
      const kind = question.kind === "single" ? "1 つ選ぶ" : "すべて選ぶ";
      sections.push(`#### 問 ${index + 1} (${question.id} / ${kind})`, closeOpenFence(question.prompt));
      sections.push(question.options.map(({ label, correct }) => listItem(`${correct ? "✅ " : ""}${label}`)).join(`
`));
      sections.push(`**解説**

${closeOpenFence(question.explanation)}`);
      if (question.page)
        sections.push(`**ページ** ${inline(question.page)}`);
    }
  }
  return `${sections.join(`

`)}
`;
}

// packages/shared/scripts/book-package-files.ts
function fileError(field, message) {
  return { ok: false, errors: [`${field}: ${message}`] };
}
function isMissing(error) {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}
function isInside(parent, child) {
  const path = relative(parent, child);
  return path !== ".." && !path.startsWith(`..${sep}`) && !isAbsolute(path);
}
async function resolvedWritePath(input) {
  const path = resolve(input);
  try {
    return await realpath(path);
  } catch (error) {
    if (!isMissing(error))
      return path;
  }
  const parent = dirname(path);
  if (parent === path)
    return path;
  const target = await readlink(path).catch(() => null);
  if (target !== null)
    return resolvedWritePath(resolve(parent, target));
  return join(await resolvedWritePath(parent), basename(path));
}
async function findStellaRepository(start) {
  let folder = resolve(start);
  while (true) {
    const marker = join(folder, "packages/shared/src/books/book-package.ts");
    if ((await stat(marker).catch(() => null))?.isFile())
      return folder;
    const parent = dirname(folder);
    if (parent === folder)
      return null;
    folder = parent;
  }
}
async function repositoryWriteError(repo, path) {
  const message = `${path}: STELLA のリポジトリの中には書き出せません。作業フォルダーはリポジトリの外に置いてください`;
  const target = await resolvedWritePath(path);
  const replaced = join(await resolvedWritePath(dirname(path)), basename(path));
  if (repo === null) {
    const found = await findStellaRepository(target) ?? await findStellaRepository(replaced);
    return found === null ? null : message;
  }
  const realRepo = await resolvedWritePath(repo);
  if (isInside(repo, path) || isInside(realRepo, target) || isInside(realRepo, replaced)) {
    return message;
  }
  return null;
}
function bookPackageOutputPath(folder) {
  return join(folder, `${basename(folder)}${BOOK_PACKAGE_EXTENSION}`);
}
function bookPreviewOutputPath(path) {
  const base = path.endsWith(BOOK_PACKAGE_EXTENSION) ? path.slice(0, -BOOK_PACKAGE_EXTENSION.length) : path;
  return `${base}.stellabook.preview.md`;
}
function jsonText(input) {
  return `${JSON.stringify(input, null, 2)}
`;
}
async function readText(path) {
  try {
    return { ok: true, value: await readFile(path, "utf8") };
  } catch (error) {
    return fileError(path, isMissing(error) ? "ファイルがありません" : "ファイルを読めません");
  }
}
async function readTextUpTo(path, maxBytes) {
  try {
    const handle = await open(path, "r");
    try {
      const limit = maxBytes + 1;
      const buffer = Buffer.alloc(limit);
      let length = 0;
      while (length < limit) {
        const { bytesRead } = await handle.read(buffer, length, limit - length, null);
        if (bytesRead === 0)
          break;
        length += bytesRead;
      }
      if (length > maxBytes)
        return fileError(path, `UTF-8 で ${maxBytes} バイトまでです`);
      return { ok: true, value: buffer.toString("utf8", 0, length) };
    } finally {
      await handle.close();
    }
  } catch (error) {
    return fileError(path, isMissing(error) ? "ファイルがありません" : "ファイルを読めません");
  }
}
async function readJson(path) {
  const result = await readText(path);
  if (!result.ok)
    return result;
  try {
    return { ok: true, value: JSON.parse(result.value) };
  } catch {
    return fileError(path, "JSON として読めません");
  }
}
async function writeText(path, text) {
  const temporary = join(dirname(path), `.${basename(path)}.${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, text, { flag: "wx" });
    const existing = await stat(path).catch((error) => {
      if (isMissing(error))
        return null;
      throw error;
    });
    if (existing)
      await chmod(temporary, existing.mode & 4095);
    await rename(temporary, path);
    return { ok: true, value: path };
  } catch {
    await unlink(temporary).catch(() => {
      return;
    });
    return fileError(path, "ファイルを書き出せません");
  }
}
async function newBookFolder(folder, title) {
  const path = join(folder, "book.json");
  const { minTextLength, maxTitleLength } = BOOK_PACKAGE_LIMITS;
  const trimmedTitle = title.trim();
  if (trimmedTitle.length < minTextLength || trimmedTitle.length > maxTitleLength) {
    return fileError(`${path}.title`, `${minTextLength}〜${maxTitleLength} 文字で指定してください`);
  }
  try {
    await lstat(path);
    return fileError(path, "すでにあります");
  } catch (error) {
    if (!isMissing(error))
      return fileError(path, "ファイルを確認できません");
  }
  try {
    await mkdir(join(folder, "chapters"), { recursive: true });
    const metadata = {
      format: BOOK_PACKAGE_FORMAT,
      version: BOOK_PACKAGE_VERSION,
      id: randomUUID(),
      title: trimmedTitle,
      chapters: []
    };
    await writeFile(path, jsonText(metadata), { flag: "wx" });
    return { ok: true, value: path };
  } catch (error) {
    const exists = error instanceof Error && "code" in error && error.code === "EEXIST" && "path" in error && error.path === path;
    return fileError(path, exists ? "すでにあります" : "作業フォルダーを準備できません");
  }
}
async function packBookFolder(folder, output = bookPackageOutputPath(folder)) {
  const bookPath = join(folder, "book.json");
  const chapterDir = join(folder, "chapters");
  const destination = await resolvedWritePath(output);
  if (relative(bookPath, output) === "" || isInside(chapterDir, output) || relative(await resolvedWritePath(bookPath), destination) === "" || isInside(await resolvedWritePath(chapterDir), destination)) {
    return fileError(output, "作業フォルダーの book.json と chapters には書き出せません");
  }
  const metadata = await readJson(bookPath);
  if (!metadata.ok)
    return metadata;
  if (typeof metadata.value !== "object" || metadata.value === null || Array.isArray(metadata.value)) {
    return fileError(bookPath, "オブジェクトにしてください");
  }
  const book = { ...metadata.value };
  const order = Object.hasOwn(book, "chapters") ? book.chapters : undefined;
  const errors = [];
  const chapterFiles = new Map;
  const listedFiles = new Set;
  const unavailable = new Set;
  const { minIdLength, maxIdLength } = BOOK_PACKAGE_LIMITS;
  if (Array.isArray(order)) {
    const chapters = [];
    for (const [index, rawId] of order.entries()) {
      const id = typeof rawId === "string" ? rawId.trim() : rawId;
      const field = `${bookPath}.chapters[${index}]`;
      chapters.push(null);
      if (index >= BOOK_PACKAGE_LIMITS.maxChapters) {
        if (isReadingEntryId(id))
          listedFiles.add(`${id}.json`);
        unavailable.add(index);
        continue;
      }
      if (!isReadingEntryId(id)) {
        errors.push(`${field}: 英小文字・数字・-・_ の ${minIdLength}〜${maxIdLength} 文字の章 ID を指定してください`);
        unavailable.add(index);
        continue;
      }
      const name = `${id}.json`;
      const path = join(chapterDir, name);
      if (listedFiles.has(name)) {
        errors.push(`${field}: ${JSON.stringify(id)} が重複しています`);
        unavailable.add(index);
        continue;
      }
      listedFiles.add(name);
      chapterFiles.set(index, path);
      if (relative(await resolvedWritePath(path), destination) === "") {
        return fileError(output, "作業フォルダーの book.json と chapters には書き出せません");
      }
      const chapter = await readJson(path);
      if (!chapter.ok) {
        errors.push(...chapter.errors);
        unavailable.add(index);
        continue;
      }
      const parsed = parseBookChapter(chapter.value, path);
      const raw = chapter.value;
      const chapterId = parsed.ok ? parsed.value.id : typeof raw === "object" && raw !== null && Object.hasOwn(raw, "id") && ("id" in raw) && typeof raw.id === "string" ? raw.id.trim() : undefined;
      if (chapterId !== undefined && chapterId !== id) {
        errors.push(`${path}.id: ファイル名と同じ ${JSON.stringify(id)} を指定してください`);
      }
      chapters[index] = parsed.ok ? parsed.value : raw;
    }
    book.chapters = chapters;
  }
  try {
    const entries = await readdir(chapterDir, { withFileTypes: true });
    for (const name of entries.filter((entry) => !entry.isDirectory()).map((entry) => entry.name).sort()) {
      if (name.endsWith(".json") && !listedFiles.has(name) && Array.isArray(order)) {
        errors.push(`${join(chapterDir, name)}: book.json の chapters にありません`);
      }
    }
  } catch (error) {
    if (!isMissing(error))
      errors.push(`${chapterDir}: フォルダーを読めません`);
  }
  const sizeMessage = `UTF-8 で ${BOOK_PACKAGE_LIMITS.maxBytes} バイトまでです`;
  const parsed = parseBookPackage(book);
  if (!parsed.ok) {
    for (const error of parsed.errors) {
      if (error === `book: ${sizeMessage}`) {
        errors.push(`${output}: ${sizeMessage}`);
        continue;
      }
      if (error.startsWith("chapters:") && Array.isArray(order) && order.length === 0) {
        errors.push(`${bookPath}.chapters: 章の id を並べてください (例 ["ch01"])。章のファイルは chapters/<id>.json に置きます`);
        continue;
      }
      const chapter = /^chapters\[(\d+)\]/.exec(error);
      if (chapter) {
        const index = Number(chapter[1]);
        if (unavailable.has(index))
          continue;
        const path = chapterFiles.get(index);
        if (path) {
          errors.push(`${path}${error.slice(chapter[0].length)}`);
          continue;
        }
      }
      errors.push(`${bookPath}.${error}`);
    }
    return { ok: false, errors };
  }
  if (errors.length)
    return { ok: false, errors };
  let packed = jsonText(parsed.value);
  if (Buffer.byteLength(packed, "utf8") > BOOK_PACKAGE_LIMITS.maxBytes) {
    packed = `${JSON.stringify(parsed.value)}
`;
    if (Buffer.byteLength(packed, "utf8") > BOOK_PACKAGE_LIMITS.maxBytes) {
      packed = JSON.stringify(parsed.value);
      if (Buffer.byteLength(packed, "utf8") > BOOK_PACKAGE_LIMITS.maxBytes) {
        return fileError(output, sizeMessage);
      }
    }
  }
  const written = await writeText(output, packed);
  if (!written.ok)
    return written;
  return { ok: true, value: { path: written.value, book: parsed.value } };
}
async function checkBookFile(path) {
  const info = await stat(path).catch(() => null);
  if (info && info.size > BOOK_PACKAGE_LIMITS.maxBytes) {
    return fileError(path, `UTF-8 で ${BOOK_PACKAGE_LIMITS.maxBytes} バイトまでです`);
  }
  const text = await readTextUpTo(path, BOOK_PACKAGE_LIMITS.maxBytes);
  if (!text.ok)
    return text;
  const result = parseBookPackageText(text.value);
  if (result.ok)
    return result;
  return {
    ok: false,
    errors: result.errors.map((error) => error.startsWith("book:") ? `${path}${error.slice("book".length)}` : `${path}.${error}`)
  };
}
async function unpackBookFile(input, folder) {
  const result = await checkBookFile(input);
  if (!result.ok)
    return result;
  const bookPath = join(folder, "book.json");
  const chapterDir = join(folder, "chapters");
  const { chapters, ...book } = result.value;
  const omitNull = (_key, value) => value === null ? undefined : value;
  let metadata;
  try {
    await mkdir(folder, { recursive: true });
    metadata = await open(bookPath, "wx");
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "EEXIST") {
      return fileError(bookPath, "すでにあります");
    }
    return fileError(bookPath, "作業フォルダーを準備できません");
  }
  const written = [bookPath];
  let output = chapterDir;
  let complete = false;
  try {
    try {
      await mkdir(chapterDir, { recursive: true });
      const entries = await readdir(chapterDir, { withFileTypes: true });
      const existing = entries.find((entry) => !entry.isDirectory() && entry.name.endsWith(".json"));
      if (existing) {
        return fileError(join(chapterDir, existing.name), "章ファイルがすでにあります");
      }
      for (const chapter of chapters) {
        output = join(chapterDir, `${chapter.id}.json`);
        const file = await open(output, "wx");
        written.push(output);
        try {
          await file.writeFile(`${JSON.stringify(chapter, omitNull, 2)}
`);
        } finally {
          await file.close();
        }
      }
      output = bookPath;
      const contents = { ...book, chapters: chapters.map((chapter) => chapter.id) };
      await metadata.writeFile(`${JSON.stringify(contents, omitNull, 2)}
`);
    } finally {
      await metadata.close();
    }
    complete = true;
    return { ok: true, value: bookPath };
  } catch {
    return fileError(output, "ファイルを書き出せません");
  } finally {
    if (!complete) {
      for (const path of written.reverse())
        await unlink(path).catch(() => {
          return;
        });
    }
  }
}
async function previewBookFile(path, output = bookPreviewOutputPath(path)) {
  if (relative(path, output) === "" || relative(await resolvedWritePath(path), await resolvedWritePath(output)) === "") {
    return fileError(output, "入力ファイルと同じ場所には書き出せません");
  }
  if (output.toLowerCase().endsWith(".json")) {
    return fileError(output, "確認用の Markdown は .json には書き出せません");
  }
  const result = await checkBookFile(path);
  if (!result.ok)
    return result;
  return writeText(output, renderBookPreview(result.value));
}

// packages/shared/scripts/book-package-cli.ts
var usage = `使い方
  book new <フォルダー> --title <書名>
  book pack <フォルダー> [--out <ファイル>]
  book check <ファイル>
  book preview <ファイル> [--out <ファイル>]
  book unpack <ファイル> <フォルダー>`;
var repo = await findStellaRepository(dirname2(fileURLToPath(import.meta.url)));
function showSummary(book) {
  const summary = summarizeBookPackage(book);
  console.log(`${summary.chapterCount} 章・${summary.questionCount} 問`);
  for (const chapter of summary.chapters) {
    console.log(`  ${chapter.id} ${chapter.title} — ${chapter.questionCount} 問・要約 ${chapter.summaryLength} 文字`);
  }
  for (const warning of bookPackageWarnings(book))
    console.log(`警告 ${warning}`);
}
function showErrors(errors) {
  for (const error of errors)
    console.error(error.replace(/[\r\n]+/g, " "));
  return 1;
}
async function main(args) {
  const [command, target, flag, value, ...rest] = args;
  const hasOption = args.length === 4 && !!value;
  const noOption = args.length === 2;
  if (!target || target.startsWith("--") || rest.length > 0) {
    console.error(usage);
    return 1;
  }
  const cwd = process.env.INIT_CWD ?? process.cwd();
  const path = resolve2(cwd, target);
  if (command === "new" && hasOption && flag === "--title") {
    const error = await repositoryWriteError(repo, path);
    if (error)
      return showErrors([error]);
    const result = await newBookFolder(path, value);
    if (!result.ok)
      return showErrors(result.errors);
    console.log(result.value);
    return 0;
  }
  if (command === "check" && noOption) {
    const result = await checkBookFile(path);
    if (!result.ok)
      return showErrors(result.errors);
    showSummary(result.value);
    return 0;
  }
  if (command === "unpack" && args.length === 3 && flag && !flag.startsWith("--")) {
    const folder = resolve2(cwd, flag);
    const error = await repositoryWriteError(repo, folder) ?? await repositoryWriteError(repo, join2(folder, "chapters"));
    if (error)
      return showErrors([error]);
    const result = await unpackBookFile(path, folder);
    if (!result.ok)
      return showErrors(result.errors);
    console.log(result.value);
    return 0;
  }
  if ((command === "pack" || command === "preview") && (noOption || hasOption && flag === "--out" && !value.startsWith("--"))) {
    const output = noOption ? command === "pack" ? bookPackageOutputPath(path) : bookPreviewOutputPath(path) : resolve2(cwd, value);
    const error = await repositoryWriteError(repo, output);
    if (error)
      return showErrors([error]);
    if (command === "pack") {
      const result = await packBookFolder(path, output);
      if (!result.ok)
        return showErrors(result.errors);
      console.log(result.value.path);
      showSummary(result.value.book);
    } else {
      const result = await previewBookFile(path, output);
      if (!result.ok)
        return showErrors(result.errors);
      console.log(result.value);
    }
    return 0;
  }
  console.error(usage);
  return 1;
}
process.exitCode = await main(process.argv.slice(2));
