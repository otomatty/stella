import { createFileRoute, type SearchSchemaInput } from "@tanstack/react-router";
import { useAppShell } from "@/components/shell/app-shell-context";
import { StageNotFoundNotice, EmptyStagesNotice } from "@/components/shell/AppShell";
import { RoleGuard } from "@/components/shell/RoleGuard";
import { StageDetail, StageDetailSkeleton } from "@/components/learner/StageDetail";

import { UnstartedStageDetail } from "@/components/learner/UnstartedStageDetail";
import { StaffStageDetail } from "@/components/staff/StaffStageDetail";
import { parseStaffStageTab } from "@/components/staff/staff-stage-detail";

export const Route = createFileRoute("/_app/stages/$stageId/")({
  validateSearch: (search: { tab?: unknown } & SearchSchemaInput) => ({
    tab: parseStaffStageTab(search.tab),
  }),
  component: StageDetailPage,
});

function StageDetailPage() {
  const s = useAppShell();
  const { stageId } = Route.useParams();
  const target = s.stages.find((c) => c.id === stageId);
  // 受講登録のない詳細 URL の既存の案内。始められるステージなら、開始前の画面を表示する
  // (ステージ一覧のカードは、まだ始めていないステージもここを開く)。
  const unavailable =
    s.stages.length === 0 ? (
      <EmptyStagesNotice setPage={s.setPage} />
    ) : (
      <StageNotFoundNotice setPage={s.setPage} />
    );
  return (
    <RoleGuard allow={["learner", "admin"]}>
      {s.role !== "learner" ? (
        <StaffStageDetail key={stageId} stageId={stageId} />
      ) : target ? (
        <StageDetail
          currentUserId={s.currentUserId}
          stage={target}
          setPage={s.setPage}
          onOpenLesson={(lessonId) => s.onOpenLesson(target, lessonId)}
          onOpenSubmission={s.onOpenSubmission}
        />
      ) : s.stagesLoading ? (
        <StageDetailSkeleton onBack={() => s.setPage("dash")} />
      ) : s.backendEnabled ? (
        <UnstartedStageDetail key={stageId} stageId={stageId} fallback={unavailable} />
      ) : (
        unavailable
      )}
    </RoleGuard>
  );
}
