import type {
  AdminStageOffersResponse,
  PointsMineResponse,
  StageOffersMineResponse,
  StagePurchaseResponse,
} from "@stella/shared/points";
import { apiFetch } from "./api-client";

export async function getMyPoints() {
  const { points } = await apiFetch<PointsMineResponse>("/api/points/mine");
  return points;
}

export async function getMyStageOffers(signal?: AbortSignal) {
  const { stage_offers } = await apiFetch<StageOffersMineResponse>("/api/stage-offers/mine", {
    signal,
  });
  return stage_offers;
}

export async function exchangeStage(stageId: string, price: number) {
  const { purchase } = await apiFetch<StagePurchaseResponse>(
    `/api/stage-offers/${encodeURIComponent(stageId)}/purchase`,
    { method: "POST", body: { price } },
  );
  return purchase;
}

export async function getAdminStageOffer(stageId: string, signal?: AbortSignal) {
  const { stage_offers } = await apiFetch<AdminStageOffersResponse>("/api/admin/stage-offers", {
    signal,
  });
  return stage_offers.find((offer) => offer.stage_id === stageId) ?? null;
}

export function saveAdminStageOffer(
  stageId: string,
  offer: { mode: "auto" } | { mode: "purchase"; price: number } | null,
) {
  return apiFetch<{ ok: true }>(`/api/admin/stage-offers/${encodeURIComponent(stageId)}`, {
    method: offer ? "PUT" : "DELETE",
    body: offer ?? undefined,
  });
}
