import { createHash } from "node:crypto";
import { existsSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  validateEnvironmentRequirement,
  type EnvironmentRequirement,
} from "../../shared/src/tasks/environment.js";
import {
  isSafeRelativePattern,
  readProblemChecks,
  readProblemStaticChecks,
  TASK_MANIFEST_MAX_BYTES,
} from "../../shared/src/tasks/manifest.js";
import { bundleSizeProblem, type TaskBundle } from "../../shared/src/tasks/catalog.js";
import { FIGURE_FOLDER } from "../../shared/src/tasks/problem-figures.js";
import {
  PROBLEM_FIGURE_MARKER,
  problemFigureMarkerLines,
} from "../../shared/src/tasks/problem-markdown.js";
import { problemStatementFromSource } from "../../shared/src/tasks/problem-steps.js";
import { readTaskDiagrams, type TaskDiagram } from "./problem-diagrams.js";
import { readProblemStatements } from "./problem-statements.js";
import { RUNNERS } from "../../shared/src/tasks/runners.js";
import {
  isProblemSource,
  type ProblemPaths,
  type TaskProblem,
  isCheckProblemRunner,
  problemCheckPath,
  problemFiles,
} from "../../shared/src/tasks/problems.js";
import { matchesPattern } from "../../shared/src/tasks/submission.js";
import { publicReferences, readSourceRegistry, readUnitReferences } from "./source-references.js";
import type { PublicSourceReference } from "../../shared/src/tasks/source-reference.js";
import { parseOsBlocks } from "../../shared/src/markdown/os-blocks.js";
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
   * 動画のあとに問題を出す課題は null。
   */
  lessonId: string | null;
  problemSteps?: { problemId: string; stepLessonId: string }[];
  refs?: { problemId: string; position: number; stageId: string; lessonId: string }[];
  definition: TaskDefinition;
  diagrams?: ReadonlyMap<string, TaskDiagram>;
  bundle: TaskBundle;
  privateFiles: Record<string, string>;
  /** 検査専用の削除指定。配布・seed の素材には含めない。 */
  solutionRemoves?: string[];
  mutantRemoves?: Record<string, string[]>;
  /**
   * 典型的な誤答 (任意。`private/mutants/<名前>/`)。解答例に重ねると手元の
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

/** 課題に必ず置くファイルとフォルダー。 */
const TASK_REQUIRED_PATHS = ["starter", "tests", "private/solution"] as const;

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
  for (const taskId of sortNatural(readdirSync(tasksRoot))) {
    const taskDir = join(tasksRoot, taskId);
    if (!lstatSync(taskDir).isDirectory())
      throw new Error(`tasks/: ディレクトリが必要です: ${taskId}`);
    const task = readTask(ctx, taskDir, taskId);
    tasks.push(task);
  }
  return { unit: { stageId, unitId, config, references }, tasks };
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
    if (problem.statement) {
      const at = `${definition.id} の問題 ${problem.id} の statement`;
      const { issues: diagnostics } = parseOsBlocks(problem.statement);
      if (diagnostics.length)
        throw new Error(
          diagnostics.map(({ line, message }) => `${at}:${line} ${message}`).join("\n"),
        );
    }
    const checkPath = problemCheckPath(problem);
    if (checkPath && isCheckProblemRunner(definition.runner)) {
      const file = join(taskDir, checkPath);
      if (!lstatSync(file, { throwIfNoEntry: false })?.isFile())
        throw new Error(`問題 ${problem.id} に ${checkPath} が必要です: ${definition.id}`);
      readProblemChecks(definition.runner, readFileSync(file, "utf8"), checkPath);
      continue;
    }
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

export function readProblemComment(
  runner: TaskDefinition["runner"],
  problem: TaskProblem,
  files: Record<string, string>,
) {
  const path = problemFiles(runner, problem.id, problem.folder)?.source;
  const file = path ? files[path] : undefined;
  if (!file) return;
  const source = Buffer.from(file, "base64").toString("utf8");
  return problemStatementFromSource(source, path);
}

function assertDiagramMarkers(
  definition: TaskDefinition,
  files: Record<string, string>,
  diagrams: ReadonlyMap<string, TaskDiagram>,
) {
  for (const id of diagrams.keys()) {
    const problem = definition.problems?.find((entry) => entry.id === id);
    if (!problem) throw new Error(`${definition.id}: 図に対応する問題 ${id} が存在しません`);
    if (problem.statement !== undefined)
      throw new Error(`${definition.id}: statement を持つ問題 ${id} に figures/ は使えません`);
  }
  for (const problem of definition.problems ?? []) {
    const details = readProblemComment(definition.runner, problem, files)?.details ?? [];
    const markers = problemFigureMarkerLines(details).length;
    const hasDiagram = diagrams.has(problem.id);
    const at = `${definition.id} の問題 ${problem.id}`;
    if (markers > 1) throw new Error(`${at}: 図の目印は 1 つだけにしてください`);
    if (hasDiagram && !markers)
      throw new Error(`${at}: 雛形に図の目印「${PROBLEM_FIGURE_MARKER}」がありません`);
    if (markers && !hasDiagram)
      throw new Error(`${at}: 図の目印に対応する figures/${problem.id}.svg がありません`);
    if (hasDiagram && !definition.problems.some(({ after }) => after))
      throw new Error(`${at}: figures/ には problemSteps が必要です`);
  }
}

/**
 * 課題 1 つを読み、配布一式と非公開の素材を組み立てる。
 */
function readTask(ctx: UnitContext, taskDir: string, taskId: string): TaskSeed {
  const { root, stageId, unitId, referenceMap, registry } = ctx;
  for (const dir of [taskDir, join(taskDir, "private")]) {
    if (existsSync(join(dir, ".stella-solution.json")))
      throw new Error(`.stella-solution.json は解答例・誤答の直下だけに置けます: ${dir}`);
    if (existsSync(join(dir, ".stella-mutant.json")))
      throw new Error(
        `.stella-mutant.json は git-record の誤答フォルダー直下だけに置けます: ${dir}`,
      );
  }
  const raw = record(json(join(taskDir, "task.json")));
  const environment = readEnvironment(root, raw.environment);
  const { task, media } = readProblemStatements(taskDir, raw);
  const definition = parseTaskDefinition(task, environment);
  if (definition.id !== `${stageId}/${unitId}/${taskId}`)
    throw new Error(`task.id とディレクトリが一致しません: ${definition.id}`);
  const runtime = toRuntimeManifest(definition, environment);
  if (!ctx.patterns.has(definition.pattern))
    throw new Error(`未知のパターン: ${definition.pattern}`);
  assertKnownSkills([...definition.skills.uses, ...definition.skills.assesses], ctx.skills);
  for (const id of definition.sources)
    if (!ctx.references.some((r) => r.id === id)) throw new Error(`未知の参照元: ${id}`);
  const readmePath = join(taskDir, "README.md");
  const hasReadme = lstatSync(readmePath, { throwIfNoEntry: false }) !== undefined;
  if (hasReadme) {
    const comment = definition.runner === "static-preview" ? "<!-- 問N ... -->" : "// 問N";
    throw new Error(
      `問題つきの課題には README.md を置きません。ファイル単位の問題文は ${comment} のコメントに、確認だけの問題やフォルダー単位の問題文は statement に、手がかりは task.json の refs に書きます。課題 ID ${definition.id}`,
    );
  }
  for (const rel of TASK_REQUIRED_PATHS) {
    if (
      (rel === "starter" || rel === "private/solution") &&
      definition.problems?.some(({ check }) => check) &&
      lstatSync(join(taskDir, rel), { throwIfNoEntry: false }) === undefined
    )
      continue;
    if (!existsSync(join(taskDir, rel)) || lstatSync(join(taskDir, rel)).isSymbolicLink())
      throw new Error(`課題に ${rel} が必要です: ${definition.id}`);
  }
  assertProblemFiles(taskDir, definition);
  const readmeId = `tasks/${taskId}/README.md`;
  const taskReferences = publicReferences(referenceMap, registry, [readmeId]);
  const manifest = { ...runtime, references: taskReferences };
  const testFiles = collectFiles(join(taskDir, "tests"), "tests");
  const manifestBytes = Buffer.from(JSON.stringify(manifest, null, 2));
  if (
    manifest.problems?.some(({ statement }) => statement !== undefined) &&
    manifestBytes.length > TASK_MANIFEST_MAX_BYTES
  )
    throw new Error(`問題文を含む .stella/task.json は 64KiB までです: ${definition.id}`);
  const manifestFile = manifestBytes.toString("base64");
  /** starter に tests と課題の定義を足した配布一式。 */
  const assemble = (starter: Record<string, string>) => {
    const files: Record<string, string> = {};
    // Windows でも衝突する名前と、ファイル・ディレクトリの競合を検出する。
    const bundlePaths = new Set(["readme.md", ".stella", FIGURE_FOLDER]);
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
    files[".stella/task.json"] = manifestFile;
    return { ...files, ...media };
  };
  const starterPath = join(taskDir, "starter");
  const starter = existsSync(starterPath) ? collectFiles(starterPath) : {};
  const files = assemble(starter);
  let diagrams: ReadonlyMap<string, TaskDiagram>;
  try {
    diagrams = readTaskDiagrams(taskDir, root);
  } catch (cause) {
    const message = cause instanceof Error ? cause.message : String(cause);
    throw new Error(`${definition.id}: ${message}`, { cause });
  }
  assertDiagramMarkers(definition, files, diagrams);
  const tooLarge = bundleSizeProblem(files);
  if (tooLarge) throw new Error(`${tooLarge}: ${definition.id}`);
  const solutionRemoves: string[] = [];
  const solutionPath = join(taskDir, "private/solution");
  const privateFiles = existsSync(solutionPath)
    ? collectFiles(solutionPath, "solution", false, solutionRemoves)
    : {};
  for (const path of solutionRemoves) assertRemovable(path, definition);
  // 非公開の素材は D1 の 1 行 (task_private) に入り、API が 1 回の要求で読む。配布一式と同じ上限。
  const privateTooLarge = bundleSizeProblem(privateFiles);
  if (privateTooLarge)
    throw new Error(`非公開の素材 (private/) の${privateTooLarge}: ${definition.id}`);
  const mutantRemoves: Record<string, string[]> = {};
  const mutants = readMutants(taskDir, definition, starter, privateFiles, mutantRemoves);
  const contentHash = createHash("sha256")
    .update(
      JSON.stringify({
        definition: taskRevisionDefinition(definition),
        files,
      }),
    )
    .digest("hex");
  return {
    stageId,
    unitId,
    lessonId: manifest.problemSteps ? null : `task-${unitId}-${taskId}`,
    definition,
    bundle: { manifest, contentHash, files },
    ...(diagrams.size ? { diagrams } : {}),
    privateFiles,
    ...(solutionRemoves.length ? { solutionRemoves } : {}),
    ...(Object.keys(mutantRemoves).length ? { mutantRemoves } : {}),
    ...(mutants ? { mutants } : {}),
    directory: taskDir,
  };
}

/**
 * 誤答で落ちることを手元で確かめられる runner か。環境の診断は受講者のコードを見ず、CI と公開は
 * 受講者の GitHub Actions で動くので、誤答を手元で確かめられない。
 */
function mutantsCheckable(definition: TaskDefinition): boolean {
  const runner = RUNNERS[definition.runner];
  return runner.runsLocally && runner.plan !== "diagnose";
}

/**
 * `private/mutants/` (任意) を読む。典型的な誤答を 1 つ 1 フォルダーで置き、中身は
 * 解答例に重ねるファイル (受講者が書き換えるファイルだけ)。テスト・設定 (protected)・README・
 * `.stella/` を変える誤答は、テストを壊すだけで誤答を確かめないので置けない。
 * git-record の誤答直下の `.stella-mutant.json` だけは、Git の準備を省く指定として読む。
 */
function readMutants(
  taskDir: string,
  definition: TaskDefinition,
  starter: Record<string, string>,
  privateFiles: Record<string, string>,
  mutantRemoves: Record<string, string[]>,
): Record<string, Record<string, string>> | undefined {
  const dir = join(taskDir, "private/mutants");
  if (!existsSync(dir)) return undefined;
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
  return Object.keys(mutants).length === 0 ? undefined : mutants;
}
