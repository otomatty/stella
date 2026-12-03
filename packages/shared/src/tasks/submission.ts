import picomatch from "picomatch";
import type { TaskBundle } from "./catalog.js";
import { type CiRunCheck, parseCiRunClaim } from "./ci-run.js";
import { normalizeForHash, sha256Hex } from "./hash.js";
import { isSafeRelativePattern } from "./manifest.js";
import {
  problemCheckPath,
  isProblemId,
  isProblemSource,
  type ProblemPaths,
  problemFiles,
} from "./problems.js";
import {
  canSubmit,
  decideOutcome,
  isLintableFile,
  type HashedFile,
  type RunResult,
} from "./run-result.js";
import { RUNNERS } from "./runners.js";

export const SUBMISSION_LIMITS = {
  files: 50,
  fileBytes: 1024 * 1024,
  totalBytes: 5 * 1024 * 1024,
  metadataBytes: 1024 * 1024,
};
/** 問題つきの課題の、1 問のソースの上限。超えたら照合の理由にする。 */
const PROBLEM_FILE_BYTES = 64 * 1024;
export const PROBLEM_FOLDER_LIMITS = {
  files: 50,
  fileBytes: PROBLEM_FILE_BYTES,
  totalBytes: 256 * 1024,
};
export interface DebuggingRecord {
  reproduction: string;
  expected: string;
  cause: string;
  fix: string;
  regression: string;
}
export interface TaskSubmissionInput {
  taskId: string;
  contentHash: string;
  mode: "submit" | "consult";
  problemId: string;
  files: { path: string; content: string }[];
  localResult: RunResult;
  protected: HashedFile[];
  explanation: string;
}
export interface MachineCheck {
  matched: boolean;
  reasons: string[];
  /**
   * CI と公開 (`ci-deploy`) の課題で、API が GitHub の公開 API で実行を確かめた結果 (07 §5.5)。
   * `matched` はファイル・ハッシュ・手元の結果の照合だけを表し、CI の結果はここで別に持つ
   * (人に回す理由とキューを分けるため)。ほかの runner では省略。
   */
  ci?: CiRunCheck;
}
export const HASH_RE = /^[a-f0-9]{64}$/;
const object = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
export function isSubmissionPath(v: unknown): v is string {
  return (
    typeof v === "string" &&
    isSafeRelativePattern(v) &&
    !/[*?{}[\]]/.test(v) &&
    !v.split("/").some((s) => [".", ".stella", ".git", "node_modules", "private"].includes(s))
  );
}
function hashedFiles(v: unknown): v is HashedFile[] {
  return (
    Array.isArray(v) &&
    v.length <= 5000 &&
    new Set(v.map((f) => (object(f) ? f.path : null))).size === v.length &&
    v.every(
      (f) =>
        object(f) &&
        isSubmissionPath(f.path) &&
        typeof f.sha256 === "string" &&
        HASH_RE.test(f.sha256) &&
        Number.isSafeInteger(f.bytes) &&
        Number(f.bytes) >= 0,
    )
  );
}
function styleFindings(value: unknown): boolean {
  return (
    Array.isArray(value) &&
    value.length <= 20 &&
    value.every(
      (row, index) =>
        object(row) &&
        row.condition === index &&
        typeof row.matched === "boolean" &&
        Array.isArray(row.locations) &&
        row.locations.length <= 20 &&
        row.locations.every(
          (location) =>
            object(location) &&
            typeof location.file === "string" &&
            isSafeRelativePattern(location.file) &&
            typeof location.line === "number" &&
            Number.isSafeInteger(location.line) &&
            location.line >= 0 &&
            typeof location.column === "number" &&
            Number.isSafeInteger(location.column) &&
            location.column >= 0,
        ),
    )
  );
}

export function isRunResult(v: unknown): v is RunResult {
  return (
    object(v) &&
    v.schemaVersion === 1 &&
    typeof v.taskId === "string" &&
    typeof v.runner === "string" &&
    ["passed", "failed", "error", "cancelled"].includes(String(v.outcome)) &&
    typeof v.startedAt === "string" &&
    Number.isFinite(Date.parse(v.startedAt)) &&
    typeof v.durationMs === "number" &&
    Number.isFinite(v.durationMs) &&
    v.durationMs >= 0 &&
    typeof v.platform === "string" &&
    object(v.toolVersions) &&
    typeof v.manifestSha256 === "string" &&
    HASH_RE.test(v.manifestSha256) &&
    (v.taskContentHash === undefined ||
      (typeof v.taskContentHash === "string" && HASH_RE.test(v.taskContentHash))) &&
    (v.ci === undefined || parseCiRunClaim(v.ci) !== null) &&
    (v.problemId === undefined || typeof v.problemId === "string") &&
    (v.style === undefined || styleFindings(v.style)) &&
    (v.importedFiles === undefined || hashedFiles(v.importedFiles)) &&
    hashedFiles(v.files) &&
    hashedFiles(v.protected) &&
    Array.isArray(v.steps) &&
    v.steps.length <= 20 &&
    v.steps.every(
      (s) =>
        object(s) &&
        typeof s.id === "string" &&
        typeof s.label === "string" &&
        typeof s.summary === "string" &&
        ["passed", "failed", "error", "skipped"].includes(String(s.status)) &&
        typeof s.durationMs === "number" &&
        Number.isFinite(s.durationMs) &&
        s.durationMs >= 0 &&
        (s.tests === undefined ||
          (Array.isArray(s.tests) &&
            s.tests.every(
              (t) =>
                object(t) &&
                typeof t.name === "string" &&
                ["passed", "failed", "skipped"].includes(String(t.status)),
            ))),
    )
  );
}
export function parseTaskSubmission(v: unknown): TaskSubmissionInput {
  if (
    !object(v) ||
    typeof v.taskId !== "string" ||
    v.taskId.length > 300 ||
    typeof v.contentHash !== "string" ||
    !HASH_RE.test(v.contentHash) ||
    !["submit", "consult"].includes(String(v.mode)) ||
    typeof v.problemId !== "string" ||
    !isProblemId(v.problemId) ||
    !isRunResult(v.localResult) ||
    !hashedFiles(v.protected) ||
    (v.explanation !== undefined &&
      (typeof v.explanation !== "string" || v.explanation.length > 20_000)) ||
    !Array.isArray(v.files) ||
    v.files.length > SUBMISSION_LIMITS.files ||
    v.files.some((f) => !object(f) || !isSubmissionPath(f.path) || typeof f.content !== "string") ||
    new Set(v.files.map((f) => f.path)).size !== v.files.length
  )
    throw new Error("提出データの形式が不正です");
  const input: TaskSubmissionInput = {
    taskId: v.taskId,
    contentHash: v.contentHash,
    mode: v.mode === "consult" ? "consult" : "submit",
    problemId: v.problemId,
    files: v.files,
    localResult: v.localResult,
    protected: v.protected,
    explanation: v.mode === "consult" && typeof v.explanation === "string" ? v.explanation : "",
  };
  if (JSON.stringify({ ...input, files: [] }).length > SUBMISSION_LIMITS.metadataBytes)
    throw new Error("提出の記録が大きすぎます");
  // CI の申告は知っている項目だけで組み直して残す (受講者の入力の余分な項目を保存しない)。
  const ci = parseCiRunClaim(input.localResult.ci);
  if (ci) input.localResult = { ...input.localResult, ci };
  return input;
}
export function decodeFile(content: string): Uint8Array {
  if (
    content.length > Math.ceil(SUBMISSION_LIMITS.fileBytes / 3) * 4 ||
    !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(content)
  )
    throw new Error("提出ファイルの内容が不正か、1MB を超えています");
  return Uint8Array.from(atob(content), (c) => c.charCodeAt(0));
}
export async function contentHash(bytes: Uint8Array): Promise<string> {
  const normalized = normalizeForHash(bytes);
  return sha256Hex(normalized);
}
export function matchesPattern(file: string, patterns: string[]): boolean {
  return patterns.some((p) => picomatch(p, { dot: true })(file));
}
function sameHashes(a: HashedFile[], b: HashedFile[]): boolean {
  return (
    a.length === b.length &&
    a.every((f) => b.some((g) => g.path === f.path && g.sha256 === f.sha256))
  );
}

export function problemFolderSubmissionIssue(
  paths: ProblemPaths,
  manifest: TaskBundle["manifest"],
  files: ReadonlyArray<{ path: string; bytes: number }>,
): string | undefined {
  if (
    files.some(
      ({ path }) =>
        !isSubmissionPath(path) ||
        !isProblemSource(paths, path) ||
        !matchesPattern(path, manifest.submit.files) ||
        matchesPattern(path, manifest.protected),
    )
  )
    return "問題のフォルダー内の提出対象ファイルだけを送ってください";
  const names = files.map(({ path }) => path.toLowerCase()).sort();
  const unique = new Set(names);
  if (
    unique.size !== names.length ||
    names.some((path) => {
      const segments = path.split("/");
      return segments.some(
        (_, index) => index > 0 && unique.has(segments.slice(0, index).join("/")),
      );
    })
  )
    return "提出ファイルのパスが衝突しています";
  if (files.length > PROBLEM_FOLDER_LIMITS.files)
    return `1 問の提出ファイルは ${PROBLEM_FOLDER_LIMITS.files} 件までです`;
  if (files.some(({ bytes }) => bytes > PROBLEM_FOLDER_LIMITS.fileBytes))
    return "1 ファイルは 64KiB までです";
  if (files.reduce((total, { bytes }) => total + bytes, 0) > PROBLEM_FOLDER_LIMITS.totalBytes)
    return "1 問の提出ファイルの合計は 256KiB までです";
}

function problemFileReasons(
  input: TaskSubmissionInput,
  manifest: TaskBundle["manifest"],
  files: { path: string; bytes: number }[],
): string[] {
  const problemId = input.problemId;
  if (!problemId) return [];
  const listed = manifest.problems?.find((problem) => problem.id === problemId);
  const paths = listed && problemFiles(manifest.runner, problemId, listed.folder);
  if (!paths && !listed?.check) return ["問題の ID が一覧にありません"];
  const reasons: string[] = [];
  if (input.localResult.problemId !== problemId)
    reasons.push("実行結果の問題と提出の問題が一致しません");
  if (listed?.check) {
    if (files.length) reasons.push("確認だけの問題はファイルを提出しません");
    return reasons;
  }
  if (!paths || paths.folder) return reasons;
  if (!files.some((file) => file.path === paths.source))
    reasons.push("提出するファイルが不足しています");
  if (files.length !== 1 || files.some((file) => file.path !== paths.source))
    reasons.push("提出するのはその問題のファイル 1 つだけです");
  const source = files.find((file) => file.path === paths.source);
  if (source && source.bytes > PROBLEM_FILE_BYTES) reasons.push("1 問のファイルは 64KiB までです");
  return reasons;
}
export async function verifyTaskSubmission(
  input: TaskSubmissionInput,
  bundle: TaskBundle,
): Promise<{ check: MachineCheck; files: (HashedFile & { data: Uint8Array })[] }> {
  const manifest = bundle.manifest;
  const problem = manifest.problems?.find(({ id }) => id === input.problemId);
  const folder = problem?.folder ? problem : undefined;
  const folderPaths = folder && problemFiles(manifest.runner, folder.id, folder.folder);
  if (input.mode === "consult" && !problem) throw new Error("相談する問題を指定してください");
  const files: (HashedFile & { data: Uint8Array })[] = [];
  let total = 0;
  for (const f of input.files) {
    if (!matchesPattern(f.path, manifest.submit.files))
      throw new Error(`提出対象ではないファイルです: ${f.path}`);
    const data = decodeFile(f.content);
    total += data.length;
    if (data.length > SUBMISSION_LIMITS.fileBytes || total > SUBMISSION_LIMITS.totalBytes)
      throw new Error("提出ファイルが容量の上限を超えています");
    files.push({ path: f.path, bytes: data.length, sha256: await contentHash(data), data });
  }
  if (folderPaths) {
    const issue = problemFolderSubmissionIssue(folderPaths, manifest, files);
    if (issue) throw new Error(issue);
    if (input.localResult.problemId !== input.problemId)
      throw new Error("実行結果の問題と提出の問題が一致しません");
  }
  const reasons: string[] = [];
  if (input.mode === "consult") reasons.push("受講者が管理者への相談を求めています");
  if (
    manifest.id !== input.taskId ||
    input.contentHash !== bundle.contentHash ||
    input.localResult.taskId !== input.taskId ||
    input.localResult.runner !== manifest.runner ||
    (input.localResult.taskContentHash !== undefined &&
      input.localResult.taskContentHash !== input.contentHash)
  )
    reasons.push("課題と実行結果が一致しません");
  if (
    !canSubmit(input.localResult, Boolean(folderPaths || problem?.check)) ||
    decideOutcome(input.localResult.steps) !== "passed"
  )
    reasons.push("手元の確認がすべて通っていません");
  if (
    !sameHashes(files, input.localResult.files) ||
    files.some((f) => input.localResult.files.find((g) => g.path === f.path)?.bytes !== f.bytes)
  )
    reasons.push("実行したファイルと提出ファイルが一致しません");
  reasons.push(...problemFileReasons(input, manifest, files));
  const checkPath = problem && problemCheckPath(problem);
  if (checkPath && !Object.hasOwn(bundle.files, checkPath))
    reasons.push("配布した問題の確認の定義がありません");
  const expectedProtected: HashedFile[] = [];
  for (const [path, encoded] of Object.entries(bundle.files)) {
    if (matchesPattern(path, manifest.protected)) {
      const data = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
      expectedProtected.push({ path, sha256: await contentHash(data), bytes: data.length });
    }
  }
  if (
    !sameHashes(expectedProtected, input.protected) ||
    !sameHashes(expectedProtected, input.localResult.protected) ||
    manifest.protected.some((p) => !expectedProtected.some((f) => matchesPattern(f.path, [p])))
  )
    reasons.push("配布したテスト・設定のハッシュが一致しません");
  const manifestBytes = Uint8Array.from(atob(bundle.files[".stella/task.json"] ?? ""), (c) =>
    c.charCodeAt(0),
  );
  if (input.localResult.manifestSha256 !== (await contentHash(manifestBytes)))
    reasons.push("実行した課題設定が配布した設定と一致しません");
  const required = requiredSteps(manifest);
  if (problem?.style) {
    required.push("style");
    if (
      input.localResult.problemId !== problem.id ||
      !styleFindings(input.localResult.style) ||
      input.localResult.style?.length !== problem.style.length ||
      input.localResult.style.some(({ locations }) =>
        locations.some(({ file }) => !files.some(({ path }) => path === file)),
      )
    )
      reasons.push("書き方の照合の結果が不足しています");
  }
  const skippable = new Set(["deps", "browsers"]);
  if (!files.some((file) => isLintableFile(file.path))) skippable.add("lint");
  if (folderPaths && files.length === 0) skippable.add("format");
  if (
    required.some(
      (id) =>
        !input.localResult.steps.some(
          (s) =>
            s.id === id && (s.status === "passed" || (s.status === "skipped" && skippable.has(id))),
        ),
    ) ||
    input.localResult.steps.some((s) => s.tests?.some((t) => t.status !== "passed"))
  )
    reasons.push("必要な確認の結果が不足しています");
  // CI と公開の課題は、実行の URL と手元のコミットが無いと API が GitHub で照合できない。
  if (manifest.runner === "ci-deploy" && !input.localResult.ci?.commit)
    reasons.push("CI の実行の URL と手元のコミットの記録がありません");
  return { check: { matched: reasons.length === 0, reasons }, files };
}

/** 提出に必要な手順。deps は準備の再利用 (skipped) を、呼び出し側が今までどおり許す。 */
function requiredSteps(manifest: TaskBundle["manifest"]): string[] {
  const plan = RUNNERS[manifest.runner].plan;
  if (plan === "git") return ["git"];
  if (plan === "static") return ["static"];
  if (plan === "diagnose") return ["diagnose"];
  if (plan === "ci") return ["test"];
  if (plan === "typescript")
    return [
      "deps",
      ...(manifest.checks.lint ? ["lint"] : []),
      ...(manifest.checks.format ? ["format"] : []),
      "typecheck",
      "test",
    ];
  return [
    "deps",
    ...(manifest.checks.lint ? ["lint"] : []),
    ...(manifest.checks.format ? ["format"] : []),
    ...(plan === "vitest" ? ["test"] : ["browsers", "e2e", ...(plan === "next" ? ["build"] : [])]),
  ];
}
