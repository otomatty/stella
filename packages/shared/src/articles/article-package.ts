import {
  longestCorrectAnswerWarning,
  READING_QUESTION_LIMITS,
  READING_QUESTION_WARNING_LIMITS,
  type ReadingQuestion,
  readReadingQuestions,
} from "../reading/question.js";
import { READING_MIN_TEXT_LENGTH, ReadingValidator } from "../reading/validator.js";

export const ARTICLE_PACKAGE_FORMAT = "stella-article";
export const ARTICLE_PACKAGE_VERSION = 1;
export const ARTICLE_PACKAGE_EXTENSION = ".stellaarticle.json";

export const ARTICLE_PACKAGE_LIMITS = {
  ...READING_QUESTION_LIMITS,
  ...READING_QUESTION_WARNING_LIMITS,
  maxBytes: 300_000,
  minTextLength: READING_MIN_TEXT_LENGTH,
  maxTitleLength: 200,
  maxSummaryLength: 300,
  minKeyPoints: 3,
  maxKeyPoints: 5,
  maxKeyPointLength: 200,
  maxBodyLength: 20_000,
  maxTags: 10,
  maxTagLength: 30,
  maxQuestions: 10,
  shortBodyLength: 300,
} as const;

const limits = ARTICLE_PACKAGE_LIMITS;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** 記事の内容。取り込み用ファイルとエディターで共通。 */
export interface ArticleContent {
  title: string;
  summary: string;
  keyPoints: string[];
  body: string;
  tags: string[];
  questions: ReadingQuestion[];
}

export interface ArticlePackage extends ArticleContent {
  format: typeof ARTICLE_PACKAGE_FORMAT;
  version: typeof ARTICLE_PACKAGE_VERSION;
  id: string;
}

/** たたき台の本文に置く目印。公開時に残っていたら誤りにする。 */
export const ARTICLE_OUTLINE_MARKER = "〔ここに書く〕";

export type ArticleContentMode = "draft" | "publish";

const CONTENT_KEYS = ["title", "summary", "keyPoints", "body", "tags", "questions"] as const;

/** 下書きでは空でもよい文章の欄。空でなければ publish と同じ検査をする。 */
function draftText(
  validator: ReadingValidator,
  input: unknown,
  field: string,
  max: number,
  markdown: boolean,
): string {
  if (input === undefined || (typeof input === "string" && input.trim() === "")) return "";
  return validator.string(input, field, max, markdown);
}

function readArticleContent(
  validator: ReadingValidator,
  article: Record<string, unknown>,
  mode: ArticleContentMode,
): ArticleContent {
  const draft = mode === "draft";
  const title = validator.string(article.title, "title", limits.maxTitleLength);
  const text = (input: unknown, field: string, max: number) =>
    draft
      ? draftText(validator, input, field, max, true)
      : validator.string(input, field, max, true);
  const summary = text(article.summary, "summary", limits.maxSummaryLength);
  const keyPoints = validator
    .list(
      draft && article.keyPoints === undefined ? [] : article.keyPoints,
      "keyPoints",
      draft ? 0 : limits.minKeyPoints,
      limits.maxKeyPoints,
    )
    .map((point, index) =>
      validator.string(point, `keyPoints[${index}]`, limits.maxKeyPointLength, true),
    );
  const body = text(article.body, "body", limits.maxBodyLength);
  if (!draft && body.includes(ARTICLE_OUTLINE_MARKER)) {
    validator.add("body", `たたき台の目印 ${ARTICLE_OUTLINE_MARKER} が残っています`);
  }
  const seenTags = new Set<string>();
  const tags = validator
    .list(article.tags === undefined && draft ? [] : article.tags, "tags", 0, limits.maxTags)
    .map((tag, index) => {
      const field = `tags[${index}]`;
      const value = validator.string(tag, field, limits.maxTagLength);
      if (value) validator.unique(value, field, seenTags);
      return value;
    });
  const questions = readReadingQuestions(
    draft && article.questions === undefined ? [] : article.questions,
    "questions",
    validator,
    { min: draft ? 0 : limits.minQuestions, max: limits.maxQuestions },
  );
  return { title, summary, keyPoints, body, tags, questions };
}

/** 記事の内容だけを検査する。公開は取り込みと同じ規則、下書きは題だけ必須。 */
export function parseArticleContent(
  input: unknown,
  mode: ArticleContentMode,
): ArticleParseResult<ArticleContent> {
  const validator = new ReadingValidator("article");
  const article = validator.record(input, "", CONTENT_KEYS);
  if (!article) return { ok: false, errors: validator.errors };
  const value = readArticleContent(validator, article, mode);
  if (validator.errors.length) return { ok: false, errors: validator.errors };
  return exceedsByteLimit(JSON.stringify(value)) ? articleTooLarge() : { ok: true, value };
}

export type ArticleParseResult<T> = { ok: true; value: T } | { ok: false; errors: string[] };

export function parseArticlePackage(input: unknown): ArticleParseResult<ArticlePackage> {
  const validator = new ReadingValidator("article");
  const article = validator.record(input, "", [
    "format",
    "version",
    "id",
    "title",
    "summary",
    "keyPoints",
    "body",
    "tags",
    "questions",
  ]);
  if (!article) return { ok: false, errors: validator.errors };
  if (typeof article.format !== "string" || article.format.trim() !== ARTICLE_PACKAGE_FORMAT) {
    validator.add("format", `"${ARTICLE_PACKAGE_FORMAT}" を指定してください`);
  }
  if (article.version !== ARTICLE_PACKAGE_VERSION) {
    validator.add("version", `${ARTICLE_PACKAGE_VERSION} を指定してください`);
  }
  const id = typeof article.id === "string" ? article.id.trim().toLowerCase() : "";
  if (!UUID.test(id)) validator.add("id", "UUID を指定してください");
  const content = readArticleContent(validator, article, "publish");
  if (validator.errors.length) return { ok: false, errors: validator.errors };
  const value: ArticlePackage = {
    format: ARTICLE_PACKAGE_FORMAT,
    version: ARTICLE_PACKAGE_VERSION,
    id,
    ...content,
  };
  return exceedsByteLimit(JSON.stringify(value)) ? articleTooLarge() : { ok: true, value };
}

function exceedsByteLimit(text: string): boolean {
  return text.length > limits.maxBytes || new TextEncoder().encode(text).length > limits.maxBytes;
}

function articleTooLarge(): ArticleParseResult<never> {
  return { ok: false, errors: [`article: UTF-8 で ${limits.maxBytes} バイトまでです`] };
}

export function parseArticlePackageText(text: string): ArticleParseResult<ArticlePackage> {
  if (exceedsByteLimit(text)) return articleTooLarge();
  let input: unknown;
  try {
    input = JSON.parse(text);
  } catch {
    return { ok: false, errors: ["article: JSON として読めません"] };
  }
  return parseArticlePackage(input);
}

export function articlePackageWarnings(pkg: ArticlePackage): string[] {
  const warnings: string[] = [];
  const lengthWarning = longestCorrectAnswerWarning("記事全体", [pkg]);
  if (lengthWarning) warnings.push(lengthWarning);
  if (pkg.body.length < limits.shortBodyLength) {
    warnings.push(`記事: 本文が ${limits.shortBodyLength} 文字未満です`);
  }
  return warnings;
}

export function summarizeArticlePackage(pkg: ArticlePackage) {
  return { title: pkg.title, questionCount: pkg.questions.length, bodyLength: pkg.body.length };
}
