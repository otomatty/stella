import type { AdminUserDetailData } from "@/lib/admin-users-api";

type UserStage = AdminUserDetailData["stages"][number];

export function sortUserStages(stages: readonly UserStage[], currentStageId: string | null) {
  return [...stages].sort((a, b) => {
    if (a.status !== b.status) return a.status === "in_progress" ? -1 : 1;
    // 修了日が無い修了済みステージは、修了日の分かるものの後ろに並べる。
    if (a.status === "completed") return (b.completed_at ?? "").localeCompare(a.completed_at ?? "");
    const currentFirst =
      Number(b.stage_id === currentStageId) - Number(a.stage_id === currentStageId);
    return currentFirst || b.enrolled_at.localeCompare(a.enrolled_at);
  });
}
