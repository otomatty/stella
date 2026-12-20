import { existsSync } from "node:fs";
import { join } from "node:path";
import { sqlTestIssues } from "../../../shared/scripts/sql-test-evidence.js";
import type { TaskSeed } from "../../src/task-content.js";
import {
  prepareSqlParser,
  sharedSqlSkills,
  type SqlEvidence,
  sqlEvidence,
  sqlStarterWhitespaceIssues,
} from "./sql-evidence.js";

/** 前提順。既存のバックエンド向け sql-basics は別のコース。 */
export const sqlCourse = new Map([
  ["sql-select", 6],
  ["sql-filter", 7],
  ["sql-lists", 7],
  ["sql-aggregate", 7],
  ["sql-join", 7],
  ["sql-audit", 6],
  ["sql-analysis", 5],
  ["sql-changes", 6],
  ["sql-design", 7],
  ["sql-practice", 5],
]);

function decode(value?: string) {
  return value ? Buffer.from(value, "base64").toString("utf8") : "";
}

function previousExercises(refs: string[], stageId: string) {
  return refs
    .map((ref) => (ref.includes(":") ? ref : `${stageId}:${ref}`))
    .filter((ref) => ref.includes(":problem-"));
}

function sameStarter(starter: string, solution: SqlEvidence) {
  try {
    return sqlEvidence(starter).shape === solution.shape;
  } catch {
    // 文法を直す問題は、学習者が直すまで解析できない。
    return false;
  }
}

export interface SqlReview {
  taskId: string;
  problemId: string;
  targets: string[];
  evidence: SqlEvidence;
  assessment?: boolean;
}

/** 表題やリンクの数だけでなく、前の問題で使った操作を本当に組み合わせているか検査する。 */
export function sqlReviewIssues(history: ReadonlyMap<string, SqlEvidence>, review: SqlReview) {
  const issues: string[] = [];
  const { taskId, problemId, targets, evidence } = review;
  if (!targets.length && history.size) issues.push("復習する問題がありません");
  if (review.assessment && [...history.values()].some((past) => past.shape === evidence.shape))
    issues.push("確認問題の解答が前の問題と同じです。別の依頼で考え直す条件を加えてください");
  for (const key of targets) {
    const previous = history.get(key);
    if (!previous) issues.push(`先に学んだ問題を参照してください　${key}`);
    else if (!sharedSqlSkills(evidence, previous).length)
      issues.push(`解答に共通する操作を確認できません　${key}`);
  }
  return issues.map((issue) => `${taskId} ${problemId}　${issue}`);
}

/** 確認A・Bは今の単元をそれぞれ使い、2問を通して前の単元の操作も取り出す。 */
export function sqlAssessmentIssues(
  current: ReadonlySet<string>,
  checks: readonly string[][],
  hasPreviousUnit: boolean,
): string[] {
  const issues: string[] = [];
  if (checks.some((refs) => !refs.some((key) => current.has(key))))
    issues.push("確認A・Bそれぞれに今の単元で練習した問題が必要です");
  if (hasPreviousUnit && !checks.some((refs) => refs.some((key) => !current.has(key))))
    issues.push("確認A・Bのどちらかに、前の単元で学んだ操作を組み合わせてください");
  return issues;
}

export async function sqlProgressionIssues(tasks: readonly TaskSeed[]) {
  await prepareSqlParser();
  const history = new Map<string, SqlEvidence>();
  const issues: string[] = [];
  for (const [stageId, minUnits] of sqlCourse) {
    const units = tasks.filter((task) => task.stageId === stageId);
    const beginner = stageId === "sql-select";
    let opening = 0;
    let assessments = 0;
    let revisitsStage = false;
    if (units.length < minUnits) issues.push(`${stageId}　単元が不足しています`);
    for (const [unitIndex, task] of units.entries()) {
      const { problems, id } = task.definition;
      const files = task.bundle.files;
      const fail = (message: string) => issues.push(`${id}　${message}`);
      const hasPreviousUnit = history.size > 0;
      const current = new Set(task.problemSteps?.map((step) => `${stageId}:${step.stepLessonId}`));
      const checks: string[][] = [];
      const unit = `u${String(unitIndex + 1).padStart(2, "0")}-`;
      if (!task.unitId.startsWith(unit) || task.definition.runner !== "db")
        fail(`${unit} の順と db の手順を確認してください`);
      if (problems.length < 6) fail("基本・組み合わせ・確認A・確認Bを含む6問以上が必要です");
      if (
        !beginner &&
        (!problems[0]?.title.startsWith("復習　") ||
          !problems.some((p) => p.title.startsWith("修正　")))
      )
        fail("冒頭の復習と途中の修正問題が必要です");
      if (!problems.slice(0, -2).some(({ figures }) => figures?.length))
        fail("確認の前に、例をたどる図が必要です");
      const fixtures = JSON.parse(decode(files["tests/data.json"]) || "{}");
      for (const [i, problem] of problems.entries()) {
        const { id: pid, title, statement, figures, refs = [] } = problem;
        const report = (message: string) => fail(`${pid}　${message}`);
        const step = task.problemSteps?.[i];
        const src = `src/${pid}/answer.sql`;
        const starter = decode(files[src]);
        const check = i >= problems.length - 2;
        if (
          pid !== `q${String(i + 1).padStart(2, "0")}` ||
          !problem.after ||
          step?.problemId !== pid ||
          !problem.folder ||
          starter.split(/\r?\n/, 1)[0] !== `-- 問${i + 1}　${title}`
        )
          report("問題ID、雛形の問番号・題名、レッスン順が一致しません");
        if (
          !existsSync(join(task.directory, "statements", `${pid}.md`)) ||
          !statement?.includes(src) ||
          !/## 入力に使える表|空の練習用データベースから始めます。/.test(statement) ||
          !/## (出力例|確認すること)/.test(statement) ||
          !statement.includes("## 条件")
        )
          report("問題文に入力、出力例または確認内容、条件、編集するSQLのパスが必要です");
        if (
          !beginner &&
          !refs.some((ref) => ref.startsWith("sql-select:") && !ref.includes(":problem-"))
        )
          report("ステージ01の表・列・値を確認できるトピックが必要です");
        const label = i === problems.length - 2 ? "確認A　" : "確認B　";
        if (check ? !title.startsWith(label) || figures?.length : /^確認[AB]/.test(title))
          report("最後の2問は図なしの確認A・Bの順にしてください");
        if (check || title.startsWith("修正　")) {
          const mutants = Object.values(task.mutants ?? {}).filter((files) =>
            Object.hasOwn(files, src),
          );
          if (!mutants.length) report("典型的な誤答を不合格にできるか確かめてください");
        }
        try {
          for (const issue of sqlStarterWhitespaceIssues(starter)) report(issue);
          const solution = sqlEvidence(decode(task.privateFiles[`solution/${src}`]));
          if (!solution.shape || sameStarter(starter, solution))
            report("雛形にない操作をする解答例が必要です");
          const targets = previousExercises(refs, stageId);
          if (check) checks.push(targets);
          if (targets.some((key) => !key.startsWith(`${stageId}:`))) revisitsStage = true;
          issues.push(
            ...sqlReviewIssues(history, {
              taskId: id,
              problemId: pid,
              targets,
              evidence: solution,
              assessment: check,
            }),
          );
          if (step) history.set(`${stageId}:${step.stepLessonId}`, solution);
          if (i < 2) opening += solution.skills.size;
          if (check) assessments += solution.skills.size;
          const createsEmptyTable =
            solution.skills.has("CREATE TABLE") && !solution.skills.has("INSERT");
          for (const issue of sqlTestIssues(
            decode(files[`tests/${pid}.test.ts`]),
            pid,
            fixtures,
            createsEmptyTable,
          ))
            report(issue);
        } catch (error) {
          report(
            `雛形、解答例、テストのいずれかを解析できません　${error instanceof Error ? error.message : error}`,
          );
        }
      }
      for (const issue of sqlAssessmentIssues(current, checks, hasPreviousUnit)) fail(issue);
    }
    if (!beginner && !revisitsStage)
      issues.push(`${stageId}　前のステージの問題を使う復習が必要です`);
    // 単元によっては新しい題材で同じ操作を試す。増加はステージ単位で見る。
    if (units.length && assessments <= opening)
      issues.push(`${stageId}　冒頭の2問より多くの操作を確認A・Bで組み合わせてください`);
  }
  return issues;
}
