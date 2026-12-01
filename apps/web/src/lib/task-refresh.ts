import type { TaskSummary } from "@stella/shared/tasks/catalog";
import { isProblemTask } from "@/lib/task-row";

export const TASK_POLL_MS = 45_000;

export function hasAiCheckingTask(
  tasks: Pick<TaskSummary, "status" | "problems_total">[] | null | undefined,
): boolean {
  return tasks?.some((task) => task.status === "submitted" && !isProblemTask(task)) ?? false;
}
