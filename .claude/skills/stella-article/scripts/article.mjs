// 生成したファイルです。手で直さず、bun run article:bundle で作り直してください。
// source-hash: 987cba52f223ded3a04426e0da9620a826b06096568137839ca5ab1f92d80751
// biome-ignore-all format: Bun の生成物です。
// biome-ignore-all lint: 生成元の TypeScript を検査します。
// packages/shared/scripts/article-package-cli.ts
import { randomUUID } from "node:crypto";
import { createReadStream } from "node:fs";
import { realpath, rename, unlink, writeFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";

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

// packages/shared/src/articles/article-package.ts
var ARTICLE_PACKAGE_FORMAT = "stella-article";
var ARTICLE_PACKAGE_VERSION = 1;
var ARTICLE_PACKAGE_EXTENSION = ".stellaarticle.json";
var ARTICLE_PACKAGE_LIMITS = {
  ...READING_QUESTION_LIMITS,
  ...READING_QUESTION_WARNING_LIMITS,
  maxBytes: 300000,
  minTextLength: READING_MIN_TEXT_LENGTH,
  maxTitleLength: 200,
  maxSummaryLength: 300,
  minKeyPoints: 3,
  maxKeyPoints: 5,
  maxKeyPointLength: 200,
  maxBodyLength: 20000,
  maxTags: 10,
  maxTagLength: 30,
  maxQuestions: 10,
  shortBodyLength: 300
};
var limits2 = ARTICLE_PACKAGE_LIMITS;
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var ARTICLE_OUTLINE_MARKER = "〔ここに書く〕";
function draftText(validator, input, field, max, markdown) {
  if (input === undefined || typeof input === "string" && input.trim() === "")
    return "";
  return validator.string(input, field, max, markdown);
}
function readArticleContent(validator, article, mode) {
  const draft = mode === "draft";
  const title = validator.string(article.title, "title", limits2.maxTitleLength);
  const text = (input, field, max) => draft ? draftText(validator, input, field, max, true) : validator.string(input, field, max, true);
  const summary = text(article.summary, "summary", limits2.maxSummaryLength);
  const keyPoints = validator.list(draft && article.keyPoints === undefined ? [] : article.keyPoints, "keyPoints", draft ? 0 : limits2.minKeyPoints, limits2.maxKeyPoints).map((point, index) => validator.string(point, `keyPoints[${index}]`, limits2.maxKeyPointLength, true));
  const body = text(article.body, "body", limits2.maxBodyLength);
  if (!draft && body.includes(ARTICLE_OUTLINE_MARKER)) {
    validator.add("body", `たたき台の目印 ${ARTICLE_OUTLINE_MARKER} が残っています`);
  }
  const seenTags = new Set;
  const tags = validator.list(article.tags === undefined && draft ? [] : article.tags, "tags", 0, limits2.maxTags).map((tag, index) => {
    const field = `tags[${index}]`;
    const value = validator.string(tag, field, limits2.maxTagLength);
    if (value)
      validator.unique(value, field, seenTags);
    return value;
  });
  const questions = readReadingQuestions(draft && article.questions === undefined ? [] : article.questions, "questions", validator, { min: draft ? 0 : limits2.minQuestions, max: limits2.maxQuestions });
  return { title, summary, keyPoints, body, tags, questions };
}
function parseArticlePackage(input) {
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
    "questions"
  ]);
  if (!article)
    return { ok: false, errors: validator.errors };
  if (typeof article.format !== "string" || article.format.trim() !== ARTICLE_PACKAGE_FORMAT) {
    validator.add("format", `"${ARTICLE_PACKAGE_FORMAT}" を指定してください`);
  }
  if (article.version !== ARTICLE_PACKAGE_VERSION) {
    validator.add("version", `${ARTICLE_PACKAGE_VERSION} を指定してください`);
  }
  const id = typeof article.id === "string" ? article.id.trim().toLowerCase() : "";
  if (!UUID.test(id))
    validator.add("id", "UUID を指定してください");
  const content = readArticleContent(validator, article, "publish");
  if (validator.errors.length)
    return { ok: false, errors: validator.errors };
  const value = {
    format: ARTICLE_PACKAGE_FORMAT,
    version: ARTICLE_PACKAGE_VERSION,
    id,
    ...content
  };
  return exceedsByteLimit(JSON.stringify(value)) ? articleTooLarge() : { ok: true, value };
}
function exceedsByteLimit(text) {
  return text.length > limits2.maxBytes || new TextEncoder().encode(text).length > limits2.maxBytes;
}
function articleTooLarge() {
  return { ok: false, errors: [`article: UTF-8 で ${limits2.maxBytes} バイトまでです`] };
}
function parseArticlePackageText(text) {
  if (exceedsByteLimit(text))
    return articleTooLarge();
  let input;
  try {
    input = JSON.parse(text);
  } catch {
    return { ok: false, errors: ["article: JSON として読めません"] };
  }
  return parseArticlePackage(input);
}
function articlePackageWarnings(pkg) {
  const warnings = [];
  const lengthWarning = longestCorrectAnswerWarning("記事全体", [pkg]);
  if (lengthWarning)
    warnings.push(lengthWarning);
  if (pkg.body.length < limits2.shortBodyLength) {
    warnings.push(`記事: 本文が ${limits2.shortBodyLength} 文字未満です`);
  }
  return warnings;
}
function summarizeArticlePackage(pkg) {
  return { title: pkg.title, questionCount: pkg.questions.length, bodyLength: pkg.body.length };
}

// packages/shared/src/articles/article-preview.ts
function listItem(text) {
  return `- ${text.replace(/\r?\n/g, `
  `)}`;
}
function optionItem(label, correct) {
  const text = closeOpenFence(label);
  if (!correct)
    return listItem(text);
  const firstLine = label.split(/\r?\n/, 1)[0];
  return listItem(fenceOpening(firstLine) ? `✅

${text}` : `✅ ${text}`);
}
function renderArticlePreview(pkg) {
  const title = pkg.title.replace(/\s*\r?\n\s*/g, " ");
  const sections = [
    `# ${title}`,
    "## 要約",
    closeOpenFence(pkg.summary),
    "## 要点",
    pkg.keyPoints.map((point) => listItem(closeOpenFence(point))).join(`
`),
    "## 本文",
    closeOpenFence(pkg.body.replace(/\r(?!\n)/g, `
`)),
    "## 問題"
  ];
  for (const [index, question] of pkg.questions.entries()) {
    const kind = question.kind === "single" ? "1 つ選ぶ" : "すべて選ぶ";
    sections.push(`### 問 ${index + 1} (${question.id} / ${kind})`, closeOpenFence(question.prompt));
    sections.push(question.options.map(({ label, correct }) => optionItem(label, correct)).join(`
`));
    sections.push(`**解説**

${closeOpenFence(question.explanation)}`);
  }
  return `${sections.join(`

`)}
`;
}

// packages/shared/scripts/article-package-cli.ts
var usage = `使い方
  article new <ファイル> --title <題>
  article check <ファイル>
  article preview <ファイル> [--out <ファイル>]`;
function showErrors(errors) {
  for (const error of errors)
    console.error(error.replace(/[\r\n]+/g, " "));
  return 1;
}
async function newArticle(path, title) {
  const { minTextLength, maxTitleLength } = ARTICLE_PACKAGE_LIMITS;
  const trimmedTitle = title.trim();
  if (trimmedTitle.length < minTextLength || trimmedTitle.length > maxTitleLength) {
    throw new Error(`${path}.title: ${minTextLength}〜${maxTitleLength} 文字で指定してください`);
  }
  const draft = {
    format: ARTICLE_PACKAGE_FORMAT,
    version: ARTICLE_PACKAGE_VERSION,
    id: randomUUID(),
    title: trimmedTitle,
    summary: "",
    keyPoints: [],
    body: "",
    tags: [],
    questions: []
  };
  try {
    await writeFile(path, `${JSON.stringify(draft, null, 2)}
`, { flag: "wx" });
  } catch (error) {
    if (error.code === "EEXIST") {
      throw new Error(`${path}: すでにあります`);
    }
    throw error;
  }
}
async function readArticleText(path) {
  const { maxBytes } = ARTICLE_PACKAGE_LIMITS;
  const chunks = [];
  for await (const chunk of createReadStream(path, { end: maxBytes }))
    chunks.push(chunk);
  const bytes = Buffer.concat(chunks);
  if (bytes.length > maxBytes)
    throw new Error(`${path}: UTF-8 で ${maxBytes} バイトまでです`);
  return bytes.toString("utf8");
}
function previewPath(path) {
  const base = path.endsWith(ARTICLE_PACKAGE_EXTENSION) ? path.slice(0, -ARTICLE_PACKAGE_EXTENSION.length) : path;
  return `${base}.stellaarticle.preview.md`;
}
async function writePreview(input, output, pkg) {
  const existing = await realpath(output).catch((error) => {
    if (error.code !== "ENOENT")
      throw error;
    return null;
  });
  if (input === output || existing !== null && existing === await realpath(input)) {
    throw new Error(`${output}: 記事ファイルをプレビューで上書きできません`);
  }
  const temporary = join(dirname(output), `.${basename(output)}.${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, renderArticlePreview(pkg), { flag: "wx" });
    await rename(temporary, output);
  } catch (error) {
    await unlink(temporary).catch(() => {
      return;
    });
    throw error;
  }
}
async function main(args) {
  const [command, target, flag, value] = args;
  if (!target || target.startsWith("--"))
    return showUsage();
  const cwd = process.env.INIT_CWD ?? process.cwd();
  const path = resolve(cwd, target);
  const hasOption = args.length === 4 && !!value && !value.startsWith("--");
  if (command === "new" && hasOption && flag === "--title") {
    await newArticle(path, value);
    console.info(path);
    return 0;
  }
  const check = command === "check" && args.length === 2;
  const preview = command === "preview" && (args.length === 2 || hasOption && flag === "--out");
  if (!check && !preview)
    return showUsage();
  const result = parseArticlePackageText(await readArticleText(path));
  if (!result.ok) {
    return showErrors(result.errors.map((error) => error.startsWith("article:") ? `${path}${error.slice("article".length)}` : `${path}.${error}`));
  }
  if (preview) {
    const output = value === undefined ? previewPath(path) : resolve(cwd, value);
    await writePreview(path, output, result.value);
    console.info(output);
  } else {
    const { title, questionCount, bodyLength } = summarizeArticlePackage(result.value);
    console.info(`${title} — ${questionCount} 問・本文 ${bodyLength} 文字`);
    for (const warning of articlePackageWarnings(result.value))
      console.warn(`警告 ${warning}`);
  }
  return 0;
}
function showUsage() {
  console.error(usage);
  return 1;
}
try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  process.exitCode = showErrors([error instanceof Error ? error.message : String(error)]);
}
