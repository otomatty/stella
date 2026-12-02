import { createHash } from "node:crypto";
import { existsSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { visit } from "unist-util-visit";
import { parseOsBlocks } from "../../shared/src/markdown/os-blocks.js";
import { checkSolutionLeak } from "../../shared/src/review/solution-leak.js";
import {
  validateEnvironmentRequirement,
  type EnvironmentRequirement,
} from "../../shared/src/tasks/environment.js";
import {
  isSafeRelativePattern,
  readProblemStaticChecks,
  type TaskManifest,
} from "../../shared/src/tasks/manifest.js";
import {
  bundleSizeProblem,
  FIXED_START_SUFFIX,
  type TaskBundle,
} from "../../shared/src/tasks/catalog.js";
import { parseTaskHints } from "../../shared/src/tasks/help.js";
import { RUNNERS } from "../../shared/src/tasks/runners.js";
import { variantKindProblem } from "../../shared/src/tasks/variants.js";
import {
  isProblemSource,
  type ProblemPaths,
  problemFiles,
  readProblems,
} from "../../shared/src/tasks/problems.js";
import { matchesPattern } from "../../shared/src/tasks/submission.js";
import {
  publicReferences,
  readSourceRegistry,
  readUnitReferences,
  referenceContentIds,
  referencedMarkdown,
} from "./source-references.js";
import type { PublicSourceReference } from "../../shared/src/tasks/source-reference.js";
import { sortNatural } from "./natural-order.mjs";
import {
  parseTaskDefinition,
  taskRevisionDefinition,
  parseUnitConfig,
  toRuntimeManifest,
  type TaskDefinition,
  type UnitConfig,
} from "./task-schema.js";

export interface TaskSeed {
  stageId: string;
  unitId: string;
  /**
   * 課題文を載せるレッスンのキー。seed がこのレッスンと課題を結び、Web の「VS Code で開く」に使う。
   * 類題は null (レッスンを作らない。出題した受講者にだけ配る)。
   */
  lessonId: string | null;
  problemSteps?: { problemId: string; stepLessonId: string }[];
  refs?: { problemId: string; position: number; stageId: string; lessonId: string }[];
  /**
   * 類題 (`tasks/<課題>/private/variants/<類題>/`) なら親の課題 ID (#39)。類題はステージの課題一覧・
   * レッスン・修了の判定に出さず、出題した受講者にだけ配る。
   */
  variantOf?: string;
  definition: TaskDefinition;
  bundle: TaskBundle;
  privateFiles: Record<string, string>;
  /** 検査専用の削除指定。配布・seed の素材には含めない。 */
  solutionRemoves?: string[];
  mutantRemoves?: Record<string, string[]>;
  /**
   * 固定した開始点 (任意。`fixed-start/`)。starter の代わりに置く一式で、tests・README・
   * `.stella/task.json` は通常の配布と同じ。前の課題の動く実装を含みうるので bundle に混ぜず、
   * 受講者が求めたときだけ API が返す。
   */
  fixedStart?: Record<string, string>;
  /**
   * 典型的な誤答 (任意。類題では必須。`private/mutants/<名前>/`、#39)。解答例に重ねると手元の
   * 固定ランナーの検査で落ちるはずのファイル。`content:check` が落ちることを確かめる。seed は
   * D1 に入れない (教材の検査だけに使う)。
   */
  mutants?: Record<string, Record<string, string>>;
  directory: string;
}
export interface UnitSeed {
  stageId: string;
  unitId: string;
  config: UnitConfig;
  references: PublicSourceReference[];
}

function json(file: string): unknown {
  return JSON.parse(readFileSync(file, "utf8"));
}
function record(raw: unknown): Record<string, unknown> {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw))
    throw new Error("台帳はオブジェクトが必要です");
  return raw as Record<string, unknown>;
}
export function registryIds(root: string, name: string): Set<string> {
  const rows = json(join(root, name));
  if (!Array.isArray(rows)) throw new Error(`${name}: 配列が必要です`);
  const ids = rows.map((r) => {
    const row = record(r);
    if (
      typeof row.id !== "string" ||
      !/^[a-z0-9][a-z0-9._-]*$/.test(row.id) ||
      typeof row.title !== "string" ||
      !row.title.trim()
    )
      throw new Error(`${name}: id・title が必要です`);
    return row.id;
  });
  if (new Set(ids).size !== ids.length) throw new Error(`${name}: ID が重複しています`);
  return new Set(ids);
}
export function readEnvironment(root: string, id: unknown): EnvironmentRequirement {
  if (typeof id !== "string" || !/^[a-z0-9][a-z0-9._-]*$/.test(id))
    throw new Error("environment: 環境台帳の ID が必要です");
  const env = record(json(join(root, "environments", `${id}.json`)));
  if (env.id !== id || typeof env.version !== "string" || !env.version.trim())
    throw new Error(`environment ${id}: id・version が必要です`);
  const errors = validateEnvironmentRequirement(env.requirements, `environment ${id}`);
  if (errors.length) throw new Error(errors.join("\n"));
  return { ...(env.requirements as EnvironmentRequirement), id: `${id}@${env.version}` };
}
export function assertKnownSkills(skills: string[], ids: Set<string>): void {
  for (const id of skills) if (!ids.has(id)) throw new Error(`未知のスキル: ${id}`);
}
/** シンボリックリンクをたどらず、明示したディレクトリだけ収集する。 */
export function collectFiles(
  root: string,
  prefix = "",
  allowGitMutant = false,
  removes?: string[],
): Record<string, string> {
  const files: Record<string, string> = {};
  const walk = (dir: string, rel: string) => {
    for (const name of readdirSync(dir).sort()) {
      const path = join(dir, name);
      const key = rel ? `${rel}/${name}` : name;
      const stat = lstatSync(path);
      if (stat.isSymbolicLink())
        throw new Error(`教材のシンボリックリンクは配布できません: ${path}`);
      if (name === ".stella-solution.json") {
        if (!removes || dir !== root || !stat.isFile())
          throw new Error(".stella-solution.json は解答例・誤答の直下だけに置けます: " + path);
        removes.push(...parseSolutionRemoves(json(path)));
        continue;
      }
      if (name === ".stella-mutant.json") {
        if (!allowGitMutant || dir !== root || !stat.isFile())
          throw new Error(
            `.stella-mutant.json は git-record の誤答フォルダー直下だけに置けます: ${path}`,
          );
        parseGitMutant(json(path));
      }
      if (stat.isDirectory()) {
        if (["private", "node_modules", ".git", ".stella"].includes(name))
          throw new Error(`配布フォルダーに ${name} を置けません: ${path}`);
        walk(path, key);
      } else if (stat.isFile()) {
        if (!isSafeRelativePattern(key) || /[*?{}[\]]/.test(key))
          throw new Error(`配布ファイル名が不正です: ${key}`);
        files[key] = readFileSync(path).toString("base64");
      }
    }
  };
  walk(root, prefix);
  return files;
}

/** 検査用の削除指定は、glob ではなく課題フォルダーからのファイルの相対パスだけ。 */
export function parseSolutionRemoves(raw: unknown): string[] {
  const value = record(raw);
  if (
    Object.keys(value).some((key) => key !== "remove") ||
    !Array.isArray(value.remove) ||
    value.remove.length === 0 ||
    value.remove.some(
      (path) =>
        typeof path !== "string" ||
        !path.trim() ||
        !isSafeRelativePattern(path) ||
        /[*?{}[\]]/.test(path) ||
        path.split("/").includes("."),
    )
  )
    throw new Error(".stella-solution.json は remove に空でない相対パスの配列だけを指定できます");
  return value.remove as string[];
}

/** 削除によって確認の条件や配布の管理情報を壊させない。 */
function assertRemovable(path: string, definition: TaskDefinition): void {
  const segments = path.toLowerCase().split("/");
  if (
    segments.some((part) =>
      [
        ".git",
        ".stella",
        "private",
        "node_modules",
        ".stella-solution.json",
        ".stella-mutant.json",
      ].includes(part),
    ) ||
    path.toLowerCase() === "readme.md" ||
    matchesPattern(path, definition.protected)
  )
    throw new Error(
      `削除指定でテスト・設定 (protected) や管理ファイルは消せません: ${path} (${definition.id})`,
    );
}

/** 教材の読み込みと実行の両方で、誤答の準備に使える指定を限定する。 */
export function parseGitMutant(raw: unknown): {
  skipGitignore?: boolean;
  skipCommit?: boolean;
  skipIdentity?: boolean;
} {
  if (
    typeof raw !== "object" ||
    raw === null ||
    Array.isArray(raw) ||
    Object.entries(raw).some(
      ([key, value]) =>
        !["skipGitignore", "skipCommit", "skipIdentity"].includes(key) ||
        typeof value !== "boolean",
    )
  )
    throw new Error(
      ".stella-mutant.json は skipGitignore / skipCommit / skipIdentity の真偽値だけを指定できます",
    );
  return raw;
}
/** 単元の課題を読むときに共通で使う台帳と参照元。 */
interface UnitContext {
  root: string;
  stageId: string;
  unitId: string;
  skills: Set<string>;
  patterns: Set<string>;
  referenceMap: NonNullable<ReturnType<typeof readUnitReferences>>;
  registry: ReturnType<typeof readSourceRegistry>;
  references: PublicSourceReference[];
}

/** 課題 (類題を含む) に必ず置くファイルとフォルダー。 */
const TASK_REQUIRED_PATHS = [
  "README.md",
  "hints.md",
  "starter",
  "tests",
  "private/solution",
  "private/explanation.md",
  "private/review.md",
] as const;

export function readUnit(
  root: string,
  stageId: string,
  unitId: string,
  directory: string,
  skills = registryIds(root, "skills.json"),
): { unit: UnitSeed; tasks: TaskSeed[] } {
  const patterns = registryIds(root, "patterns.json");
  const config = parseUnitConfig(json(join(directory, "unit.json")));
  assertKnownSkills([...config.skills.uses, ...config.skills.assesses], skills);
  const referenceMap = readUnitReferences(directory);
  if (!referenceMap) throw new Error("references.json が必要です");
  const registry = readSourceRegistry(root);
  const references = publicReferences(referenceMap, registry);
  const tasksRoot = join(directory, "tasks");
  // ログインなしで読める単元は、本文だけを公開する。課題は受講者の作業と提出・レビューを
  // 伴い、配布もログイン後の拡張が行うので置かせない (課題文のレッスンも公開しない)。
  if (config.public && existsSync(tasksRoot))
    throw new Error(
      `ログインなしで読める単元 (unit.json の public) には課題 (tasks/) を置けません: ${stageId}/${unitId}`,
    );
  // 課題の無い単元 (読むだけの導入の単元など) は tasks/ を置かない。印を外しても読み込める。
  if (!existsSync(tasksRoot)) return { unit: { stageId, unitId, config, references }, tasks: [] };
  const ctx: UnitContext = {
    root,
    stageId,
    unitId,
    skills,
    patterns,
    referenceMap,
    registry,
    references,
  };
  const tasks: TaskSeed[] = [];
  const variants: TaskSeed[] = [];
  for (const taskId of sortNatural(readdirSync(tasksRoot))) {
    const taskDir = join(tasksRoot, taskId);
    if (!lstatSync(taskDir).isDirectory())
      throw new Error(`tasks/: ディレクトリが必要です: ${taskId}`);
    const task = readTask(ctx, taskDir, taskId);
    tasks.push(task);
    variants.push(...readVariants(ctx, task));
  }
  // 類題の ID は単元の課題と同じ `<ステージ>/<単元>/<名前>` で、学習フォルダーの置き場所にもなる。
  // 課題・ほかの類題と同じ名前は使えない。
  const ids = new Set<string>();
  for (const task of [...tasks, ...variants]) {
    if (ids.has(task.definition.id))
      throw new Error(`課題・類題の ID が重複しています: ${task.definition.id}`);
    ids.add(task.definition.id);
  }
  return { unit: { stageId, unitId, config, references }, tasks: [...tasks, ...variants] };
}

/**
 * 課題の `private/variants/` を読む。予備の類題は 1 問 1 フォルダーで、中身は課題と同じ形
 * (task.json・hints.md・starter/・tests/・private/ と、問題の無い類題には README.md)。
 * 空の在庫は `.gitkeep` だけを置く。
 */
function readVariants(ctx: UnitContext, parent: TaskSeed): TaskSeed[] {
  const variantsRoot = join(parent.directory, "private/variants");
  const variants: TaskSeed[] = [];
  for (const name of sortNatural(readdirSync(variantsRoot))) {
    const path = join(variantsRoot, name);
    const stat = lstatSync(path);
    if (name === ".gitkeep" && stat.isFile()) continue;
    if (stat.isSymbolicLink() || !stat.isDirectory())
      throw new Error(
        `private/variants/ には類題を 1 問 1 フォルダーで置いてください (空なら .gitkeep だけ): ${name} (${parent.definition.id})`,
      );
    variants.push(readTask(ctx, path, name, parent));
  }
  return variants;
}

/**
 * 問題ごとに配布するテストが必要。ファイル単位の問題には starter と解答例も必要。
 * `starter/src/` と `private/solution/src/` に一覧外のファイルは置けない。
 * `src/shared/` の下だけは共通ファイルとして許し、protected に入っていることを求める。
 */
export function assertProblemFiles(taskDir: string, definition: TaskDefinition): void {
  const problems = definition.problems;
  if (!problems) return;
  const sources: ProblemPaths[] = [];
  for (const problem of problems) {
    const files = problemFiles(definition.runner, problem.id, problem.folder);
    if (!files) throw new Error(`problems はこの runner では使えません: ${definition.id}`);
    sources.push(files);
    if (files.folder && !matchesPattern(files.test, definition.protected)) {
      throw new Error(
        `問題のテストは protected に入れてください: ${files.test} (${definition.id})`,
      );
    }
    const required = files.folder
      ? [files.test]
      : [`starter/${files.source}`, files.test, `private/solution/${files.source}`];
    for (const rel of required) {
      const file = join(taskDir, ...rel.split("/"));
      let info: ReturnType<typeof lstatSync> | undefined;
      try {
        info = lstatSync(file);
      } catch {
        info = undefined;
      }
      if (!info || info.isSymbolicLink() || !info.isFile()) {
        throw new Error(`問題 ${problem.id} に ${rel} が必要です: ${definition.id}`);
      }
    }
    if (definition.runner === "static-preview") {
      readProblemStaticChecks(readFileSync(join(taskDir, files.test), "utf8"), files);
    }
  }
  // 解答例も starter と同じく、問題のファイルと src/shared/ 以外を置かない。
  for (const folder of ["starter", "private/solution"]) {
    assertListedSources(taskDir, definition, sources, folder);
  }
}

/** `src/shared/` だけは問題の一覧の外に置ける。protected に入っていること。 */
function assertListedSources(
  taskDir: string,
  definition: TaskDefinition,
  sources: ProblemPaths[],
  folder: string,
): void {
  const srcDir = join(taskDir, folder, "src");
  if (!existsSync(srcDir)) return;
  for (const key of Object.keys(collectFiles(srcDir, "src"))) {
    const source = sources.find((paths) => isProblemSource(paths, key));
    if (source) {
      if (
        source.folder &&
        (!matchesPattern(key, definition.submit.files) || matchesPattern(key, definition.protected))
      ) {
        throw new Error(
          `問題のフォルダー内のファイルは提出対象にしてください: ${key} (${definition.id})`,
        );
      }
      continue;
    }
    if (key.startsWith("src/shared/")) {
      if (!matchesPattern(key, definition.protected)) {
        throw new Error(`共通ファイルは protected に入れてください: ${key} (${definition.id})`);
      }
      continue;
    }
    throw new Error(
      `${folder}/src に問題の一覧にないファイルがあります: ${key} (${definition.id})`,
    );
  }
}

const problemHintParser = unified().use(remarkParse).freeze();

function addProblemHints(taskDir: string, manifest: TaskManifest, isVariant: boolean): void {
  const dir = join(taskDir, "problem-hints");
  const info = lstatSync(dir, { throwIfNoEntry: false });
  if (!info) return;
  if (isVariant) throw new Error(`類題には problem-hints/ を置けません: ${manifest.id}`);
  if (!manifest.problems)
    throw new Error(`problem-hints/ は問題つきの課題だけに置けます: ${manifest.id}`);
  if (!info.isDirectory()) throw new Error(`problem-hints/ がディレクトリではありません: ${dir}`);

  const problemsByFile = new Map(manifest.problems.map((problem) => [`${problem.id}.md`, problem]));
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    const problem = problemsByFile.get(entry.name);
    if (!entry.isFile() || !problem)
      throw new Error(`problem-hints/ には問題 ID と一致する .md だけを置けます: ${file}`);
    const hint = readFileSync(file, "utf8").trim();
    visit(problemHintParser.parse(hint), (node) => {
      if (node.type === "image" || node.type === "imageReference")
        throw new Error(`問題ごとのヒントに画像は書けません: ${file}`);
    });
    const { segments, issues } = parseOsBlocks(hint);
    if (segments.some((segment) => segment.kind === "os") || issues.length)
      throw new Error(`問題ごとのヒントに :::os は書けません: ${file}`);
    problem.hint = hint;
  }
  const { errors } = readProblems(manifest.problems, manifest.runner);
  if (errors.length) throw new Error(`${dir}: ${errors.join("\n")}`);
}

/**
 * 課題 1 つ (`parent` を渡すとその課題の類題) を読み、配布一式と非公開の素材を組み立てる。
 * 類題は親と同じパターンで、レッスンを作らず、固定した開始点と入れ子の予備を持たない。
 */
function readTask(ctx: UnitContext, taskDir: string, taskId: string, parent?: TaskSeed): TaskSeed {
  const { root, stageId, unitId, referenceMap, registry } = ctx;
  const label = parent ? "類題" : "課題";
  for (const dir of [taskDir, join(taskDir, "private")]) {
    if (existsSync(join(dir, ".stella-solution.json")))
      throw new Error(`.stella-solution.json は解答例・誤答の直下だけに置けます: ${dir}`);
    if (existsSync(join(dir, ".stella-mutant.json")))
      throw new Error(
        `.stella-mutant.json は git-record の誤答フォルダー直下だけに置けます: ${dir}`,
      );
  }
  // 学習フォルダーでは `<課題>-fixed-start/` を固定した開始点に使う。課題と取り違えない。
  if (taskId.endsWith(FIXED_START_SUFFIX))
    throw new Error(
      `${label}のフォルダー名を ${FIXED_START_SUFFIX} で終わらせることはできません: ${taskId}`,
    );
  const raw = record(json(join(taskDir, "task.json")));
  const environment = readEnvironment(root, raw.environment);
  const definition = parseTaskDefinition(raw, environment);
  if (definition.id !== `${stageId}/${unitId}/${taskId}`)
    throw new Error(`task.id とディレクトリが一致しません: ${definition.id}`);
  if (definition.problems?.some(({ hint }) => hint !== undefined))
    throw new Error(
      `問題ごとのヒントは problem-hints/<問題ID>.md に書いてください: ${definition.id}`,
    );
  const runtime = toRuntimeManifest(definition, environment);
  addProblemHints(taskDir, runtime, parent !== undefined);
  if (!ctx.patterns.has(definition.pattern))
    throw new Error(`未知のパターン: ${definition.pattern}`);
  assertKnownSkills([...definition.skills.uses, ...definition.skills.assesses], ctx.skills);
  for (const id of definition.sources)
    if (!ctx.references.some((r) => r.id === id)) throw new Error(`未知の参照元: ${id}`);
  if (parent) {
    const refs = definition.refs ?? definition.problems?.find((p) => p.refs !== undefined)?.refs;
    if (refs !== undefined)
      throw new Error(`類題 ${definition.id} には refs を書けません: ${JSON.stringify(refs)}`);
    // 類題は同じ実装パターンの別の問題 (07 §7.2)。パターンを変えたら類題ではない。
    if (definition.pattern !== parent.definition.pattern)
      throw new Error(
        `類題のパターン (${definition.pattern}) が親の課題 (${parent.definition.pattern}) と違います: ${definition.id}`,
      );
    const kindProblem = variantKindProblem(definition.kind);
    if (kindProblem) throw new Error(`${kindProblem}: ${definition.id}`);
    if (definition.problems?.some((problem) => problem.after))
      throw new Error(`類題には problems の after を書けません: ${definition.id}`);
    if (definition.fixedStart)
      throw new Error(`類題には fixedStart を書けません: ${definition.id}`);
    for (const rel of ["private/variants", "private/variant-templates", "fixed-start"])
      if (existsSync(join(taskDir, rel)))
        throw new Error(`類題には ${rel} を置けません: ${definition.id}`);
  }
  const readmePath = join(taskDir, "README.md");
  const hasReadme = lstatSync(readmePath, { throwIfNoEntry: false }) !== undefined;
  if (definition.problems && hasReadme) {
    const comment = definition.runner === "static-preview" ? "<!-- 問N ... -->" : "// 問N";
    throw new Error(
      `問題つきの課題には README.md を置きません。問題文と条件は問題ファイルの ${comment} のコメントに、手がかりは task.json の refs に書きます (類題では refs は使えません)。課題 ID ${definition.id}`,
    );
  }
  for (const rel of parent ? TASK_REQUIRED_PATHS : [...TASK_REQUIRED_PATHS, "private/variants"]) {
    // 問題つきの課題は AI の一次レビューを通さないので、観点の review.md は置かない。
    if (rel === "private/review.md" && definition.problems) continue;
    if (rel === "README.md" && definition.problems) continue;
    if (!existsSync(join(taskDir, rel)) || lstatSync(join(taskDir, rel)).isSymbolicLink())
      throw new Error(`${label}に ${rel} が必要です: ${definition.id}`);
  }
  assertProblemFiles(taskDir, definition);
  // 類題の課題文は単元の参照元の記録 (references.json) に載らない非公開の場所にあるので、
  // 参照元は親の課題文のものを使う。教材内の画像を参照できないのは課題と同じ。
  const readmeId = parent
    ? `tasks/${basename(parent.directory)}/private/variants/${taskId}/README.md`
    : `tasks/${taskId}/README.md`;
  const readme = hasReadme ? readFileSync(readmePath, "utf8") : "";
  // 課題の配布物 (starter・tests・README・manifest) にも LMS の課題文にも教材内の画像は
  // 載らないので、README から参照すると受講者には壊れた画像になる。公開前に止める。
  const contentIds = referenceContentIds(readme, readmeId);
  if (contentIds.length > 1)
    throw new Error(
      `${label}の README に教材内の画像は使えません (配布されません): ${contentIds.slice(1).join(", ")} (${definition.id})`,
    );
  const taskReferences = parent
    ? (parent.bundle.manifest.references ?? [])
    : publicReferences(referenceMap, registry, contentIds);
  const manifest = { ...runtime, references: taskReferences };
  const testFiles = collectFiles(join(taskDir, "tests"), "tests");
  // 課題の版 (contentHash) を変えないよう、配布する README は従来の表示を使う。
  const readmeFile = Buffer.from(
    referencedMarkdown(readme, taskReferences, referenceMap, readmeId, "full"),
  ).toString("base64");
  // 公開の問題ごとのヒントは manifest に入れる。課題全体のヒント・解答例・解説は
  // 解放条件 (07 §8) を満たした受講者にだけ API (`/api/tasks/help`) が返す。
  const manifestFile = Buffer.from(JSON.stringify(manifest, null, 2)).toString("base64");
  /** starter (または固定した開始点) に tests・README・task.json を足した配布一式。 */
  const assemble = (starter: Record<string, string>) => {
    const files: Record<string, string> = {};
    // Windows でも衝突する名前と、ファイル・ディレクトリの競合を検出する。
    const bundlePaths = new Set(["readme.md", ".stella"]);
    for (const [key, value] of Object.entries({ ...starter, ...testFiles })) {
      const normalized = key.toLowerCase();
      if (
        (key in starter && key in testFiles) ||
        [...bundlePaths].some(
          (other) =>
            normalized === other ||
            normalized.startsWith(`${other}/`) ||
            other.startsWith(`${normalized}/`),
        )
      )
        throw new Error(`配布ファイルが衝突しています: ${key} (${definition.id})`);
      bundlePaths.add(normalized);
      files[key] = value;
    }
    if (hasReadme) files["README.md"] = readmeFile;
    files[".stella/task.json"] = manifestFile;
    return files;
  };
  const starter = collectFiles(join(taskDir, "starter"));
  const files = assemble(starter);
  const tooLarge = bundleSizeProblem(files);
  if (tooLarge) throw new Error(`${tooLarge}: ${definition.id}`);
  const hints = readFileSync(join(taskDir, "hints.md"));
  assertHintSteps(hints.toString("utf8"), definition);
  // 予備の類題 (`private/variants/`) は親の素材に入れない。類題はそれぞれ自分の課題として
  // seed され、出題した受講者にだけ配る (#39)。
  const reviewFile = join(taskDir, "private/review.md");
  const solutionRemoves: string[] = [];
  const privateFiles: Record<string, string> = {
    ...collectFiles(join(taskDir, "private/solution"), "solution", false, solutionRemoves),
    "explanation.md": readFileSync(join(taskDir, "private/explanation.md")).toString("base64"),
  };
  assertRubricGuides(definition, starter, testFiles, privateFiles);
  if (existsSync(reviewFile))
    privateFiles["review.md"] = readFileSync(reviewFile).toString("base64");
  privateFiles["hints.md"] = hints.toString("base64");
  for (const path of solutionRemoves) assertRemovable(path, definition);
  // 非公開の素材は D1 の 1 行 (task_private) に入り、API が 1 回の要求で読む。配布一式と同じ上限。
  const privateTooLarge = bundleSizeProblem(privateFiles);
  if (privateTooLarge)
    throw new Error(`非公開の素材 (private/・hints.md) の${privateTooLarge}: ${definition.id}`);
  const fixedStart = parent
    ? undefined
    : readFixedStart(taskDir, definition, starter, files, privateFiles, assemble);
  const mutantRemoves: Record<string, string[]> = {};
  const mutants = readMutants(
    taskDir,
    definition,
    starter,
    privateFiles,
    parent !== undefined,
    mutantRemoves,
  );
  // 固定した開始点の無い課題は、これまでと同じ版 (contentHash) のままにする。
  const contentHash = createHash("sha256")
    .update(
      JSON.stringify({
        definition: taskRevisionDefinition(definition),
        files,
        ...(fixedStart ? { fixedStart } : {}),
      }),
    )
    .digest("hex");
  return {
    stageId,
    unitId,
    lessonId: parent || manifest.problemSteps ? null : `task-${unitId}-${taskId}`,
    ...(parent ? { variantOf: parent.definition.id } : {}),
    definition,
    bundle: { manifest, contentHash, files },
    privateFiles,
    ...(solutionRemoves.length ? { solutionRemoves } : {}),
    ...(Object.keys(mutantRemoves).length ? { mutantRemoves } : {}),
    ...(fixedStart ? { fixedStart } : {}),
    ...(mutants ? { mutants } : {}),
    directory: taskDir,
  };
}

function assertRubricGuides(
  definition: TaskDefinition,
  starter: Record<string, string>,
  tests: Record<string, string>,
  privateFiles: Record<string, string>,
): void {
  const fields = definition.review.rubric.flatMap(({ id, guide }) => {
    if (!guide) return [];
    const at = `review.rubric[${id}].guide`;
    return [
      { at: `${at}.problem`, text: guide.problem },
      { at: `${at}.why`, text: guide.why },
      ...(guide.example
        ? [
            { at: `${at}.example.ng`, text: guide.example.ng },
            { at: `${at}.example.ok`, text: guide.example.ok },
          ]
        : []),
    ];
  });
  if (fields.length === 0) return;

  const decode = (value: string) => Buffer.from(value, "base64").toString("utf8");
  const { hits } = checkSolutionLeak({
    texts: fields.map(({ text }) => text),
    solution: Object.entries(privateFiles)
      .filter(([path]) => path.startsWith("solution/"))
      .map(([, value]) => decode(value)),
    known: [...Object.values(starter), ...Object.values(tests)].map(decode),
    strict: false,
  });
  if (hits.length > 0)
    throw new Error(
      hits
        .map((index) => `${fields[index].at}: 解答例と重なる記述があります (${definition.id})`)
        .join("\n"),
    );
}

/**
 * 誤答で落ちることを手元で確かめられる runner か。環境の診断は受講者のコードを見ず、CI と公開は
 * 受講者の GitHub Actions で動くので、誤答を手元で確かめられない。
 */
export function mutantsCheckable(definition: TaskDefinition): boolean {
  const runner = RUNNERS[definition.runner];
  return runner.runsLocally && runner.plan !== "diagnose";
}

/**
 * `private/mutants/` (任意。類題では必須) を読む。典型的な誤答を 1 つ 1 フォルダーで置き、中身は
 * 解答例に重ねるファイル (受講者が書き換えるファイルだけ)。テスト・設定 (protected)・README・
 * `.stella/` を変える誤答は、テストを壊すだけで誤答を確かめないので置けない。
 * git-record の誤答直下の `.stella-mutant.json` だけは、Git の準備を省く指定として読む。
 * 類題は在庫に入れる前に「典型的な誤答がテストで落ちる」ことを確かめる (07 §7.2) ので、
 * 手元で確かめられる runner の類題には 1 つ以上を求める。
 */
function readMutants(
  taskDir: string,
  definition: TaskDefinition,
  starter: Record<string, string>,
  privateFiles: Record<string, string>,
  isVariant: boolean,
  mutantRemoves: Record<string, string[]>,
): Record<string, Record<string, string>> | undefined {
  const dir = join(taskDir, "private/mutants");
  const required = isVariant && mutantsCheckable(definition);
  const missing = () =>
    new Error(
      `類題には典型的な誤答 (private/mutants/<名前>/) が 1 つ以上必要です (解答例に重ねてテストで落ちることを確かめます): ${definition.id}`,
    );
  if (!existsSync(dir)) {
    if (required) throw missing();
    return undefined;
  }
  if (lstatSync(dir).isSymbolicLink() || !lstatSync(dir).isDirectory())
    throw new Error(`private/mutants はディレクトリにしてください: ${definition.id}`);
  if (!mutantsCheckable(definition))
    throw new Error(
      `runner ${definition.runner} の課題は誤答を手元で確かめられないので、private/mutants を置けません: ${definition.id}`,
    );
  const editable = new Set([
    ...Object.keys(starter),
    ...Object.keys(privateFiles)
      .filter((key) => key.startsWith("solution/"))
      .map((key) => key.slice("solution/".length)),
  ]);
  const mutants: Record<string, Record<string, string>> = {};
  for (const name of sortNatural(readdirSync(dir))) {
    if (name === ".gitkeep") continue;
    const path = join(dir, name);
    const stat = lstatSync(path);
    if (stat.isSymbolicLink() || !stat.isDirectory())
      throw new Error(
        `private/mutants/ には誤答を 1 つ 1 フォルダーで置いてください: ${name} (${definition.id})`,
      );
    const removes: string[] = [];
    const files = collectFiles(path, "", definition.runner === "git-record", removes);
    for (const rel of removes) {
      assertRemovable(rel, definition);
      if (!editable.has(rel))
        throw new Error(
          `誤答で消せるのは starter・解答例にあるファイルだけです: ${rel} (${definition.id})`,
        );
    }
    if (removes.length) mutantRemoves[name] = removes;
    if (Object.keys(files).length === 0 && removes.length === 0)
      throw new Error(`誤答 ${name} にファイルがありません: ${definition.id}`);
    for (const key of Object.keys(files)) {
      if (definition.runner === "git-record" && key === ".stella-mutant.json") continue;
      if (matchesPattern(key, definition.protected))
        throw new Error(
          `誤答ではテスト・設定 (protected) を変えられません: ${name}/${key} (${definition.id})`,
        );
      if (!editable.has(key))
        throw new Error(
          `誤答に置けるのは starter・解答例にあるファイルだけです: ${name}/${key} (${definition.id})`,
        );
    }
    mutants[name] = files;
  }
  if (Object.keys(mutants).length === 0) {
    if (required) throw missing();
    return undefined;
  }
  return mutants;
}

/**
 * `hints.md` を段に分けられ、段の数が `support.hintLevels` と一致することを確かめる。
 * 段は `## ヒント<番号> <題>` で始める (方針 → 手がかりのコード の順。解答例は最後の段として
 * `private/solution/` から出すので hints.md には書かない)。ヒント 0 段の課題は本文の無い hints.md。
 */
export function assertHintSteps(markdown: string, definition: TaskDefinition): void {
  const parsed = parseTaskHints(markdown);
  if (!parsed.ok) throw new Error(`${parsed.errors.join("\n")} (${definition.id})`);
  if (parsed.hints.length !== definition.support.hintLevels)
    throw new Error(
      `hints.md の段の数 (${parsed.hints.length}) が support.hintLevels (${definition.support.hintLevels}) と一致しません: ${definition.id}`,
    );
}

/**
 * `fixed-start/` (任意) を読み、配布一式を組み立てる。提出の照合が通常の配布と同じ
 * テスト・設定で行われるよう protected のファイルは変えさせず、この課題の解答例も配らない。
 */
function readFixedStart(
  taskDir: string,
  definition: TaskDefinition,
  starter: Record<string, string>,
  files: Record<string, string>,
  privateFiles: Record<string, string>,
  assemble: (starter: Record<string, string>) => Record<string, string>,
): Record<string, string> | undefined {
  const dir = join(taskDir, "fixed-start");
  let stat: ReturnType<typeof lstatSync>;
  try {
    stat = lstatSync(dir);
  } catch {
    if (definition.fixedStart)
      throw new Error(`fixedStart は fixed-start/ のある課題だけに書けます: ${definition.id}`);
    return undefined;
  }
  if (stat.isSymbolicLink() || !stat.isDirectory())
    throw new Error(`fixed-start はディレクトリにしてください: ${definition.id}`);
  // 確認A・Bは公式ドキュメントの参照だけで解く (07 §8)。支援になる開始点は置かない。
  if (definition.kind.startsWith("assessment-"))
    throw new Error(`確認A・Bには固定した開始点を置けません: ${definition.id}`);
  // 開始点は前の課題の動く実装を含む。どの課題の実装かを推測せず教材に書かせ、受け取った
  // 受講者のそれらの課題の提出も支援付きにする (写して前の課題を出せるため)。
  if (!definition.fixedStart)
    throw new Error(
      `fixed-start/ のある課題には fixedStart.covers (開始点が実装を含む前の課題) が必要です: ${definition.id}`,
    );
  const fixedStart = assemble(collectFiles(dir));
  const tooLarge = bundleSizeProblem(fixedStart);
  if (tooLarge) throw new Error(`固定した開始点の${tooLarge}: ${definition.id}`);
  const protectedOf = (all: Record<string, string>) =>
    Object.keys(all)
      .filter((path) => matchesPattern(path, definition.protected))
      .sort();
  const expected = protectedOf(files);
  const actual = protectedOf(fixedStart);
  if (
    expected.length !== actual.length ||
    expected.some((path, i) => path !== actual[i] || files[path] !== fixedStart[path])
  )
    throw new Error(
      `固定した開始点ではテスト・設定 (protected) を変えられません: ${definition.id}`,
    );
  for (const [key, value] of Object.entries(privateFiles)) {
    if (!key.startsWith("solution/")) continue;
    const rel = key.slice("solution/".length);
    if (fixedStart[rel] === value && starter[rel] !== value)
      throw new Error(
        `固定した開始点に、この課題の解答例と同じファイルは置けません: ${rel} (${definition.id})`,
      );
  }
  return fixedStart;
}

/**
 * 固定した開始点が実装を含む課題 (`fixedStart.covers`) は、同じステージでこの課題より前の課題に限る。
 * `tasks` は 1 つのステージの課題をステージの順 (単元 → 課題) に並べたもの。
 */
export function assertFixedStartCovers(tasks: TaskSeed[]): void {
  const earlier = new Set<string>();
  for (const task of tasks) {
    for (const id of task.definition.fixedStart?.covers ?? [])
      if (!earlier.has(id))
        throw new Error(
          tasks.some((t) => t.definition.id === id)
            ? `fixedStart.covers: この課題より前の課題だけを書けます: ${id} (${task.definition.id})`
            : `fixedStart.covers: 同じステージの課題が見つかりません: ${id} (${task.definition.id})`,
        );
    earlier.add(task.definition.id);
  }
}
