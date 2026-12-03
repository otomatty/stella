import { describe, expect, it } from "vitest";

import type { TaskStatus, TaskSummary } from "@stella/shared/tasks/catalog";

import type { ProblemStepState, TaskProblemStepSummary } from "@stella/shared/tasks/problem-steps";

import { stageWrapupOf } from "./stage-wrapup";

const task = (id: string, status: TaskStatus, over: Partial<TaskSummary> = {}): TaskSummary => ({
  id,
  sectionId: "s1",
  title: `課題 ${id}`,
  kind: "basic",
  pattern: "html-page",
  skills: { uses: [], assesses: [] },
  estimatedMinutes: 30,
  status,
  lessonId: `lesson-${id}`,
  ...over,
});

describe("stageWrapupOf", () => {
  it("課題が無い・すべて合格なら案内しない (修了の判定待ち)", () => {
    expect(stageWrapupOf([])).toBeNull();
    expect(stageWrapupOf([task("a", "passed"), task("b", "ai-passed")])).toBeNull();
  });

  it("未提出の課題を名指しし、受講者の番として問題一覧のレッスンを返す", () => {
    const wrapup = stageWrapupOf([task("a", "not-started", { title: "最初のページを作る" })]);
    expect(wrapup).toMatchObject({
      task: { id: "a", status: "not-started", lessonId: "lesson-a" },
      remaining: 1,
      learnerTurn: true,
    });
    expect(wrapup?.detail).toContain("「最初のページを作る」");
    expect(wrapup?.detail).toContain("提出");
    expect(wrapup?.detail).toContain("全部の問題を提出すると、このステージが完了します。");
  });

  it("手元で合格しただけ・再提出も受講者の番 (手元の合格ではクリアにならない)", () => {
    expect(stageWrapupOf([task("a", "local-passed")])?.learnerTurn).toBe(true);
    expect(stageWrapupOf([task("a", "local-passed")])?.detail).toContain("取り組み中です。");
    expect(stageWrapupOf([task("a", "resubmit")])?.learnerTurn).toBe(true);
  });

  it.each(["submitted", "instructor-pending", "resubmit"] as const)(
    "以前の状態 %s でも問題ごとに取り組める",
    (status) => {
      const wrapup = stageWrapupOf([task("a", status, { problems_total: 2, problems_passed: 1 })]);
      expect(wrapup).toMatchObject({ learnerTurn: true });
      expect(wrapup?.detail).toContain("残り 1 問");
      expect(wrapup?.detail).not.toMatch(/AI が確認中|管理者の確認待ち|再提出/);
    },
  );

  it("未合格の課題を順に案内し、残りの件数を数える", () => {
    const wrapup = stageWrapupOf([
      task("a", "passed"),
      task("b", "instructor-pending"),
      task("c", "not-started"),
    ]);
    expect(wrapup).toMatchObject({ task: { id: "b" }, remaining: 2, learnerTurn: true });
    expect(wrapup?.detail).toContain(
      "合格していない課題があと 2 件あります。すべて合格すると、このステージが完了します。",
    );
  });

  it("問題つきの課題は取り組み中と読み、残りの問題数を添え、AI の確認待ちは出さない", () => {
    const working = stageWrapupOf([
      task("a", "not-started", {
        title: "計算",
        problems_total: 20,
        problems_passed: 5,
      }),
    ]);
    expect(working?.learnerTurn).toBe(true);
    expect(working?.detail).toContain("取り組み中");
    expect(working?.detail).toContain("残り 15 問");
    expect(working?.detail).not.toContain("AI が確認中");
    expect(working?.detail).not.toContain("VS Code から提出");

    const waiting = stageWrapupOf([
      task("a", "submitted", { problems_total: 20, problems_passed: 8 }),
    ]);
    expect(waiting?.learnerTurn).toBe(true);
    expect(waiting?.detail).toContain("取り組み中");
    expect(waiting?.detail).toContain("残り 12 問");
    expect(waiting?.detail).not.toContain("AI が確認中");

    const fresh = stageWrapupOf([
      task("a", "not-started", { problems_total: 20, problems_passed: 0 }),
    ]);
    expect(fresh?.detail).toContain("残り 20 問");
    expect(fresh?.learnerTurn).toBe(true);

    expect(working?.detail).toContain("全部の問題を提出すると、このステージが完了します。");
    expect(working?.detail).not.toContain("レビューで合格");
    expect(waiting?.detail).not.toContain("レビューで合格");
    expect(fresh?.detail).not.toContain("レビューで合格");
  });
});

describe("動画と提出で解放する課題の仕上げ", () => {
  const step = (id: string, state: ProblemStepState): TaskProblemStepSummary => ({
    id,
    state,
    label: "問1",
    title: "税込価格を返す",
    stepLessonId: `step-${id}`,
    afterLessonId: `video-${id}`,
    afterTitle: "関数の返り値",
    refs: [],
  });

  it("並び順で先頭の解ける問題を、未視聴の動画より先に案内する", () => {
    const wrapup = stageWrapupOf([
      task("a", "not-started", {
        problems_total: 4,
        problems: [
          step("done", "submitted"),
          step("locked", "locked-video"),
          step("first", "open"),
          step("second", "open"),
        ],
      }),
    ]);
    expect(wrapup).toMatchObject({
      learnerTurn: true,
      nextLesson: { id: "step-first", action: "問題を開く" },
    });
    expect(wrapup?.detail).toContain("問1 税込価格を返す");
  });

  it("解ける問題がなければ、止めている教材を案内する", () => {
    const wrapup = stageWrapupOf([
      task("a", "not-started", {
        problems_total: 2,
        problems: [step("earlier", "locked-video"), step("later", "locked-previous")],
      }),
    ]);
    expect(wrapup).toMatchObject({
      learnerTurn: true,
      nextLesson: { id: "video-earlier", action: "教材を開く" },
    });
    expect(wrapup?.detail).toContain("「関数の返り値」を終えると解けます");
  });

  it("前の問題で止まっていれば、その問題を開く", () => {
    const wrapup = stageWrapupOf([
      task("a", "not-started", {
        problems_total: 1,
        problems: [step("later", "locked-previous")],
      }),
    ]);
    expect(wrapup).toMatchObject({
      learnerTurn: true,
      nextLesson: { id: "video-later", action: "問題を開く" },
    });
    expect(wrapup?.detail).toContain("「関数の返り値」を提出すると解けます");
  });

  it("全問提出済みの課題より、取り組める別の課題を先に案内する", () => {
    const wrapup = stageWrapupOf([
      task("a", "instructor-pending", { problems: [step("done", "submitted")] }),
      task("b", "not-started", { problems: [step("next", "open")] }),
    ]);
    expect(wrapup).toMatchObject({
      task: { id: "b" },
      remaining: 2,
      learnerTurn: true,
      nextLesson: { id: "step-next", action: "問題を開く" },
    });
  });

  it("解ける問題も未視聴の動画もなければ課題の起動を案内しない", () => {
    const wrapup = stageWrapupOf([
      task("a", "not-started", { problems: [step("done", "submitted")] }),
    ]);
    expect(wrapup?.learnerTurn).toBe(false);
    expect(wrapup?.nextLesson).toBeUndefined();
    expect(wrapup?.detail).toContain("すべて提出済み");
  });
});
