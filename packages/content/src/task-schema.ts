import {
  isSafeRelativePattern,
  parseTaskManifest,
  type TaskManifest,
} from "../../shared/src/tasks/manifest.js";
import type { TaskProblem } from "../../shared/src/tasks/problems.js";
import type { EnvironmentRequirement } from "../../shared/src/tasks/environment.js";

export interface SkillRefs {
  uses: string[];
  assesses: string[];
}
export interface UnitConfig {
  plannedHours: number;
  skills: SkillRefs;
  reuses: string[];
  /**
   * ログインなしで読める単元 (Issue #41)。VS Code を入れる前に読む最初の単元 (06 の U00〜U01) に
   * 付ける。付けた単元のスライドと手順は、未ログインの Web (`/start`) と公開 API が返す。
   * 課題 (`tasks/`) を置けず、前提のない catalog のステージにだけ置ける (manifest が検査する)。
   * 書かない単元は持たない。
   */
  public?: boolean;
}
export interface TaskDefinition {
  id: string;
  title: string;
  kind: TaskManifest["kind"];
  pattern: string;
  skills: SkillRefs;
  runner: TaskManifest["runner"];
  problems: (TaskProblem & { refs?: string[] })[];
  refs?: string[];
  environment: string;
  submit: TaskManifest["submit"];
  support?: { aiChat: false };
  sources: string[];
  estimatedMinutes: number;
  protected: string[];
  toolchain?: TaskManifest["toolchain"];
  checks: TaskManifest["checks"];
}

function object(raw: unknown, at: string): Record<string, unknown> {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw))
    throw new Error(`${at}: オブジェクトが必要です`);
  return raw as Record<string, unknown>;
}
function text(raw: unknown, at: string): string {
  if (typeof raw !== "string" || !raw.trim()) throw new Error(`${at}: 空でない文字列が必要です`);
  return raw.trim();
}
export function stringList(raw: unknown, at: string): string[] {
  if (!Array.isArray(raw)) throw new Error(`${at}: 配列が必要です`);
  const values = raw.map((v) => text(v, at));
  if (new Set(values).size !== values.length) throw new Error(`${at}: 重複があります`);
  return values;
}

const TASK_REF =
  /^(?:[a-z0-9][a-z0-9-]*:)?(?:\d+-\d+-\d+|m\d+-l\d+-t\d+|problem-[a-z0-9][a-z0-9-]*)$/;

function readTaskRefs(raw: unknown, taskId: string, problem?: TaskProblem): string[] | undefined {
  if (raw === undefined) return undefined;
  const at = `${taskId}${problem ? ` の問題 ${problem.id}` : ""} の refs`;
  if (!Array.isArray(raw)) throw new Error(`${at} は配列で書いてください: ${JSON.stringify(raw)}`);
  const stageId = taskId.split("/")[0];
  const seen = new Set<string>();
  return raw.map((ref: unknown) => {
    if (typeof ref !== "string" || !TASK_REF.test(ref) || ref !== ref.trim())
      throw new Error(
        `${at}: refs には動画のトピック ID または前の問題のレッスン ID を書きます: ${JSON.stringify(ref)}`,
      );
    const key = ref.includes(":") ? ref : `${stageId}:${ref}`;
    if (seen.has(key)) throw new Error(`${at} に重複があります: ${ref}`);
    if (problem?.after && key === `${stageId}:${problem.after}`)
      throw new Error(`${at} に after と同じレッスンは書けません: ${ref}`);
    seen.add(key);
    return ref;
  });
}

function positive(raw: unknown, at: string): number {
  if (typeof raw !== "number" || !Number.isFinite(raw) || raw <= 0)
    throw new Error(`${at}: 正の数が必要です`);
  return raw;
}
function boolean(raw: unknown, at: string): boolean {
  if (typeof raw !== "boolean") throw new Error(`${at}: true / false が必要です`);
  return raw;
}
export function parseSkills(raw: unknown, at: string): SkillRefs {
  const value = object(raw, at);
  return {
    uses: stringList(value.uses, `${at}.uses`),
    assesses: stringList(value.assesses, `${at}.assesses`),
  };
}
export function parseUnitConfig(raw: unknown): UnitConfig {
  const value = object(raw, "unit.json");
  const reuses = stringList(value.reuses, "reuses");
  if (reuses.some((v) => !isSafeRelativePattern(v) || /[*?{}[\]]/.test(v)))
    throw new Error("reuses: 成果物の相対パスが必要です");
  return {
    plannedHours: positive(value.plannedHours, "plannedHours"),
    skills: parseSkills(value.skills, "skills"),
    reuses,
    ...(value.public === undefined ? {} : { public: boolean(value.public, "public") }),
  };
}

/** 実行用 manifest の検証を共有し、執筆用の情報を追加検証する。 */
export function parseTaskDefinition(
  raw: unknown,
  environment: EnvironmentRequirement,
): TaskDefinition {
  const value = object(raw, "task.json");
  const parsed = parseTaskManifest({
    ...value,
    schemaVersion: 1,
    environment,
    problemSteps: undefined,
  });
  if (!parsed.ok) throw new Error(parsed.errors.join("\n"));
  if (parsed.manifest.id.split("/").length !== 3)
    throw new Error("id: <ステージ>/<単元>/<課題> が必要です");
  const refs = readTaskRefs(value.refs, parsed.manifest.id);
  const problems = parsed.manifest.problems.map((problem, index) => {
    const authorProblem = (value.problems as Record<string, unknown>[])[index];
    const refs = readTaskRefs(authorProblem.refs, parsed.manifest.id, problem);
    return refs === undefined ? problem : { ...problem, refs };
  });
  const support = value.support === undefined ? undefined : object(value.support, "support");
  if (support?.aiChat !== undefined && support.aiChat !== false)
    throw new Error("support.aiChat: 無効にする課題にだけ false と書いてください");
  return {
    ...parsed.manifest,
    problems,
    ...(refs === undefined ? {} : { refs }),
    environment: text(value.environment, "environment"),
    pattern: text(value.pattern, "pattern"),
    skills: parseSkills(value.skills, "skills"),
    ...(support?.aiChat === false ? { support: { aiChat: false } } : {}),
    sources: stringList(value.sources, "sources"),
    estimatedMinutes: positive(value.estimatedMinutes, "estimatedMinutes"),
  };
}

/** 手がかりは課題の版に含めず、seed が task_refs に書く。 */
export function taskRevisionDefinition({ refs: _refs, ...task }: TaskDefinition): TaskDefinition {
  return {
    ...task,
    problems: task.problems.map(({ refs: _refs, ...problem }) => problem),
  };
}

export function toRuntimeManifest(
  task: TaskDefinition,
  environment: EnvironmentRequirement,
): TaskManifest {
  return {
    schemaVersion: 1,
    id: task.id,
    title: task.title,
    kind: task.kind,
    runner: task.runner,
    submit: { files: task.submit.files },
    protected: task.protected,
    ...(task.toolchain === undefined ? {} : { toolchain: task.toolchain }),
    checks: task.checks,
    environment,
    problems: task.problems.map(({ id, title, folder, check, statement, figures, style }) => ({
      id,
      title,
      ...(folder ? { folder } : {}),
      ...(check ? { check } : {}),
      ...(statement === undefined ? {} : { statement }),
      ...(figures ? { figures } : {}),
      ...(style === undefined ? {} : { style }),
    })),
    ...(task.problems.some((problem) => problem.after) ? { problemSteps: true } : {}),
  };
}
