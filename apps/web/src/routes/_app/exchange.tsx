import type { StagePurchaseOffer } from "@stella/shared/points";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { PageContainer } from "@/components/common/PageContainer";
import { PageHeader } from "@/components/common/PageHeader";
import { StageThumb } from "@/components/common/StageThumb";
import { useAppShell } from "@/components/shell/app-shell-context";
import { RoleGuard } from "@/components/shell/RoleGuard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiClientError } from "@/lib/api-client";
import { exchangeStage } from "@/lib/points-api";
import { exchangeButtonLabel } from "@/lib/points-display";

export const Route = createFileRoute("/_app/exchange")({
  component: ExchangePage,
});

function ExchangePage() {
  const { currentUserId } = useAppShell();
  return (
    <RoleGuard allow={["learner"]}>
      <ExchangeCatalog key={currentUserId} />
    </RoleGuard>
  );
}

function ExchangeCatalog() {
  const { stageOffers, backendEnabled } = useAppShell();
  const { state, refetch } = stageOffers;
  const navigate = useNavigate();
  const [selected, setSelected] = useState<{ offer: StagePurchaseOffer; balance: number } | null>(
    null,
  );
  const [saving, setSaving] = useState(false);
  const inFlight = useRef(false);
  const mounted = useRef(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const confirm = async () => {
    if (!selected || inFlight.current) return;
    inFlight.current = true;
    setSaving(true);
    const { offer } = selected;
    try {
      const result = await exchangeStage(offer.stage_id, offer.price);
      if (!mounted.current) return;
      setSelected(null);
      toast.success(`「${offer.title}」と交換しました`);
      await navigate({ to: "/stages/$stageId", params: { stageId: result.stage_id } });
    } catch (error) {
      if (!mounted.current) return;
      const message = error instanceof Error ? error.message : "交換に失敗しました";
      toast.error(message);
      if (error instanceof ApiClientError && (error.status === 409 || error.status === 404)) {
        setSelected(null);
        await refetch();
      }
    } finally {
      inFlight.current = false;
      if (mounted.current) setSaving(false);
    }
  };

  const balance = backendEnabled && state.status === "ready" ? state.data.balance : null;
  return (
    <PageContainer size="wide">
      <PageHeader
        title="ポイント交換"
        sub={balance === null ? "残高 —" : `残高 ${balance.toLocaleString("ja-JP")} pt`}
      />
      {state.status === "loading" ? (
        <ExchangeCatalogSkeleton />
      ) : state.status === "error" ? (
        <div className="space-y-3">
          <p role="alert" className="text-sm text-danger">
            交換できるステージを読み込めませんでした。
          </p>
          <Button variant="outline" onClick={() => void refetch()}>
            再読み込み
          </Button>
        </div>
      ) : state.data.offers.length === 0 ? (
        <p className="text-sm text-ink-3">
          いま交換できるステージはありません。前提のステージを終えると、ここに表示されます。
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {state.data.offers.map((offer) => {
            const { color } = offer;
            const thumbnailColor =
              color === "amber" || color === "green" || color === "slate" ? color : "indigo";
            return (
              <li key={offer.stage_id}>
                <Card className="flex h-full flex-col overflow-hidden">
                  <StageThumb color={thumbnailColor} thumbnailPath={offer.thumbnail_path} />
                  <div className="flex flex-1 flex-col gap-2 p-4">
                    {offer.category ? <p className="text-xs text-ink-3">{offer.category}</p> : null}
                    <h2 className="break-words font-semibold">{offer.title}</h2>
                    {offer.can_do ? (
                      <p className="break-words text-sm text-ink-2">{offer.can_do}</p>
                    ) : null}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                      <span className="font-semibold tabular-nums">
                        {offer.price.toLocaleString("ja-JP")} pt
                      </span>
                      <Button
                        size="sm"
                        disabled={!offer.affordable || saving}
                        onClick={(event) => {
                          trigger.current = event.currentTarget;
                          setSelected({ offer, balance: state.data.balance });
                        }}
                      >
                        {exchangeButtonLabel(state.data.balance, offer.price)}
                      </Button>
                    </div>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open && !inFlight.current) setSelected(null);
        }}
      >
        {selected ? (
          <DialogContent
            className="max-w-md gap-0"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              trigger.current?.focus();
            }}
          >
            <DialogHeader>
              <DialogTitle>ステージを交換する</DialogTitle>
              <DialogDescription className="break-words">
                {selected.offer.price.toLocaleString("ja-JP")} pt で「{selected.offer.title}
                」と交換します。 交換後の残高は{" "}
                {(selected.balance - selected.offer.price).toLocaleString("ja-JP")} pt です。
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" disabled={saving} onClick={() => setSelected(null)}>
                キャンセル
              </Button>
              <Button disabled={saving} onClick={() => void confirm()}>
                {saving ? "交換中…" : "交換する"}
              </Button>
            </DialogFooter>
          </DialogContent>
        ) : null}
      </Dialog>
    </PageContainer>
  );
}

function ExchangeCatalogSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">交換できるステージを読み込んでいます</span>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
        <li>
          <Card className="flex h-full flex-col overflow-hidden">
            <Skeleton className="aspect-[16/9] w-full rounded-none border-b border-border" />
            <div className="flex flex-1 flex-col gap-2 p-4">
              <div className="flex h-4 items-center">
                <Skeleton className="h-2.5 w-16" />
              </div>
              <div className="flex h-[22.4px] items-center">
                <Skeleton className="h-3.5 w-2/3" />
              </div>
              <div className="flex h-5 items-center">
                <Skeleton className="h-3.5 w-4/5" />
              </div>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                <Skeleton className="h-3.5 w-14" />
                <Skeleton className="h-7 w-16 rounded-full" />
              </div>
            </div>
          </Card>
        </li>
      </ul>
    </div>
  );
}
