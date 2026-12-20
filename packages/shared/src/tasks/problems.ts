/**
 * 課題の中の「問題」。確認・提出・記録の単位で、1 問 1 ファイルまたは 1 フォルダー。
 * パスは ID からこの関数だけで決める。課題ごとにパスは書かない。
 */

import { sha256Hex } from "./hash.js";
import { type ProblemFigure, problemFigurePath, readProblemFigures } from "./problem-figures.js";
import { withoutLineComments } from "./starter-code.js";
import type { TaskManifest } from "./manifest.js";
import { RUNNERS, type RunnerId, type RunnerPlanKind } from "./runners.js";

/** `^[a-z0-9][a-z0-9-]*$`。`..`・空白・`-p:` はここに当たらない。 */
export const PROBLEM_ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/;

export const PROBLEM_STATEMENT_LIMIT = 8_000;

export type StyleCondition = {
  kind: "lint" | "use" | "avoid";
  target: string;
  description?: string;
};

export interface StyleFinding {
  condition: number;
  matched: boolean;
  locations: { file: string; line: number; column: number }[];
}

export type StyleReviewStatus = "pending" | "fix" | "accept" | "unavailable";

export interface StyleReviewFeedback {
  reason: string;
  examples: { condition: number; before: string; after: string }[];
}

export type CheckProblemRunner = "git-record" | "env-diagnose" | "ci-deploy";

export function isCheckProblemRunner(runner: RunnerId | null): runner is CheckProblemRunner {
  return runner === "git-record" || runner === "env-diagnose" || runner === "ci-deploy";
}

export interface TaskProblem {
  id: string;
  title: string;
  folder?: true;
  check?: true;
  statement?: string;
  figures?: ProblemFigure[];
  after?: string;
  style?: StyleCondition[];
}

export function problemCheckPath(problem: Pick<TaskProblem, "id" | "check">): string | undefined {
  return problem.check ? `tests/${problem.id}.checks.json` : undefined;
}

export function isProblemId(value: string): boolean {
  return PROBLEM_ID_PATTERN.test(value);
}

type ProblemFileExtensions = readonly [source: string, test: string];

const PROBLEM_RUNNER_EXTENSIONS: Partial<Record<RunnerId, ProblemFileExtensions>> = {
  "ts-test": ["ts", "test.ts"],
  "node-test": ["js", "test.js"],
  "dom-test": ["js", "test.js"],
  "static-preview": ["html", "checks.json"],
};
const PROBLEM_PLAN_EXTENSIONS: Partial<Record<RunnerPlanKind, ProblemFileExtensions>> = {
  vitest: ["ts", "test.ts"],
  typescript: ["ts", "test.ts"],
  playwright: ["js", "spec.js"],
  next: ["jsx", "spec.js"],
};

function problemFileExtensions(runner: RunnerId): ProblemFileExtensions | undefined {
  return PROBLEM_RUNNER_EXTENSIONS[runner] ?? PROBLEM_PLAN_EXTENSIONS[RUNNERS[runner].plan];
}

export interface ProblemPaths {
  source: string;
  test: string;
  folder?: true;
}

export function isProblemSource(paths: ProblemPaths, path: string): boolean {
  return paths.folder ? path.startsWith(`${paths.source}/`) : path === paths.source;
}

export function allowsEmptyProblemSubmission(
  manifest: Pick<TaskManifest, "problems">,
  id?: string,
): boolean {
  return (
    manifest.problems?.some((problem) => problem.id === id && (problem.folder || problem.check)) ??
    false
  );
}

/** 書けない runner や不正な ID は null。 */
export function problemFiles(runner: RunnerId, id: string, folder?: true): ProblemPaths | null {
  const extensions = problemFileExtensions(runner);
  if (!extensions || !isProblemId(id)) return null;
  if (folder && id === "shared") return null;
  const [source, test] = extensions;
  return {
    source: folder ? `src/${id}` : `src/${id}.${source}`,
    test: `tests/${id}.${test}`,
    ...(folder ? { folder } : {}),
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function readStyleConditions(raw: unknown): StyleCondition[] | undefined {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 20) return undefined;
  const result: StyleCondition[] = [];
  for (const item of raw) {
    if (!isObject(item)) return undefined;
    const { kind, target, description } = item;
    if (kind !== "lint" && kind !== "use" && kind !== "avoid") return undefined;
    const pattern =
      kind === "lint"
        ? /^(?:[a-z][a-z-]*\/)?[a-z][a-z0-9-]*$/
        : /^[\p{ID_Start}$_][\p{ID_Continue}$-]*(?:\.[\p{ID_Start}$_][\p{ID_Continue}$-]*)*$/u;
    if (typeof target !== "string" || target.length > 100 || !pattern.test(target))
      return undefined;
    if (
      description !== undefined &&
      (typeof description !== "string" || !description.trim() || description.length > 200)
    )
      return undefined;
    if (
      Object.keys(item).some((key) => key !== "kind" && key !== "target" && key !== "description")
    )
      return undefined;
    if (result.some((condition) => condition.kind === kind && condition.target === target))
      return undefined;
    result.push({
      kind,
      target,
      ...(typeof description === "string" ? { description: description.trim() } : {}),
    });
  }
  return result;
}

/**
 * `problems` は 1 件以上で、書ける手順だけを通す。
 * `runner` が null なのは、runner 自体がまだ不正なとき。
 */
export function readProblems(
  raw: unknown,
  runner: RunnerId | null,
): { problems?: TaskProblem[]; errors: string[] } {
  const errors: string[] = [];
  const checkRunner = isCheckProblemRunner(runner);
  if (runner !== null && !checkRunner && !problemFileExtensions(runner)) {
    errors.push("この runner では problems を指定できません");
  }
  if (!Array.isArray(raw) || raw.length === 0) {
    errors.push("problems は 1 件以上の配列で書いてください");
    return { errors };
  }
  const problems: TaskProblem[] = [];
  const seen = new Set<string>();
  for (let index = 0; index < raw.length; index++) {
    const item = raw[index];
    const at = `problems[${index}]`;
    if (!isObject(item)) {
      errors.push(`${at} はオブジェクトで書いてください`);
      continue;
    }
    const id = typeof item.id === "string" ? item.id : "";
    const title = typeof item.title === "string" ? item.title.trim() : "";
    const check = item.check === true;
    const style = readStyleConditions(item.style);
    if (item.style !== undefined && (!style || check || checkRunner)) {
      errors.push(
        `${at}.style はファイルやフォルダーの問題に 1〜20 件の有効な条件を指定してください`,
      );
    }
    if (item.check !== undefined && !check) {
      errors.push(`${at}.check は true を指定するか省略してください`);
    }
    if (runner !== null && check !== checkRunner) {
      errors.push(
        checkRunner
          ? `${at}.check に true を指定してください (ファイルやフォルダーの問題は static-preview または手順が vitest・typescript・playwright・next の課題で使えます)`
          : `${at}.check は git-record・env-diagnose・ci-deploy で使えます`,
      );
    }
    if (runner === "static-preview" && style?.some(({ kind }) => kind === "lint")) {
      errors.push(`${at}.style の lint は JavaScript・TypeScript の runner で使えます`);
    }
    const statement = typeof item.statement === "string" ? item.statement : undefined;
    const figures = readProblemFigures(item.figures, statement);
    if (item.figures !== undefined && !figures)
      errors.push(`${at}.figures は問題文の段落の境目に置く図・代替文・SHA-256 が必要です`);
    if (item.statement !== undefined) {
      if (!statement?.trim() || statement.length > PROBLEM_STATEMENT_LIMIT) {
        errors.push(
          `${at}.statement は空でない ${PROBLEM_STATEMENT_LIMIT} 文字以内の Markdown で書いてください`,
        );
      }
      if (!check && item.folder !== true) {
        errors.push(`${at}.statement は確認だけの問題かフォルダー単位の問題に書いてください`);
      }
    }
    const folder = item.folder === true ? true : undefined;
    if (item.folder !== undefined && !folder) {
      errors.push(`${at}.folder は true を指定するか省略してください`);
    }
    if (folder && check) {
      errors.push(`${at} に folder と check は同時に指定できません`);
    } else if (folder && runner && !problemFiles(runner, id, folder)) {
      errors.push(`${at}.folder はこの ID または runner では使えません`);
    }
    if (!isProblemId(id)) {
      errors.push(`${at}.id は英小文字・数字・ハイフンで書いてください (例 "q01-add-tax")`);
    } else if (seen.has(id)) {
      errors.push(`${at}.id が重複しています: ${id}`);
    } else {
      seen.add(id);
    }
    if (title.length === 0) {
      errors.push(`${at}.title は空でない文字列で書いてください`);
    }
    const after = typeof item.after === "string" ? item.after.trim() : "";
    if (item.after !== undefined && !after) {
      errors.push(`${at}.after は空でないトピック ID で書いてください`);
    }
    if (isProblemId(id) && title.length > 0 && !problems.some((problem) => problem.id === id)) {
      problems.push({
        id,
        title,
        ...(folder ? { folder } : {}),
        ...(check ? { check } : {}),
        ...(statement !== undefined ? { statement } : {}),
        ...(figures ? { figures } : {}),
        ...(after ? { after } : {}),
        ...(style ? { style } : {}),
      });
    }
  }
  if (problems.some((problem) => problem.after) && problems.some((problem) => !problem.after)) {
    errors.push("problems の after は全問に書くか、すべて省いてください");
  }
  if (errors.length > 0) return { errors };
  return { problems, errors };
}

// 正規表現なのでコメント中の import も拾うことがある。依存が不明なら API は引き継がない。
const COMMENT = String.raw`/\*[^*]*\*+(?:[^/*][^*]*\*+)*/|//[^\r\n]*(?:\r\n?|\n|$)`;
const TRIVIA = String.raw`(?:\s|(?:${COMMENT}))*`;
const FROM_CLAUSE = String.raw`(?:(?:${COMMENT})|/(?![/*])|[^/'";\x60()])*?\bfrom${TRIVIA}`;
const STATIC_IMPORT = new RegExp(
  String.raw`\b(?:import\b${TRIVIA}|(?:import|export)\b${FROM_CLAUSE})(["'])(\.{1,2}/[^"'\r\n]+)\1`,
  "g",
);
const DYNAMIC_CALL = new RegExp(String.raw`\b(?:import|require)\b${TRIVIA}\(${TRIVIA}`, "g");
const DYNAMIC_LITERAL = String.raw`"(?:\\[\s\S]|[^"\\\r\n])*"|'(?:\\[\s\S]|[^'\\\r\n])*'|\x60(?:\\[\s\S]|[^\x60\\])*\x60`;

export function readRelativeImports(code: string): {
  specifiers: string[];
  unresolvedDynamicImport: boolean;
} {
  const matches = Array.from(code.matchAll(STATIC_IMPORT), (match) => ({
    index: match.index,
    specifier: match[2] ?? "",
  }));
  const firstLiteral = new RegExp(DYNAMIC_LITERAL, "y");
  const argumentEnd = new RegExp(`${TRIVIA}(?=[,)])`, "y");
  let unresolvedDynamicImport = false;
  for (const call of code.matchAll(DYNAMIC_CALL)) {
    firstLiteral.lastIndex = call.index + call[0].length;
    const literal = firstLiteral.exec(code)?.[0];
    if (!literal || (literal[0] === "\x60" && literal.includes("${"))) {
      unresolvedDynamicImport = true;
      continue;
    }
    const specifier = literal.slice(1, -1);
    if (/^\.{1,2}\//.test(specifier)) matches.push({ index: call.index, specifier });
    argumentEnd.lastIndex = firstLiteral.lastIndex;
    if (literal.includes("\\") || !argumentEnd.test(code)) unresolvedDynamicImport = true;
  }
  matches.sort((a, b) => a.index - b.index);
  return { specifiers: matches.map(({ specifier }) => specifier), unresolvedDynamicImport };
}

export function relativeImportSpecifiers(code: string): string[] {
  return readRelativeImports(code).specifiers;
}

/** 拡張・教材・API で同じ順序で候補を試し、課題フォルダーの外には出ない。 */
export function resolveRelativeImport(
  from: string,
  specifier: string,
  files: ReadonlySet<string>,
  javascript = false,
): string | undefined {
  const parts = from.split("/").slice(0, -1);
  for (const segment of specifier.split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") {
      if (!parts.length) return undefined;
      parts.pop();
    } else parts.push(segment);
  }
  const path = parts.join("/");
  return [
    path,
    ...(javascript ? [`${path}.js`] : []),
    `${path}.ts`,
    `${path}.tsx`,
    path.replace(/\.js$/, ".ts"),
    ...(javascript ? [`${path}/index.js`] : []),
    `${path}/index.ts`,
    `${path}/index.tsx`,
  ].find((candidate) => files.has(candidate));
}

const explanationFiles = new Set([
  "readme.md",
  "hints.md",
  "explanation.md",
  "review.md",
  ".stella/task.json",
]);

// lint・整形・型の道具を入れ替えても、提出済みの問題を引き継げるようにする。
const fingerprintTooling = {
  files: new Set([
    "package-lock.json",
    "eslint.config.js",
    "eslint.config.mjs",
    "eslint.config.cjs",
    ".oxlintrc.json",
    ".prettierignore",
  ]),
  filePrefix: ".prettierrc",
  packages: new Set([
    "eslint",
    "@eslint/js",
    "typescript-eslint",
    "globals",
    "prettier",
    "typescript",
    "oxlint",
    "oxlint-tsgolint",
    "bun",
  ]),
  scripts: new Set(["lint", "format", "typecheck"]),
};

type ProblemHashDefinition = Pick<TaskManifest, "runner" | "problems" | "checks">;

export const PROBLEM_HASH_VERSION = 3;

/** 保存する問題の指紋。古い形式は配布一式から計算し直す。 */
export function encodeProblemHashes(hashes: Record<string, string>): string {
  return JSON.stringify({ version: PROBLEM_HASH_VERSION, hashes });
}

function packageFingerprint(encoded: string): string {
  try {
    const bytes = Uint8Array.from(atob(encoded), (ch) => ch.charCodeAt(0));
    const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: false });
    const manifest: unknown = JSON.parse(decoder.decode(bytes));
    if (!isObject(manifest)) return encoded;
    for (const field of ["dependencies", "devDependencies", "scripts"]) {
      const entries = manifest[field];
      if (!isObject(entries)) continue;
      const ignored =
        field === "scripts" ? fingerprintTooling.scripts : fingerprintTooling.packages;
      for (const key of Object.keys(entries)) {
        if (ignored.has(key)) delete entries[key];
      }
      // 道具だけの欄は、欄そのものが無い場合とそろえる。
      if (Object.keys(entries).length === 0) delete manifest[field];
    }
    return JSON.stringify(manifest, (_key, value: unknown) =>
      isObject(value)
        ? Object.fromEntries(
            Object.keys(value)
              .sort()
              .map((key) => [key, value[key]]),
          )
        : value,
    );
  } catch {
    return encoded;
  }
}

function starterFingerprint(encoded: string, path: string): string {
  const bytes = Uint8Array.from(atob(encoded), (ch) => ch.charCodeAt(0));
  const stripped = new TextEncoder().encode(
    withoutLineComments(new TextDecoder().decode(bytes), path),
  );
  let binary = "";
  for (const byte of stripped) binary += String.fromCharCode(byte);
  return btoa(binary);
}

/** 配布時の base64 を使い、実行に関わるファイルをパス順に並べて版をまたいで比べる。 */
export async function problemFingerprints(
  definition: ProblemHashDefinition,
  files: Readonly<Record<string, string>>,
): Promise<Record<string, string>> {
  if (!definition.problems?.length) return {};
  const distributedPaths = new Set(Object.keys(files));
  // 問題文から参照した説明用の図だけを除く。tests や教材で使う一般の PNG は判定に残す。
  const figures = new Set(
    definition.problems.flatMap(
      (problem) => problem.figures?.map(({ sha256 }) => problemFigurePath(sha256)) ?? [],
    ),
  );
  const problems = definition.problems.map(({ id, title, folder, check, statement, style }) => {
    const checkPath = problemCheckPath({ id, check });
    if (checkPath) return { id, title, check, statement, sources: [], paths: [checkPath] };
    const paths = problemFiles(definition.runner, id, folder);
    if (!paths) throw new Error(`問題のファイル名が不正です: ${id}`);
    const sources = folder
      ? [...distributedPaths].filter((path) => isProblemSource(paths, path)).sort()
      : [paths.source];
    return { id, title, folder, statement, style, sources, paths: [...sources, paths.test] };
  });
  const ownerByPath = new Map(
    problems.flatMap(({ id, paths }) => paths.map((path) => [path, id] as const)),
  );
  const javascript = problemFileExtensions(definition.runner)?.[0] === "js";
  const sharedFiles = Object.keys(files)
    .sort()
    .flatMap((path) => {
      const lowerPath = path.toLowerCase();
      const name = lowerPath.slice(lowerPath.lastIndexOf("/") + 1);
      if (
        ownerByPath.has(path) ||
        figures.has(path) ||
        explanationFiles.has(lowerPath) ||
        fingerprintTooling.files.has(name) ||
        name.startsWith(fingerprintTooling.filePrefix)
      )
        return [];
      return [[path, name === "package.json" ? packageFingerprint(files[path]) : files[path]]];
    });
  const encoder = new TextEncoder();
  // 版 3 の既存の指紋と一致するよう、予約されていた環境情報の位置を保つ。
  const sharedHash = await sha256Hex(
    encoder.encode(
      JSON.stringify([
        definition.runner,
        definition.checks.lint,
        definition.checks.format,
        [null, null, null],
        sharedFiles,
      ]),
    ),
  );
  const ownHashes = new Map(
    await Promise.all(
      problems.map(async ({ id, title, folder, check, statement, sources, paths }) => {
        const problem = paths.map((path, index) => {
          if (!Object.hasOwn(files, path))
            throw new Error(`問題の配布ファイルがありません: ${path}`);
          const normalizeStarter =
            index < sources.length && (!folder || /\.(?:tsx?|jsx?|[cm]js|html)$/.test(path));
          return [path, normalizeStarter ? starterFingerprint(files[path], path) : files[path]];
        });
        const hash = await sha256Hex(
          encoder.encode(
            JSON.stringify([
              sharedHash,
              title,
              problem,
              ...(folder ? ["folder"] : []),
              ...(check ? ["check"] : []),
              ...(statement === undefined ? [] : [{ statement }]),
            ]),
          ),
        );
        return [id, hash] as const;
      }),
    ),
  );

  const decoder = new TextDecoder();
  const starterPaths = new Set(problems.flatMap(({ sources }) => sources));
  const importsByPath = new Map<string, string[]>();
  const importsOf = (path: string) => {
    const cached = importsByPath.get(path);
    if (cached) return cached;
    if (!/\.[cm]?[jt]sx?$/.test(path)) return [];
    const decoded = decoder.decode(
      Uint8Array.from(atob(files[path] ?? ""), (ch) => ch.charCodeAt(0)),
    );
    const code = starterPaths.has(path) ? withoutLineComments(decoded) : decoded;
    const paths = relativeImportSpecifiers(code).flatMap((specifier) => {
      const dependency = resolveRelativeImport(path, specifier, distributedPaths, javascript);
      return dependency ? [dependency] : [];
    });
    importsByPath.set(path, paths);
    return paths;
  };
  const problemById = new Map(problems.map((problem) => [problem.id, problem]));

  return Object.fromEntries(
    await Promise.all(
      [...ownHashes].map(async ([id, ownHash]) => {
        const paths = problemById.get(id)?.paths;
        const dependencies = new Set<string>([id]);
        const visited = new Set(paths);
        for (const path of visited) {
          for (const dependency of importsOf(path)) {
            visited.add(dependency);
            const owner = ownerByPath.get(dependency);
            if (!owner || dependencies.has(owner)) continue;
            dependencies.add(owner);
            // 依存先の雛形とテストの両方をたどる。循環は visited と dependencies で止まる。
            for (const related of problemById.get(owner)?.paths ?? []) visited.add(related);
          }
        }
        const base =
          dependencies.size === 1
            ? ownHash
            : await sha256Hex(
                encoder.encode(
                  JSON.stringify([...dependencies].sort().map((key) => [key, ownHashes.get(key)])),
                ),
              );
        const style = problemById.get(id)?.style;
        // 書き方の条件の変更は、その条件を持つ問題の指紋だけに入る。
        return [
          id,
          style === undefined
            ? base
            : await sha256Hex(encoder.encode(JSON.stringify([base, style]))),
        ];
      }),
    ),
  );
}
