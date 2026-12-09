import { randomUUID } from "node:crypto";
import { createReadStream } from "node:fs";
import { realpath, rename, unlink, writeFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import {
  ARTICLE_PACKAGE_EXTENSION,
  ARTICLE_PACKAGE_FORMAT,
  ARTICLE_PACKAGE_LIMITS,
  ARTICLE_PACKAGE_VERSION,
  type ArticlePackage,
  articlePackageWarnings,
  parseArticlePackageText,
  summarizeArticlePackage,
} from "../src/articles/article-package";
import { renderArticlePreview } from "../src/articles/article-preview";

const usage = `使い方
  article new <ファイル> --title <題>
  article check <ファイル>
  article preview <ファイル> [--out <ファイル>]`;

function showErrors(errors: string[]): 1 {
  for (const error of errors) console.error(error.replace(/[\r\n]+/g, " "));
  return 1;
}

async function newArticle(path: string, title: string): Promise<void> {
  const { minTextLength, maxTitleLength } = ARTICLE_PACKAGE_LIMITS;
  const trimmedTitle = title.trim();
  if (trimmedTitle.length < minTextLength || trimmedTitle.length > maxTitleLength) {
    throw new Error(`${path}.title: ${minTextLength}〜${maxTitleLength} 文字で指定してください`);
  }
  const draft: ArticlePackage = {
    format: ARTICLE_PACKAGE_FORMAT,
    version: ARTICLE_PACKAGE_VERSION,
    id: randomUUID(),
    title: trimmedTitle,
    summary: "",
    keyPoints: [],
    body: "",
    tags: [],
    questions: [],
  };
  try {
    await writeFile(path, `${JSON.stringify(draft, null, 2)}\n`, { flag: "wx" });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
      throw new Error(`${path}: すでにあります`);
    }
    throw error;
  }
}

async function readArticleText(path: string): Promise<string> {
  const { maxBytes } = ARTICLE_PACKAGE_LIMITS;
  // end を含めて上限 + 1 バイトだけ読み、UTF-8 に変換する前に大きさを確かめます。
  const chunks: Buffer[] = [];
  for await (const chunk of createReadStream(path, { end: maxBytes })) chunks.push(chunk);
  const bytes = Buffer.concat(chunks);
  if (bytes.length > maxBytes) throw new Error(`${path}: UTF-8 で ${maxBytes} バイトまでです`);
  return bytes.toString("utf8");
}

function previewPath(path: string): string {
  const base = path.endsWith(ARTICLE_PACKAGE_EXTENSION)
    ? path.slice(0, -ARTICLE_PACKAGE_EXTENSION.length)
    : path;
  return `${base}.stellaarticle.preview.md`;
}

async function writePreview(input: string, output: string, pkg: ArticlePackage): Promise<void> {
  const existing = await realpath(output).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  if (input === output || (existing !== null && existing === (await realpath(input)))) {
    throw new Error(`${output}: 記事ファイルをプレビューで上書きできません`);
  }
  // 一時ファイルを置き換え、既存の出力がリンクでもリンク先を書き換えません。
  const temporary = join(dirname(output), `.${basename(output)}.${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, renderArticlePreview(pkg), { flag: "wx" });
    await rename(temporary, output);
  } catch (error) {
    await unlink(temporary).catch(() => undefined);
    throw error;
  }
}

async function main(args: string[]): Promise<number> {
  const [command, target, flag, value] = args;
  if (!target || target.startsWith("--")) return showUsage();
  const cwd = process.env.INIT_CWD ?? process.cwd();
  const path = resolve(cwd, target);
  const hasOption = args.length === 4 && !!value && !value.startsWith("--");
  if (command === "new" && hasOption && flag === "--title") {
    await newArticle(path, value);
    console.info(path);
    return 0;
  }
  const check = command === "check" && args.length === 2;
  const preview = command === "preview" && (args.length === 2 || (hasOption && flag === "--out"));
  if (!check && !preview) return showUsage();

  const result = parseArticlePackageText(await readArticleText(path));
  if (!result.ok) {
    return showErrors(
      result.errors.map((error) =>
        error.startsWith("article:")
          ? `${path}${error.slice("article".length)}`
          : `${path}.${error}`,
      ),
    );
  }
  if (preview) {
    const output = value === undefined ? previewPath(path) : resolve(cwd, value);
    await writePreview(path, output, result.value);
    console.info(output);
  } else {
    const { title, questionCount, bodyLength } = summarizeArticlePackage(result.value);
    console.info(`${title} — ${questionCount} 問・本文 ${bodyLength} 文字`);
    for (const warning of articlePackageWarnings(result.value)) console.warn(`警告 ${warning}`);
  }
  return 0;
}

function showUsage(): 1 {
  console.error(usage);
  return 1;
}

try {
  process.exitCode = await main(process.argv.slice(2));
} catch (error) {
  process.exitCode = showErrors([error instanceof Error ? error.message : String(error)]);
}
