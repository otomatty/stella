import { describe, expect, it } from "vitest";
import type { TaskSummary } from "@stella/shared/tasks/catalog";
import { hasAiCheckingTask } from "./task-refresh";

type TaskState = Pick<TaskSummary, "status" | "problems_total">;

describe("hasAiCheckingTask", () => {
  it("submitted の課題があれば true", () => {
    expect(hasAiCheckingTask([{ status: "submitted", problems_total: 0 }])).toBe(true);
  });

  it("問題つきの submitted は false", () => {
    expect(hasAiCheckingTask([{ status: "submitted", problems_total: 3 }])).toBe(false);
  });

  it.each([[], null, undefined])("空の値 %s は false", (tasks) => {
    expect(hasAiCheckingTask(tasks)).toBe(false);
  });

  it("ほかの状態は false", () => {
    const tasks: TaskState[] = [
      { status: "not-started", problems_total: 0 },
      { status: "local-passed", problems_total: 0 },
      { status: "passed", problems_total: 0 },
      { status: "resubmit", problems_total: 0 },
    ];
    expect(hasAiCheckingTask(tasks)).toBe(false);
  });
});
