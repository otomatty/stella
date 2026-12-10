import { createReadStream } from "node:fs";
import { resolve } from "node:path";
import { ARTICLE_PACKAGE_LIMITS } from "../src/articles/article-package";
import { longestCorrectAnswerWarning, readReadingQuestions } from "../src/reading/question";
import { ReadingValidator } from "../src/reading/validator";

const usage = `使い方
  article-quiz check <ファイル>
  ファイルは {"questions": [...]} か、問題の配列を書いた JSON です。
  エラーがあれば終了コード 1、警告だけなら 0 で終わります。`;

const maxBytes = ARTICLE_PACKAGE_LIMITS.maxBytes;

function showErrors(errors: string[]): 1 {
  for (const error of errors) console.error(error.replace(/[\r\n]+/g, " "));
  return 1;
}

async function readText(path: string): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of createReadStream(path, { end: maxBytes })) chunks.push(chunk);
  const bytes = Buffer.concat(chunks);
  if (bytes.length > maxBytes) throw new Error(`${path}: UTF-8 で ${maxBytes} バイトまでです`);
  return bytes.toString("utf8");
}

async function main(args: string[]): Promise<number> {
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
  let input: unknown;
  try {
    input = JSON.parse(await readText(path));
  } catch (error) {
    if (error instanceof SyntaxError) return showErrors([`${path}: JSON として読めません`]);
    throw error;
  }
  const validator = new ReadingValidator("quiz");
  let list: unknown = input;
  if (!Array.isArray(input)) {
    // Web の貼り付けと同じく、トップレベルの知らない項目は断る。
    const record = validator.record(input, "", ["questions"]);
    if (!record) return showErrors(validator.errors.map((error) => `${path}: ${error}`));
    list = record.questions;
  }
  const questions = readReadingQuestions(list, "questions", validator, {
    min: ARTICLE_PACKAGE_LIMITS.minQuestions,
    max: ARTICLE_PACKAGE_LIMITS.maxQuestions,
  });
  if (validator.errors.length) {
    return showErrors(validator.errors.map((error) => `${path}: ${error}`));
  }
  console.info(`${questions.length} 問`);
  const warning = longestCorrectAnswerWarning("問題", [{ questions }]);
  if (warning) console.warn(`警告 ${warning}`);
  return 0;
}

try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  process.exitCode = showErrors([error instanceof Error ? error.message : String(error)]);
}
