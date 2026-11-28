import { type FormEvent, useCallback, useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getAdminStageOffer, saveAdminStageOffer } from "@/lib/points-api";

const options = [
  { value: "assigned", label: "割り当てた人にだけ公開する" },
  { value: "auto", label: "前提のステージを終えた人に自動で公開する" },
  { value: "purchase", label: "ポイントと交換できるようにする" },
] as const;

type Mode = (typeof options)[number]["value"];
type Offer = Awaited<ReturnType<typeof getAdminStageOffer>>;
const DEFAULT_PRICE = 500;

export function StageOfferEditor({ stageId }: { stageId: string }) {
  const [offer, setOffer] = useState<Offer | undefined>(undefined);
  const [mode, setMode] = useState<Mode>("assigned");
  const [price, setPrice] = useState(String(DEFAULT_PRICE));
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);
  const pending = useRef<AbortController | null>(null);
  const priceId = useId();

  const load = useCallback(() => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    const { signal } = controller;
    setLoading(true);
    setLoadError(false);
    void getAdminStageOffer(stageId, signal).then(
      (current) => {
        if (signal.aborted) return;
        setOffer(current);
        setMode(current?.mode ?? "assigned");
        setPrice(String(current?.mode === "purchase" ? current.price : DEFAULT_PRICE));
        setLoading(false);
      },
      () => {
        if (signal.aborted) return;
        setLoadError(true);
        setLoading(false);
      },
    );
  }, [stageId]);

  useEffect(() => {
    load();
    return () => pending.current?.abort();
  }, [load]);

  const amount = Number(price);
  const valid =
    mode !== "purchase" || (Number.isInteger(amount) && amount >= 1 && amount <= 100000);
  const changed =
    mode !== (offer?.mode ?? "assigned") || (mode === "purchase" && amount !== offer?.price);

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving || loading || loadError || !changed || !valid) return;
    const signal = pending.current?.signal;
    setSaving(true);
    try {
      await saveAdminStageOffer(
        stageId,
        mode === "assigned" ? null : mode === "auto" ? { mode } : { mode, price: amount },
      );
      toast.success("公開方法を保存しました");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "保存に失敗しました");
      if (!signal?.aborted) setSaving(false);
      return;
    }
    if (signal?.aborted) return;
    setSaving(false);
    load();
  };

  return (
    <Card className="space-y-3 p-4">
      <h2 className="font-semibold">公開方法</h2>
      <p className="text-sm text-ink-3">
        自動公開とポイント交換の対象は、前提のステージを終えた人です。設定を変えても、公開済み・交換済みの人には引き続き表示されます。割り当ても併用できます。
      </p>
      {loading ? (
        <p role="status" className="text-sm text-ink-3">
          公開方法を読み込んでいます。
        </p>
      ) : loadError ? (
        <div className="space-y-2">
          <p role="alert" className="text-sm text-danger">
            公開方法を読み込めませんでした。
          </p>
          <Button size="sm" variant="outline" onClick={load}>
            再読み込み
          </Button>
        </div>
      ) : (
        <form onSubmit={(event) => void save(event)} className="space-y-3">
          <fieldset aria-label="公開方法" className="space-y-2 text-sm" disabled={saving}>
            {options.map((option) => (
              <label key={option.value} className="flex items-start gap-2">
                <input
                  type="radio"
                  name="stage-offer-mode"
                  value={option.value}
                  checked={mode === option.value}
                  onChange={() => setMode(option.value)}
                  className="mt-0.5 accent-brand"
                />
                <span>{option.label}</span>
              </label>
            ))}
            {mode === "purchase" ? (
              <div className="ml-5 flex flex-wrap items-center gap-2">
                <label htmlFor={priceId}>価格</label>
                <Input
                  id={priceId}
                  type="number"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                  min={1}
                  max={100000}
                  step={1}
                  required
                  className="w-32"
                />
                pt
              </div>
            ) : null}
          </fieldset>
          <p className="flex flex-wrap gap-x-4 text-sm text-ink-3">
            <span>交換した人 {offer ? `${offer.purchase_count} 人` : "—"}</span>
            <span>自動で公開された人 {offer ? `${offer.auto_count} 人` : "—"}</span>
          </p>
          <Button type="submit" size="sm" disabled={saving || !changed || !valid}>
            {saving ? "保存中…" : "保存"}
          </Button>
        </form>
      )}
    </Card>
  );
}
