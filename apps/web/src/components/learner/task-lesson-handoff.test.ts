import type {
  ProblemResultSource,
  ProblemStepState,
  TaskProblemStepSummary,
} from "@stella/shared/tasks/problem-steps";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useIsHandheld } from "@/hooks/useIsHandheld";
import * as apiClient from "@/lib/api-client";
import type { ProblemTask } from "@/lib/task-overview";
import { ProblemLessonHandoff } from "./TaskLessonHandoff";
import { TaskProblemsOverview } from "./TaskProblemLessons";

vi.mock("@/hooks/useIsHandheld", () => ({ useIsHandheld: vi.fn(() => false) }));

const problemStep = (state: ProblemStepState): TaskProblemStepSummary => ({
  id: "q1",
  title: "税込価格を返す",
  label: "問1",
  stepLessonId: "problem",
  afterLessonId: "video",
  afterTitle: "関数の返り値",
  state,
  refs: [],
});

const renderProblem = (
  problem: TaskProblemStepSummary,
  problems?: readonly TaskProblemStepSummary[],
) =>
  renderToStaticMarkup(
    createElement(ProblemLessonHandoff, {
      taskId: "task",
      problem,
      problems,
    }),
  );

const render = (state: ProblemStepState, problems?: readonly TaskProblemStepSummary[]) =>
  renderProblem(problemStep(state), problems);

const anotherProblem = (state: ProblemStepState): TaskProblemStepSummary => ({
  ...problemStep(state),
  id: "q2",
  title: "割り勘",
  label: "問2",
  stepLessonId: "another-problem",
});

describe("課題の問題一覧", () => {
  it.each<ProblemResultSource>(["tests", "manual", "legacy-pass"])(
    "フォルダー問題の自分の提出は本人が提出したときだけ出す (%s)",
    (resultSource) => {
      const configured = vi.spyOn(apiClient, "isApiConfigured").mockReturnValue(true);
      try {
        const task: ProblemTask = {
          id: "task",
          sectionId: "unit",
          title: "課題",
          kind: "basic",
          pattern: "pattern",
          skills: { uses: [], assesses: [] },
          estimatedMinutes: 10,
          lessonId: "overview",
          status: "not-started",
          problem_items: [
            {
              id: "q1",
              title: "週の合計を出す",
              label: "問1",
              state: "submitted",
              resultSource,
              source: "src/q1/",
              refs: [],
            },
            { id: "q2", label: "問2", title: "続きの問題", state: "open", refs: [] },
          ],
        };
        const markup = renderToStaticMarkup(
          createElement(TaskProblemsOverview, {
            task,
            stageId: "stage",
            stageTasks: [task],
            lesson: {
              id: "overview",
              title: "課題の問題",
              type: "text",
              duration: "2 問",
              status: "todo",
            },
          }),
        );
        expect(markup.includes("自分の提出")).toBe(resultSource === "tests");
      } finally {
        configured.mockRestore();
      }
    },
  );
});

describe("問題のレッスンの本文下", () => {
  // 自分の提出の表示に関わらないテストは、環境変数に依らず未設定で固定する。
  let configured: ReturnType<typeof vi.spyOn>;
  beforeEach(() => {
    configured = vi.spyOn(apiClient, "isApiConfigured").mockReturnValue(false);
  });
  afterEach(() => {
    configured.mockRestore();
  });

  it("本人の提出は折りたたまずに表示する", () => {
    const configured = vi.spyOn(apiClient, "isApiConfigured").mockReturnValue(true);
    try {
      const markup = renderProblem({ ...problemStep("submitted"), resultSource: "tests" });
      expect(markup).toContain('aria-label="自分の提出"');
      expect(markup).toContain(">自分の提出</h3>");
      expect(markup).not.toContain("<details");
    } finally {
      configured.mockRestore();
    }
  });

  it("この課題の問題を自分の提出より前に表示する", () => {
    const configured = vi.spyOn(apiClient, "isApiConfigured").mockReturnValue(true);
    try {
      const problem = { ...problemStep("submitted"), resultSource: "tests" } as const;
      const markup = renderProblem(problem, [problem, anotherProblem("open")]);
      const progressIndex = markup.indexOf("この課題の問題");
      expect(progressIndex).toBeGreaterThanOrEqual(0);
      expect(markup.indexOf("自分の提出")).toBeGreaterThan(progressIndex);
    } finally {
      configured.mockRestore();
    }
  });

  it.each<Partial<TaskProblemStepSummary>>([
    { resultSource: "manual" },
    { resultSource: "legacy-pass" },
    { state: "open" },
  ])("本人の提出がないときは自分の提出を表示しない (%j)", (overrides) => {
    const configured = vi.spyOn(apiClient, "isApiConfigured").mockReturnValue(true);
    try {
      const markup = renderProblem({ ...problemStep("submitted"), ...overrides });
      expect(markup).not.toContain("自分の提出");
    } finally {
      configured.mockRestore();
    }
  });

  it("解ける問題に VS Code ボタンを出す", () => {
    const markup = render("open");
    expect(markup).toContain("VS Code で解いて提出します");
    expect(markup).toContain("VS Code で開く");
    expect(markup).not.toContain("提出済み");
  });

  it("提出済みの問題も VS Code で見直せる", () => {
    const markup = render("submitted");
    expect(markup).toContain(">完了<");
    expect(markup).toContain("VS Code で見直す");
    expect(markup).not.toContain("提出済み");
  });

  it("管理者による完了を本人の合格と同じ表示と進み具合で扱う", () => {
    const completed = problemStep("submitted");
    const remaining = anotherProblem("open");
    const markup = renderProblem({ ...completed, resultSource: "manual" }, [completed, remaining]);
    expect(markup).toBe(
      renderProblem({ ...completed, resultSource: "tests" }, [completed, remaining]),
    );
    expect(markup).toContain(">完了<");
    expect(markup).toContain("あと 1 問で課題が完了します");
    expect(markup).toContain("VS Code で見直す");
  });

  it.each([
    ["locked-video", "「関数の返り値」を終えると解けます"],
    ["locked-previous", "「関数の返り値」を提出すると解けます"],
  ] as const)("ロック中は理由を出す (%s)", (state, reason) => {
    const markup = render(state, [problemStep(state), anotherProblem("locked-previous")]);
    expect(markup).toContain(reason);
    expect(markup).not.toContain("<button");
    expect(markup).not.toContain("この課題の問題");
    expect(markup).not.toContain("問完了");
  });

  it("解ける問題には教材の順で位置と提出済みの数を出す", () => {
    const markup = render("open", [anotherProblem("submitted"), problemStep("open")]);
    expect(markup).toContain("この課題の問題 2 / 2");
    expect(markup).toContain("1 問完了");
  });

  it.each([
    ["open", "あと 1 問で課題が完了します"],
    ["submitted", "全問完了"],
  ] as const)("提出した問題には残りの進み具合を出す (%s)", (state, progress) => {
    const markup = render("submitted", [problemStep("submitted"), anotherProblem(state)]);
    expect(markup).toContain("この課題の問題 1 / 2");
    expect(markup).toContain(progress);
    expect(markup).not.toContain("提出済み");
  });

  it("スマートフォン・タブレットにはページを送るボタンを出す", () => {
    vi.mocked(useIsHandheld).mockReturnValueOnce(true);
    vi.stubGlobal("navigator", {});
    try {
      const markup = render("open");
      expect(markup).toContain("リンクをコピー");
      expect(markup).not.toContain('data-testid="open-in-vscode"');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
