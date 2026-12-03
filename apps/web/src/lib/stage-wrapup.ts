/**
 * レッスンを終えた星の「仕上げ」に、まだ合格していない課題を名指しする (純関数)。
 *
 * 新形式の星は、レッスンをすべて終えても課題のレビューに合格するまでクリアにならない
 * (修了条件 = 全レッスン + 確認クイズ + 課題の合格。`stage-auto-complete.ts`)。
 * ホームの進捗バーはレッスンの完了で数えるので 100% になり、受講者からは「終えたのに
 * 次の星が開かない」に見える。何が残っているか (どの課題が、どの状態で) を札とガイドに出す。
 */

import type { TaskStatus, TaskSummary } from "@stella/shared/tasks/catalog";

import {
  firstOpenProblem,
  problemLockReason,
  type PresentedTask,
  type ProblemStepView,
} from "./problem-lesson";
import { taskStatusLabel } from "./task-row";

/** クリアに数える状態 (`task-completion.ts` と同じ)。 */
const PASSED: ReadonlySet<TaskStatus> = new Set<TaskStatus>(["passed", "ai-passed"]);

export interface StageWrapup {
  /** 次に見る課題 (受講者の番の課題を先に、無ければレビュー待ちの課題)。 */
  task: Pick<TaskSummary, "id" | "title" | "status" | "lessonId">;
  /** 解ける問題、またはロックを止めているレッスン。 */
  nextLesson?: { id: string; action: "問題を開く" | "教材を開く" };
  /** 合格していない課題の数 (1 以上)。 */
  remaining: number;
  /** 問題・動画・課題に進む案内を出せるか。 */
  learnerTurn: boolean;
  /** 札とガイドに出す 1〜2 文。 */
  detail: string;
}

function remainingProblems(task: TaskSummary): string {
  const remaining = Math.max(0, (task.problems_total ?? 0) - (task.problems_passed ?? 0));
  return remaining > 0 ? `残り ${remaining} 問です。` : "";
}

function statusSentence(task: TaskSummary): string {
  const title = task.title;
  const rest = remainingProblems(task);
  return taskStatusLabel(task) === "取り組み中"
    ? `課題「${title}」は取り組み中です。${rest}`
    : `課題「${title}」がまだ提出されていません。VS Code で取り組んで提出しましょう。${rest}`;
}

function lockedDestination(
  problem: ProblemStepView,
): NonNullable<StageWrapup["nextLesson"]> | undefined {
  const blocking = problem.blocking;
  const id = blocking?.id ?? problem.afterLessonId;
  if (!id) return undefined;
  const opensProblem = blocking ? blocking.kind === "problem" : problem.state === "locked-previous";
  return { id, action: opensProblem ? "問題を開く" : "教材を開く" };
}

function pendingTask(task: PresentedTask) {
  const open = firstOpenProblem(task.problems);
  const locked = task.problems?.find(
    (problem) => problem.state === "locked-video" || problem.state === "locked-previous",
  );
  const nextLesson: StageWrapup["nextLesson"] = open
    ? { id: open.stepLessonId, action: "問題を開く" }
    : locked
      ? lockedDestination(locked)
      : undefined;
  const allProblemsSubmitted = task.problems?.length
    ? task.problems.every((problem) => problem.state === "submitted")
    : (task.problems_total ?? 0) > 0 && task.problems_passed === task.problems_total;
  const learnerTurn = !allProblemsSubmitted && (!task.problems?.length || Boolean(nextLesson));
  return { task, open, locked, nextLesson, allProblemsSubmitted, learnerTurn };
}

/** 合格していない課題から、取り組める問題や教材のある課題を先に案内する。 */
export function stageWrapupOf(tasks: readonly PresentedTask[]): StageWrapup | null {
  const pending = tasks.filter((task) => !PASSED.has(task.status)).map(pendingTask);
  const next = pending.find(({ learnerTurn }) => learnerTurn) ?? pending[0];
  if (!next) return null;
  const { task, open, locked, nextLesson, allProblemsSubmitted, learnerTurn } = next;
  const lockReason = locked ? problemLockReason(locked) : undefined;
  const nextDetail = open
    ? `次は「${open.label} ${open.title}」に取り組みましょう。`
    : lockReason
      ? `${lockReason}。`
      : allProblemsSubmitted
        ? `課題「${task.title}」の問題はすべて提出済みです。`
        : statusSentence(task);
  const remaining = pending.length;
  const tail =
    remaining === 1 && allProblemsSubmitted
      ? ""
      : remaining === 1
        ? "全部の問題を提出すると、このステージが完了します。"
        : `合格していない課題があと ${remaining} 件あります。すべて合格すると、このステージが完了します。`;
  return {
    task: { id: task.id, title: task.title, status: task.status, lessonId: task.lessonId },
    remaining,
    learnerTurn,
    ...(nextLesson ? { nextLesson } : {}),
    detail: `${nextDetail}${tail}`,
  };
}
