import { Link } from "@tanstack/react-router";
import { type ReactNode, useState } from "react";
import { toast } from "sonner";
import { PageContainer } from "@/components/common/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";
import { StageIconBadge } from "@/components/common/StageIcon";
import { useAppShell } from "@/components/shell/app-shell-context";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSkillMap } from "@/hooks/useSkillMap";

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

  if ((!map.map && !map.error) || (starting && !stage)) return <UnstartedStageDetailSkeleton />;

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

function UnstartedStageDetailSkeleton() {
  return (
    <>
      <span role="status" aria-busy="true" aria-live="polite" className="sr-only">
        ステージの詳細を読み込んでいます
      </span>
      <PageContainer size="narrow">
        <PageHeader
          back={
            <Link to="/" className="hover:underline">
              ステージ一覧へ
            </Link>
          }
          title={
            <span aria-hidden="true" className="flex items-center gap-3">
              <span className="size-9 shrink-0 animate-pulse rounded-full border border-border bg-muted" />
              <span className="h-[19px] w-80 max-w-full animate-pulse rounded-md bg-muted sm:h-[22px]" />
            </span>
          }
          sub={
            <div aria-hidden="true" className="flex h-[21px] items-center">
              <Skeleton className="h-3 w-20" />
            </div>
          }
        />
        <div aria-hidden="true" className="space-y-4">
          <div>
            <div className="flex h-5 items-center">
              <Skeleton className="h-3.5 w-full" />
            </div>
            <div className="flex h-5 items-center">
              <Skeleton className="h-3.5 w-2/3" />
            </div>
          </div>
          <div className="flex h-8 items-center">
            <Skeleton className="h-8 w-[136px] rounded-full" />
          </div>
        </div>
      </PageContainer>
    </>
  );
}
