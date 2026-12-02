import { Link } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import { toast } from "sonner";
import { PageContainer } from "@/components/common/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";
import { StageIconBadge } from "@/components/common/StageIcon";
import { useAppShell } from "@/components/shell/app-shell-context";
import { Button } from "@/components/ui/button";
import { useSkillMap } from "@/hooks/useSkillMap";
import { StageDetailSkeleton } from "./StageDetail";

export function UnstartedStageDetail({
  stageId,
  fallback,
}: {
  stageId: string;
  fallback: ReactNode;
}) {
  const shell = useAppShell();
  const map = useSkillMap(shell.currentUserId, shell.backendEnabled, { withProfile: false });
  const [starting, setStarting] = useState(false);
  const stage = map.map?.stages.find(
    (node) => node.id === stageId && node.visibility === "full" && node.state === "unlocked",
  );
  const start = async () => {
    setStarting(true);
    try {
      await map.startStage(stageId);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "ステージを始められませんでした");
    } finally {
      await shell.refetchStages();
      setStarting(false);
    }
  };

  if ((!map.map && !map.error) || (starting && !stage))
    return <StageDetailSkeleton onBack={() => shell.setPage("dash")} />;

  if (!stage && !map.error) return fallback;

  return (
    <PageContainer size="narrow">
      <PageHeader
        back={
          <Link to="/" className="hover:underline">
            ステージ一覧へ
          </Link>
        }
        title={
          stage ? (
            <span className="flex items-center gap-3">
              <StageIconBadge stage={stage} />
              <span className="min-w-0">{stage.title}</span>
            </span>
          ) : (
            "ステージ詳細"
          )
        }
        sub={stage?.category}
      />
      {stage ? (
        <div className="space-y-4">
          {stage.can_do ? <p className="text-sm text-ink-2">{stage.can_do}</p> : null}
          <Button disabled={starting} onClick={() => void start()}>
            {starting ? "開始中…" : "ステージを始める"}
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <p role="alert" className="text-sm text-danger">
            ステージを読み込めませんでした。
          </p>
          <Button variant="outline" onClick={() => void map.refetch()}>
            再読み込み
          </Button>
        </div>
      )}
    </PageContainer>
  );
}
