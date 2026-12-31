import type { StyleReviewStatus } from "./problems.js";
import { blockingStep, type LockStep } from "./step-lock.js";

export { problemCommentMarkdown, problemInlineCode } from "./problem-markdown.js";

export type ProblemResultSource = "tests" | "manual" | "legacy-pass";
export const LEGACY_PROBLEM_PASS_LABEL = "以前の形式で合格";

export type ProblemStepState = "locked-video" | "locked-previous" | "open" | "submitted";

export interface ProblemStep {
  problemId: string;
  afterLessonId: string;
  position: number;
}

export interface TaskRefSummary {
  lessonId: string;
  stageId: string;
  title: string;
  lessonType: string;
  stageTitle?: string;
  completed: boolean;
  accessible: boolean;
  auto?: true;
}

export interface TaskProblemStepSummary {
  id: string;
  title: string;
  label: string;
  stepLessonId: string;
  /** ロック中に止めているステップ。開いている・提出済みのときは付けない。 */
  afterLessonId?: string;
  afterTitle?: string;
  state: ProblemStepState;
  refs: TaskRefSummary[];
  resultSource?: ProblemResultSource;
  firstPassedAt?: string | null;
  styleStatus?: StyleReviewStatus;
  hasStyle?: true;
}

/** 問番号は教材の problems の位置、提出の順序はレッスン一覧の位置で決まります。 */
export function problemStepLabel(title: string, index: number): string {
  return title.includes("応用問題") ? "応用" : `問${index + 1}`;
}

export interface PresentedProblemStep {
  state: ProblemStepState;
  /** ロック中に止めているステップ。開いている・提出済みは null。 */
  blocking: LockStep | null;
}

export function presentProblemStep(
  steps: readonly LockStep[],
  index: number,
  done: ReadonlySet<string>,
  unlocked: ReadonlySet<string> = done,
): PresentedProblemStep | null {
  const step = steps[index];
  if (step?.kind !== "problem") return null;
  if (done.has(step.id)) return { state: "submitted", blocking: null };

  const blocking = blockingStep(steps, index, unlocked);
  if (!blocking) return { state: "open", blocking: null };
  return { state: blocking.kind === "problem" ? "locked-previous" : "locked-video", blocking };
}

/** ファイル冒頭のコメントから、問題の見出しと本文を読む。 */
export function problemStatementFromSource(
  code: string,
  path?: string,
): { heading: string; details: string[] } | undefined {
  if (path?.endsWith(".html")) {
    const comment = /^\s*<!--([\s\S]*?)-->/.exec(
      code.replace(/^\s*<!doctype[ \t]+html[ \t]*>[ \t]*(?=\r|\n|$)/i, ""),
    );
    if (!comment) return;
    const [heading, ...details] = comment[1]
      .trim()
      .split(/\r\n|\n|\r/)
      .map((line) => line.trim());
    return /^(?:問|Q\d)/.test(heading) ? { heading, details } : undefined;
  }
  const statement: string[] = [];
  for (const sourceLine of code.split(/\r?\n/)) {
    const line = sourceLine.trimStart();
    if (!line.startsWith("//") && (line || statement.length)) break;
    if (statement.length || /^\/\/\s+(?:問|Q\d)/.test(line)) {
      statement.push(line.slice(2).replace(/^\s/, "").trimEnd());
    }
  }
  const [first, ...details] = statement;
  const heading = first?.trim();
  return heading ? { heading, details } : undefined;
}
