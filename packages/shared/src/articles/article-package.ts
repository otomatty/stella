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

export interface ArticlePackage {
  format: typeof ARTICLE_PACKAGE_FORMAT;
  version: typeof ARTICLE_PACKAGE_VERSION;
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  body: string;
  tags: string[];
  questions: ReadingQuestion[];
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
  const title = validator.string(article.title, "title", limits.maxTitleLength);
  const summary = validator.string(article.summary, "summary", limits.maxSummaryLength, true);
  const keyPoints = validator
    .list(article.keyPoints, "keyPoints", limits.minKeyPoints, limits.maxKeyPoints)
    .map((point, index) =>
      validator.string(point, `keyPoints[${index}]`, limits.maxKeyPointLength, true),
    );
  const body = validator.string(article.body, "body", limits.maxBodyLength, true);
  const seenTags = new Set<string>();
  const tags = validator.list(article.tags, "tags", 0, limits.maxTags).map((tag, index) => {
    const field = `tags[${index}]`;
    const value = validator.string(tag, field, limits.maxTagLength);
    if (value) validator.unique(value, field, seenTags);
    return value;
  });
  const questions = readReadingQuestions(article.questions, "questions", validator, {
    min: limits.minQuestions,
    max: limits.maxQuestions,
  });
  if (validator.errors.length) return { ok: false, errors: validator.errors };
  const value: ArticlePackage = {
    format: ARTICLE_PACKAGE_FORMAT,
    version: ARTICLE_PACKAGE_VERSION,
    id,
    title,
    summary,
    keyPoints,
    body,
    tags,
    questions,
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
