// 生成したファイルです。手で直さず、bun run article-quiz:bundle で作り直してください。
// source-hash: c5fc97f64dd05e5ccfee44f4cb2509a711e5e6c426a4a55fe1701b69e41dc56e
// biome-ignore-all format: Bun の生成物です。
// biome-ignore-all lint: 生成元の TypeScript を検査します。
// packages/shared/scripts/article-quiz-cli.ts
import { createReadStream } from "node:fs";
import { resolve } from "node:path";

// packages/shared/src/reading/markdown-check.ts
function fenceOpening(line) {
  const marker = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
  if (!marker)
    return;
  return !marker[1].startsWith("`") || !marker[2].includes("`") ? marker[1] : undefined;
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

// packages/shared/scripts/article-quiz-cli.ts
var usage = `使い方
  article-quiz check <ファイル>
  ファイルは {"questions": [...]} か、問題の配列を書いた JSON です。
  エラーがあれば終了コード 1、警告だけなら 0 で終わります。`;
var maxBytes = ARTICLE_PACKAGE_LIMITS.maxBytes;
function showErrors(errors) {
  for (const error of errors)
    console.error(error.replace(/[\r\n]+/g, " "));
  return 1;
}
async function readText(path) {
  const chunks = [];
  for await (const chunk of createReadStream(path, { end: maxBytes }))
    chunks.push(chunk);
  const bytes = Buffer.concat(chunks);
  if (bytes.length > maxBytes)
    throw new Error(`${path}: UTF-8 で ${maxBytes} バイトまでです`);
  return bytes.toString("utf8");
}
async function main(args) {
  if (args.includes("--help") || args.includes("-h")) {
    console.info(usage);
    return 0;
  }
  const [command, target] = args;
  if (command !== "check" || !target || args.length !== 2 || target.startsWith("--")) {
    console.error(usage);
    return 1;
  }
  const path = resolve(process.env.INIT_CWD ?? process.cwd(), target);
  let input;
  try {
    input = JSON.parse(await readText(path));
  } catch (error) {
    if (error instanceof SyntaxError)
      return showErrors([`${path}: JSON として読めません`]);
    throw error;
  }
  const validator = new ReadingValidator("quiz");
  let list = input;
  if (!Array.isArray(input)) {
    const record = validator.record(input, "", ["questions"]);
    if (!record)
      return showErrors(validator.errors.map((error) => `${path}: ${error}`));
    list = record.questions;
  }
  const questions = readReadingQuestions(list, "questions", validator, {
    min: ARTICLE_PACKAGE_LIMITS.minQuestions,
    max: ARTICLE_PACKAGE_LIMITS.maxQuestions
  });
  if (validator.errors.length) {
    return showErrors(validator.errors.map((error) => `${path}: ${error}`));
  }
  console.info(`${questions.length} 問`);
  const warning = longestCorrectAnswerWarning("問題", [{ questions }]);
  if (warning)
    console.warn(`警告 ${warning}`);
  return 0;
}
try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  process.exitCode = showErrors([error instanceof Error ? error.message : String(error)]);
}
