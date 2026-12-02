import { createFileRoute } from "@tanstack/react-router";

import { TrainingPage } from "@/components/learner/training/TrainingPage";
import { useAppShell } from "@/components/shell/app-shell-context";
import { RoleGuard } from "@/components/shell/RoleGuard";

export const Route = createFileRoute("/_app/training")({
  component: TrainingRoute,
});

function TrainingRoute() {
  const s = useAppShell();
  return (
    <RoleGuard allow={["learner"]}>
      <TrainingPage
        key={s.currentUserId}
        enabled={s.backendEnabled && s.currentUserId !== null}
        onAnswered={s.refetchTrainingCount}
      />
    </RoleGuard>
  );
}
