/**
 * 星の詳細 (名前・状態・本文・出すボタン) を、器に依らない 1 つの記述に落とす。
 *
 * 同じ内容を 2 つの器で出すため — sm 以上はポップオーバー、スマホ幅は下から出る
 * ドロワー。器ごとに条件を書くと「スマホでは修了済みの星に着手ボタンが残る」類の
 * ずれが必ず出るので、**何を出すかはここだけが決める**。器は受け取った記述を並べる。
 *
 * 秘匿の判断はここでもサーバの応答 (`state` / `visibility`) をそのまま写すだけで、
 * クライアントで解放条件を組み直さない (`SkillTree.tsx` の冒頭を参照)。
 */

import { placementRetryLabel } from "@/lib/placement-view";
import type { SkillMapStageNode } from "@/lib/skill-map-api";

import { nameObscured } from "./fog-display";

/** タイトルは霧の中でも届く (ぼかして出す)。無ければテーマ名 → 伏せ字に落ちる。 */
export function labelOf(node: SkillMapStageNode): string {
  return node.title ?? node.theme ?? "？？？";
}

/** 詳細の本文。器はこの種類で描き分ける。 */
export type StarDetailBody =
  /** 霧より先の星の予告文 (中身は語らない)。 */
  | { kind: "fog" }
  /** ロック星に出してよいのは解放条件だけ。 */
  | { kind: "lock"; text: string; reasons: string[] }
  /** 「このスキルを身につけた人は …」。 */
  | { kind: "can-do"; text: string }
  | { kind: "none" };

/** ステージの詳細に出す操作。 */
export interface StarDetailActions {
  /** 「続きから」(進行中の星のレッスンを開く)。 */
  resume: boolean;
  /** 「ここから始める」。 */
  start: boolean;
  /**
   * 「レッスン一覧」(ステージ詳細を開く)。受講登録のある星だけ — 詳細は受講中の一覧から
   * 引くので、登録の無い星では開けない。ステージ一覧をツリーへ集約した代わりの入口。
   */
  openStage: boolean;
  /** 「このスキルは修了済み」の但し書き。 */
  clearedNote: boolean;
  placement?: { label: string; disabled: boolean };
}

/** ボタンが 1 つでも出るか (出ないなら器は箱ごと描かない)。 */
export function hasStarActions(actions: StarDetailActions): boolean {
  return (
    actions.resume ||
    actions.start ||
    actions.openStage ||
    actions.clearedNote ||
    !!actions.placement
  );
}

function placementAction(node: SkillMapStageNode): StarDetailActions["placement"] {
  const placement = node.placement;
  if (node.visibility !== "full" || node.state !== "locked" || !placement) return;
  if (placement.in_progress) return { label: "飛び級テストの続き", disabled: false };
  if (placement.retry_at) return { label: placementRetryLabel(placement.retry_at), disabled: true };
  if (placement.available) return { label: "飛び級テストに挑戦", disabled: false };
}

export interface StarDetail {
  label: string;
  /** 名前をぼかすか (full 以外、または locked。開発者表示では外す)。 */
  obscured: boolean;
  /** 読み上げ用の状態語。見た目 (色・形) だけで区別させない。 */
  stateText: string;
  body: StarDetailBody;
  actions: StarDetailActions;
}

export interface StarDetailInput {
  node: SkillMapStageNode;
  /** 進行中の星か。 */
  isActive: boolean;
  /** 開発者モード: 段を素通しし、名前をぼかさない。 */
  revealDev: boolean;
}

export function describeStar({ node, isActive, revealDev }: StarDetailInput): StarDetail {
  /** 霧より先 (= `full` でない) の段。名前は出しても行動の導線は出さない。 */
  const beyond = node.visibility !== "full";
  const obscured = nameObscured(node, revealDev);
  const cleared = node.state === "cleared";
  const locked = node.state === "locked";
  // 修了した星には着手の導線を出さない。サーバも現在地の切り替えを 400 で断る。
  const canProgress = !locked && !cleared;
  const started = isActive || node.enrolled === true;

  const stateText =
    beyond && !revealDev
      ? "まだ見えない"
      : beyond
        ? "まだ先（開発者表示）"
        : cleared
          ? "完了済み"
          : isActive
            ? "進行中"
            : locked
              ? "未解放"
              : "解放済み";

  const reasons = node.lock_reasons ?? [];
  const body: StarDetailBody =
    beyond && !revealDev
      ? { kind: "fog" }
      : locked
        ? {
            kind: "lock",
            reasons,
            text:
              reasons.length > 0
                ? `${reasons.join(" / ")} を完了すると開きます`
                : "前提のステージを完了すると開きます",
          }
        : node.can_do
          ? { kind: "can-do", text: node.can_do }
          : { kind: "none" };

  const actions: StarDetailActions = beyond
    ? {
        resume: false,
        start: false,
        openStage: false,
        clearedNote: false,
      }
    : {
        // 進行中・受講済みの星は開始が済んでいるので「続きから」。押すとその星が現在地になる。
        resume: canProgress && started,
        // 解放済みなら割り当ての有無によらず始められる (Phase 3b)。
        // 「ここから始める」を押した時点で自分の受講登録を作る。
        start: canProgress && !started,
        // 修了した星も読み返せるように出す。ロック星は開いてもレッスンが閉じている。
        openStage: !locked && node.enrolled === true,
        clearedNote: cleared,
      };

  const placement = placementAction(node);
  if (placement) actions.placement = placement;
  return { label: labelOf(node), obscured, stateText, body, actions };
}
