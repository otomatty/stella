import type { TaskSummary } from "@stella/shared/tasks/catalog";
import { isProblemTask } from "@/lib/task-row";

export const TASK_POLL_MS = 45_000;

export function hasAiCheckingTask(
  tasks: Pick<TaskSummary, "status" | "problems_total" | "problem_items">[] | null | undefined,
): boolean {
  return (
    tasks?.some(
      (task) =>
        (task.status === "submitted" && !isProblemTask(task)) ||
        task.problem_items?.some(({ styleStatus }) => styleStatus === "pending"),
    ) ?? false
  );
}
