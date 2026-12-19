import { parsePublicTaskBundle, type TaskBundle } from "@stella/shared/tasks/catalog";
import {
  encodeProblemHashes,
  isProblemId,
  isProblemSource,
  problemFingerprints,
  problemFiles,
  PROBLEM_HASH_VERSION,
  readProblems,
  readRelativeImports,
  resolveRelativeImport,
} from "@stella/shared/tasks/problems";
import { isRunnerId, type RunnerId } from "@stella/shared/tasks/runners";
import { and, eq, isNull, sql } from "drizzle-orm";
import type { Db } from "../db/client.js";
import { taskRevisions } from "../db/schema.js";
import { chunk } from "./enrollment-bulk.js";

type ProblemHashes = Readonly<Record<string, string>>;
interface ProblemPaths {
  files: ReadonlySet<string>;
  owners: ReadonlyMap<string, string>;
  distributedCode?: Readonly<Record<string, string>>;
  folders?: ReadonlyMap<string, { source: string; test: string; folder?: true }>;
}
interface ProblemRevision extends ProblemPaths {
  hashes: ProblemHashes;
}
export type ProblemRevisionHashes = ReadonlyMap<string, ProblemRevision | undefined>;
export type ProblemHashCache = Map<string, Map<string, ProblemRevision | undefined>>;

export interface SavedProblemResult {
  problemId: string;
  contentHash: string;
  creditHash?: string | null;
  source: "manual" | "tests";
  styleStatus?: import("@stella/shared/tasks/problems").StyleReviewStatus | null;
  path?: string | null;
  code?: string | null;
  files?: readonly { path: string; content: string }[] | null;
  /** 連携 API がコード本文を保持せずに渡す相対 import。null は依存未確定。 */
  importSpecifiers?: readonly string[] | null;
  historicalDependencies?: readonly string[] | null;
  /** 連携 API は現行版のコードを読まず、提出時に控えた依存だけを使う。 */
  currentDependencies?: readonly string[] | null;
}

function problemPaths(
  files: Iterable<string>,
  problemIds: Iterable<string>,
  runner: RunnerId,
  folderIds: ReadonlySet<string> = new Set(),
): ProblemPaths {
  const fileSet = new Set(files);
  const owners = new Map<string, string>();
  const folders = new Map<string, NonNullable<ReturnType<typeof problemFiles>>>();
  for (const id of problemIds) {
    const paths = problemFiles(runner, id, folderIds.has(id) ? true : undefined);
    if (!paths) continue;
    if (paths.folder) {
      folders.set(id, paths);
      for (const file of fileSet) if (isProblemSource(paths, file)) owners.set(file, id);
    } else owners.set(paths.source, id);
    owners.set(paths.test, id);
  }
  return { files: fileSet, owners, folders };
}

/** 相対 import が解決できない場合は、依存なしの空配列と区別する。 */
function directProblemDependencies(
  path: string,
  specifiers: readonly string[],
  revision: ProblemPaths,
  comparisons: readonly ProblemPaths[] = [],
): string[] | null {
  if (!revision.files.has(path) || comparisons.some((other) => !other.files.has(path))) return null;
  const javascript = path.endsWith(".js");
  const dependencies = new Set<string>();
  const visited = new Set([path]);
  const pending = [{ path, specifiers }];
  for (const entry of pending) {
    for (const specifier of entry.specifiers) {
      const resolved = resolveRelativeImport(entry.path, specifier, revision.files, javascript);
      if (
        !resolved ||
        comparisons.some(
          (other) =>
            resolveRelativeImport(entry.path, specifier, other.files, javascript) !== resolved ||
            other.owners.get(resolved) !== revision.owners.get(resolved),
        )
      )
        return null;
      const owner = revision.owners.get(resolved);
      if (owner) {
        if (owner !== revision.owners.get(path)) dependencies.add(owner);
        continue;
      }
      if (visited.has(resolved) || !isDistributedScript(resolved)) continue;
      visited.add(resolved);
      const encoded = revision.distributedCode?.[resolved];
      if (encoded === undefined) return null;
      try {
        const text = new TextDecoder().decode(
          Uint8Array.from(atob(encoded), (ch) => ch.charCodeAt(0)),
        );
        const imports = readRelativeImports(text);
        if (imports.unresolvedDynamicImport) return null;
        pending.push({ path: resolved, specifiers: imports.specifiers });
      } catch {
        return null;
      }
    }
  }
  return [...dependencies].sort();
}

function isDistributedScript(path: string) {
  return /\.[cm]?[jt]sx?$/.test(path);
}

export function submittedProblemImportSpecifiers(path: string, code: string): string[] | null {
  if (!/\.[jt]s$/.test(path)) return [];
  const imports = readRelativeImports(code);
  return imports.unresolvedDynamicImport ? null : imports.specifiers;
}

export function submittedProblemDependencies(bundle: TaskBundle, path: string, code: string) {
  const specifiers = submittedProblemImportSpecifiers(path, code);
  if (specifiers === null) return null;
  return directProblemDependencies(path, specifiers, {
    ...problemPaths(
      Object.keys(bundle.files),
      (bundle.manifest.problems ?? []).map((problem) => problem.id),
      bundle.manifest.runner,
      new Set(bundle.manifest.problems?.filter(({ folder }) => folder).map(({ id }) => id)),
    ),
    distributedCode: bundle.files,
  });
}

function folderDependencies(
  id: string,
  files: NonNullable<SavedProblemResult["files"]>,
  revision: ProblemPaths,
  comparisons: readonly ProblemPaths[] = [],
): string[] | null {
  const paths = revision.folders?.get(id);
  if (!paths || comparisons.some((other) => !other.folders?.has(id))) return null;
  const withSubmittedFiles = (original: ProblemPaths): ProblemPaths => ({
    ...original,
    files: new Set([
      ...[...original.files].filter((file) => !isProblemSource(paths, file)),
      ...files.map(({ path }) => path),
    ]),
    owners: new Map([...original.owners, ...files.map(({ path }) => [path, id] as const)]),
  });
  const current = withSubmittedFiles(revision);
  const previous = comparisons.map(withSubmittedFiles);
  const dependencies = new Set<string>();
  for (const { path, content } of [
    ...files,
    { path: paths.test, content: revision.distributedCode?.[paths.test] ?? "" },
  ]) {
    if (!isDistributedScript(path)) continue;
    const text = new TextDecoder().decode(Uint8Array.from(atob(content), (ch) => ch.charCodeAt(0)));
    const imports = readRelativeImports(text);
    if (imports.unresolvedDynamicImport) return null;
    const direct = directProblemDependencies(path, imports.specifiers, current, previous);
    if (direct === null) return null;
    for (const dependency of direct) dependencies.add(dependency);
  }
  return [...dependencies].sort();
}

export function submittedFolderDependencies(
  bundle: TaskBundle,
  id: string,
  files: NonNullable<SavedProblemResult["files"]>,
) {
  const problems = bundle.manifest.problems ?? [];
  return folderDependencies(id, files, {
    ...problemPaths(
      Object.keys(bundle.files),
      problems.map(({ id }) => id),
      bundle.manifest.runner,
      new Set(problems.filter(({ folder }) => folder).map(({ id }) => id)),
    ),
    distributedCode: bundle.files,
  });
}

export function readProblemDependencies(raw: string | null): string[] | null {
  if (raw === null) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((id) => typeof id === "string" && isProblemId(id)))
      return parsed;
  } catch {
    // 古い出来事と同様、保存済みのコードで照合できる場合だけ使う。
  }
  return null;
}

export function readFolderFiles(raw: string | null): SavedProblemResult["files"] {
  if (raw === null) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      Array.isArray(parsed) &&
      parsed.every(
        (file) => file && typeof file.path === "string" && typeof file.content === "string",
      )
    )
      return parsed;
  } catch {
    // 壊れた記録は依存を確定できない。
  }
  return null;
}

function sameProblemHash(id: string, current?: ProblemRevision, previous?: ProblemRevision) {
  const hash = current?.hashes[id];
  return typeof hash === "string" && hash === previous?.hashes[id];
}

/** 照合は提出元の版から見た依存関係にも適用する。依存先自体が現行版で提出されていても同じ。 */
export function countableProblemResults<T extends SavedProblemResult>(
  rows: readonly T[],
  currentHash: string,
  taskPassed: boolean,
  revisions?: ProblemRevisionHashes,
  onCodeNeeded?: (row: T) => void,
): T[] {
  const passed = rows.filter(
    ({ styleStatus }) => styleStatus !== "pending" && styleStatus !== "fix",
  );
  if (taskPassed) return passed;
  const current = revisions?.get(currentHash);
  const byId = new Map<string, T>();
  const imports = new Map<SavedProblemResult, readonly string[] | null>();
  for (const row of passed) if (!byId.has(row.problemId)) byId.set(row.problemId, row);

  return passed.filter((row) => {
    if (row.contentHash === currentHash) return true;
    // 教材改訂のときに限り、移行先の問題を合格済みとする。以後は同じ問題の間だけ有効。
    if (row.creditHash) {
      return (
        row.creditHash === currentHash ||
        sameProblemHash(row.problemId, current, revisions?.get(row.creditHash))
      );
    }
    const original = revisions?.get(row.contentHash);
    if (!sameProblemHash(row.problemId, current, original)) return false;
    if (row.source === "manual") return true;
    if (!current || !original) return false;
    const pending = [row];
    const visited = new Set([row.problemId]);
    for (const result of pending) {
      if (result.source === "manual") return false;
      const submittedRevision = revisions?.get(result.contentHash);
      if (!submittedRevision) return false;
      let dependencies =
        result.historicalDependencies ??
        (result.contentHash === currentHash ? result.currentDependencies : null);
      if (dependencies == null && submittedRevision.folders?.has(result.problemId)) {
        if (!result.files) {
          if (result.files === undefined) onCodeNeeded?.(result);
          return false;
        }
        dependencies = folderDependencies(result.problemId, result.files, current, [
          original,
          submittedRevision,
        ]);
        if (dependencies === null) return false;
      }
      if (dependencies == null) {
        if (result.path == null) return false;
        let specifiers = result.importSpecifiers;
        if (specifiers === undefined) {
          specifiers = imports.get(result);
          if (specifiers === undefined) {
            if (result.code == null) {
              if (result.code === undefined) onCodeNeeded?.(result);
              return false;
            }
            specifiers = submittedProblemImportSpecifiers(result.path, result.code);
            imports.set(result, specifiers);
          }
        }
        if (specifiers === null) return false;
        dependencies = directProblemDependencies(result.path, specifiers, current, [
          original,
          submittedRevision,
        ]);
        if (dependencies === null) return false;
      }
      for (const dependency of dependencies) {
        const submitted = byId.get(dependency);
        if (
          !submitted ||
          !sameProblemHash(dependency, current, original) ||
          !sameProblemHash(dependency, current, submittedRevision) ||
          !sameProblemHash(
            dependency,
            current,
            revisions?.get(submitted.creditHash ?? submitted.contentHash),
          )
        )
          return false;
        // 改訂前に書いたコードの import は、移行先で新たに書いた解答の依存先ではない。
        // 上で移行先の指紋を照合したので、過去のコードはたどらない。
        if (submitted.creditHash || visited.has(dependency)) continue;
        visited.add(dependency);
        pending.push(submitted);
      }
    }
    return true;
  });
}

interface RevisionScope {
  taskId: string;
  currentHash: string;
  rows: readonly { contentHash: string; creditHash?: string | null }[];
  taskPassed?: boolean;
}

// 版 2 の API は版 3 の指紋を使わず、配布一式から版 2 の指紋を求める。
// 道具の差で指紋が一致しない間は、前の版の提出を数えない (安全側)。
export function parseHashes(raw: string): ProblemHashes | undefined {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return;
    const record = parsed as { version?: unknown; hashes?: unknown };
    if (
      record.version !== PROBLEM_HASH_VERSION ||
      !record.hashes ||
      typeof record.hashes !== "object" ||
      Array.isArray(record.hashes)
    )
      return;
    const entries = Object.entries(record.hashes);
    if (entries.every(([, value]) => typeof value === "string" && /^[a-f0-9]{64}$/.test(value)))
      return Object.fromEntries(entries);
  } catch {
    // 壊れた指紋では前の版を数えない。
  }
}

async function computeRevisionHashes(row: {
  task_id: string;
  content_hash: string;
  definition: string | null;
  bundle: string | null;
}) {
  if (!row.definition || !row.bundle) return;
  try {
    const bundle = parsePublicTaskBundle(JSON.parse(row.bundle));
    if (bundle.contentHash !== row.content_hash || bundle.manifest.id !== row.task_id) return;
    const definition = JSON.parse(row.definition);
    if (definition.runner !== bundle.manifest.runner) return;
    const { problems } = readProblems(definition.problems, bundle.manifest.runner);
    if (!problems) return;
    for (const value of Object.values(bundle.files)) atob(value);
    return await problemFingerprints({ ...bundle.manifest, problems }, bundle.files);
  } catch {
    // 版が読めない場合は提出を引き継がない。seed の再実行で復旧できるよう null のままにする。
  }
}

/** 必要な課題と版だけをまとめて読み、現行の指紋を使えない版の配布一式だけを取得する。 */
export async function loadProblemRevisionHashes(
  db: Db,
  scopes: Iterable<RevisionScope>,
  cache: ProblemHashCache = new Map(),
) {
  const requested = new Map<string, Set<string>>();
  for (const { taskId, currentHash, rows, taskPassed } of scopes) {
    if (taskPassed) continue;
    for (const { contentHash, creditHash } of rows) {
      if (contentHash === currentHash || creditHash === currentHash) continue;
      const hashes = requested.get(taskId) ?? new Set([currentHash]);
      hashes.add(currentHash);
      hashes.add(creditHash ?? contentHash);
      requested.set(taskId, hashes);
    }
  }
  const keys = [...requested].flatMap(([id, hashes]) =>
    [...hashes].filter((hash) => !cache.get(id)?.has(hash)).map((hash) => [id, hash]),
  );
  if (!keys.length) return cache;
  const revisions = await db.all<{
    task_id: string;
    content_hash: string;
    problem_hashes: string | null;
    definition: string | null;
    bundle: string | null;
    runner: unknown;
    folder_ids: string;
    paths: string;
    scripts: string;
  }>(sql`
    with asked as (
      select json_extract(k.value, '$[0]') task_id, json_extract(k.value, '$[1]') content_hash
      from json_each(${JSON.stringify(keys)}) k
    ),
    rev as (
      select r.task_id, r.content_hash, r.problem_hashes, r.definition, r.bundle,
        case when json_valid(r.problem_hashes)
          and json_extract(r.problem_hashes, '$.version') = ${PROBLEM_HASH_VERSION}
          and json_type(r.problem_hashes, '$.hashes') = 'object'
          and not exists (
            select 1 from json_each(r.problem_hashes, '$.hashes') h
            where h.type <> 'text' or length(h.value) <> 64 or h.value glob '*[^0-9a-f]*'
          )
          then 1 else 0 end usable
      from asked a
      join task_revisions r on r.task_id = a.task_id and r.content_hash = a.content_hash
    )
    select task_id, content_hash, problem_hashes,
      case when usable then null else definition end definition,
      case when usable then null else bundle end bundle,
      coalesce(
        json_extract(case when json_valid(bundle) then bundle end, '$.manifest.runner'),
        json_extract(case when json_valid(definition) then definition end, '$.runner')
      ) runner,
      (select json_group_array(json_extract(p.value, '$.id'))
       from json_each(case when json_valid(bundle) then bundle end, '$.manifest.problems') p
       where json_extract(p.value, '$.folder') = 1) folder_ids,
      (select json_group_array(f.key)
       from json_each(case when json_valid(bundle) then bundle end, '$.files') f) paths,
      (select json_group_object(f.key, f.value)
       from json_each(case when json_valid(bundle) then bundle end, '$.files') f
       where f.key glob '*.[jt]s' or f.key glob '*.[jt]sx'
          or f.key glob '*.[cm][jt]s' or f.key glob '*.[cm][jt]sx') scripts
    from rev
  `);
  for (const [taskId, contentHash] of keys) {
    const byHash = cache.get(taskId) ?? new Map();
    byHash.set(contentHash, undefined);
    cache.set(taskId, byHash);
  }
  const writes = [];
  for (const row of revisions) {
    // 版 3 の指紋だけを持つ古い記録も、従来の TypeScript のパスで照合する。
    const runner = row.runner ?? "ts-test";
    if (!isRunnerId(runner)) continue;
    const parsed = row.problem_hashes === null ? undefined : parseHashes(row.problem_hashes);
    const hashes = parsed ?? (await computeRevisionHashes(row));
    if (!hashes) continue;
    cache.get(row.task_id)?.set(row.content_hash, {
      hashes,
      distributedCode: JSON.parse(row.scripts) as Record<string, string>,
      ...problemPaths(
        JSON.parse(row.paths) as string[],
        Object.keys(hashes),
        runner,
        new Set(JSON.parse(row.folder_ids) as string[]),
      ),
    });
    if (!parsed) {
      const stored = row.problem_hashes;
      writes.push(
        db
          .update(taskRevisions)
          .set({ problemHashes: encodeProblemHashes(hashes) })
          .where(
            and(
              eq(taskRevisions.taskId, row.task_id),
              eq(taskRevisions.contentHash, row.content_hash),
              stored === null
                ? isNull(taskRevisions.problemHashes)
                : eq(taskRevisions.problemHashes, stored),
            ),
          ),
      );
    }
  }
  for (const [first, ...rest] of chunk(writes, 100)) {
    if (first) await db.batch([first, ...rest]);
  }
  return cache;
}

/** 1 課題への操作でも、照合に要る版はまとめて読む。 */
export async function loadTaskProblemHashes(db: Db, scope: RevisionScope) {
  return (await loadProblemRevisionHashes(db, [scope])).get(scope.taskId);
}
