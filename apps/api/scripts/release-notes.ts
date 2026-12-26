import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import Anthropic from "@anthropic-ai/sdk";
import { resolveReleaseNotesModel, summarizeChangelog } from "./lib/release-notes-ai.js";
import {
  buildReleaseBody,
  changelogWithoutShots,
  collectShotNames,
  extractChangelogSection,
  isHttpsUrl,
  parseChangelogItems,
  type ReleaseProduct,
} from "./lib/release-notes.js";

const usage = `使い方
  bun run release:notes prepare --product <web|vscode> --version <v> --changelog <path> --commit <sha> --out-dir <dir> [--images <path>]`;

interface Dependencies {
  env: Record<string, string | undefined>;
  readFile: (path: string) => Promise<string>;
  writeFile: (path: string, content: string) => Promise<void>;
  makeDir: (path: string) => Promise<unknown>;
  createClient: (options: {
    apiKey: string;
    timeout: number;
    maxRetries: number;
  }) => Pick<Anthropic, "beta">;
}

const defaultDeps: Dependencies = {
  env: process.env,
  readFile: (path) => readFile(path, "utf8"),
  writeFile: (path, content) => writeFile(path, content, "utf8"),
  makeDir: (path) => mkdir(path, { recursive: true }),
  createClient: (options) => new Anthropic(options),
};

interface PrepareArgs {
  product: ReleaseProduct;
  version: string;
  changelog: string;
  commit: string;
  outDir: string;
  images?: string;
}

function isProduct(value: unknown): value is ReleaseProduct {
  return value === "web" || value === "vscode";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseShotUrls(text: string): Map<string, string> {
  const value: unknown = JSON.parse(text);
  if (!isRecord(value) || !isRecord(value.shots)) throw new Error("Invalid image manifest");
  const shotUrls = new Map<string, string>();
  for (const [name, shot] of Object.entries(value.shots)) {
    if (!isRecord(shot) || !isHttpsUrl(shot.url)) throw new Error("Invalid image URL");
    shotUrls.set(name, shot.url);
  }
  return shotUrls;
}

async function prepare(args: PrepareArgs, deps: Dependencies): Promise<number> {
  const { product, version, changelog, commit, outDir } = args;
  const section = extractChangelogSection(await deps.readFile(changelog), version);
  if (!section) {
    console.error(
      `::error::${changelog} に ${version} の節がありません。リリースする前に変更内容を書いてください`,
    );
    return 1;
  }

  const { items, errors } = parseChangelogItems(section);
  if (errors.length > 0) {
    for (const error of errors) console.error(`::error::${error}`);
    return 1;
  }

  let shotUrls = new Map<string, string>();
  if (args.images !== undefined) {
    try {
      shotUrls = parseShotUrls(await deps.readFile(args.images));
    } catch {
      console.error("::error::--images の JSON を読み取れないか、画像 URL の形式が不正です");
      return 1;
    }
  }
  for (const name of collectShotNames(items)) {
    if (!shotUrls.has(name)) {
      console.warn(`::warning::${name} のスクリーンショットが無いので、画像なしで載せます`);
    }
  }
  const textSection = changelogWithoutShots(section);
  const apiKey = deps.env.ANTHROPIC_API_KEY;
  let summary: Awaited<ReturnType<typeof summarizeChangelog>> = null;
  if (apiKey) {
    try {
      const client = deps.createClient({ apiKey, timeout: 60_000, maxRetries: 2 });
      summary = await summarizeChangelog({
        client,
        model: resolveReleaseNotesModel(deps.env),
        product,
        version,
        section: textSection,
      });
    } catch {
      // SDK の初期化に失敗したときも CHANGELOG で準備を続ける。
    }
  }
  if (!summary) {
    console.warn("::warning::AI の要約を使えなかったので CHANGELOG をそのまま使います");
    summary = textSection;
  }

  await deps.makeDir(outDir);
  await deps.writeFile(
    join(outDir, "release-body.md"),
    buildReleaseBody({ product, summary, section, commitSha: commit, shotUrls }),
  );
  return 0;
}

function usageError(): number {
  console.error(usage);
  return 2;
}

export async function main(argv: string[], deps: Dependencies = defaultDeps): Promise<number> {
  const [command, ...args] = argv;
  if (command !== "prepare") return usageError();
  const names = ["product", "version", "changelog", "commit", "out-dir", "images"];

  let values: Record<string, string | undefined>;
  try {
    const parsed = parseArgs({
      args,
      options: Object.fromEntries(names.map((name) => [name, { type: "string" }])),
      tokens: true,
    });
    if (
      parsed.tokens.some((token) => token.kind !== "option" || token.inlineValue) ||
      new Set(parsed.tokens.map((token) => token.kind === "option" && token.name)).size !==
        parsed.tokens.length
    ) {
      return usageError();
    }
    values = parsed.values;
  } catch {
    return usageError();
  }

  try {
    const { product, version, changelog, commit, "out-dir": outDir, images } = values;
    if (!isProduct(product) || !version?.trim() || !changelog || !commit || !outDir) {
      return usageError();
    }
    return await prepare({ product, version, changelog, commit, outDir, images }, deps);
  } catch {
    console.error("::error::リリースノートを準備できませんでした");
    return 1;
  }
}

if (import.meta.main) {
  process.exitCode = await main(process.argv.slice(2));
}
