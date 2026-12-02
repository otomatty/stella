import { useMemo, type CSSProperties } from "react";

import { Progress } from "@/components/ui/progress";
import { useIsMobileViewport } from "@/hooks/useIsMobileViewport";
import { Check, Lock, Play, Sparkles, Star } from "@/lib/icons";
import { getSkillMapIcons, type SkillMapStageNode } from "@/lib/skill-map-api";
import { cn } from "@/lib/utils";

import { buildLanes } from "./lanes";
import { nextUnlockIds } from "./next-unlock";
import { routeAccentOf, routeSolidOf, routeStyleOf } from "./route-accents";
import type { ActiveStarInfo } from "./SkillTree";
import { iconFetchKey } from "./icon-fetch-key";
import { describeStar } from "./star-detail";
import { useStageIconUrls } from "./use-stage-icon-urls";

/** カードはどれも同じ大きさにそろえる (中身の量で高さを変えない)。 */
const CARD_SIZE_CLASS = "h-48 w-48 shrink-0 snap-start rounded-xl border-2 p-3";

interface SkillLanesProps {
  nodes: readonly SkillMapStageNode[];
  activeStageId: string | null;
  revealDev: boolean;
  /** 進行中のステージの進み具合 (カードには進捗の帯だけを出す)。 */
  activeInfo: ActiveStarInfo | null;
  /** 受講中・完了のステージの進み具合 (%)。受講していないステージは載らない。 */
  stageProgress: ReadonlyMap<string, number>;
  /** ステージアイコンを取り直す合図に使う。 */
  currentUserId: string | null;
  /** アイコンの取り方。既定は受講者向けの `getSkillMapIcons`。 */
  loadIcons?: (signal: AbortSignal) => Promise<Record<string, string>>;
  insetLeft: number;
  /** カードを押したときに開くステージ詳細 (レッスンの一覧。始める前なら開始の画面)。 */
  onOpenStage: (stageId: string) => void;
  className?: string;
}

export function SkillLanes({
  nodes,
  activeStageId,
  revealDev,
  activeInfo,
  stageProgress,
  currentUserId,
  loadIcons = getSkillMapIcons,
  insetLeft,
  onOpenStage,
  className,
}: SkillLanesProps) {
  const mobile = useIsMobileViewport();
  const iconUrls = useStageIconUrls(iconFetchKey(currentUserId, nodes), loadIcons);
  const lanes = useMemo(() => buildLanes(nodes, revealDev), [nodes, revealDev]);
  const nextIds = useMemo(() => nextUnlockIds(nodes, activeStageId), [nodes, activeStageId]);

  return (
    <div
      className={cn(
        "tree-board h-full overflow-y-auto overscroll-contain px-3 pb-28 pt-[72px] lg:pb-8 lg:pl-[max(16px,var(--lane-inset))] lg:pr-6",
        className,
      )}
      style={{ "--lane-inset": `${insetLeft}px` } as CSSProperties}
    >
      {lanes.length === 0 ? (
        <p className="py-12 text-center text-[13px] text-ink-2">
          まだスキルがありません。教材が公開されると、ここに現れます。
        </p>
      ) : null}
      <div className="space-y-8">
        {lanes.map((lane) => {
          const accent = routeAccentOf(lane.key);
          const nebula = accent ?? "203 213 225";
          const theme = lane.stars[0]?.theme;
          return (
            <section key={lane.key} aria-label={lane.key} className="relative isolate">
              {lane.kind === "nebula" ? (
                <div
                  aria-hidden="true"
                  className="tree-nebula absolute -inset-y-8 inset-x-0 -z-10 opacity-50"
                  style={{ "--nebula": nebula } as CSSProperties}
                />
              ) : null}
              <header className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span
                  aria-hidden="true"
                  className={cn("h-2.5 w-2.5 shrink-0 rounded-full", !accent ? "bg-brand" : "")}
                  style={{
                    background:
                      lane.kind === "nebula"
                        ? `radial-gradient(circle, rgb(${nebula}) 0%, rgb(${nebula} / 0.2) 70%)`
                        : accent
                          ? `rgb(${accent})`
                          : undefined,
                  }}
                />
                <h2 className="text-sm font-bold">{lane.key}</h2>
                <span className="text-[11.5px] text-ink-3">
                  {lane.kind === "nebula"
                    ? `${lane.stars.length} ステージ`
                    : theme !== lane.key
                      ? theme
                      : null}
                </span>
              </header>
              <div
                className={cn(
                  "flex gap-3",
                  mobile ? "snap-x snap-mandatory overflow-x-auto pb-3" : "flex-wrap",
                )}
              >
                {lane.stars.map((node) => {
                  const active = node.id === activeStageId;
                  const detail = describeStar({
                    node,
                    isActive: active,
                    revealDev,
                  });
                  const full = node.visibility === "full";
                  const cleared = node.state === "cleared";
                  const locked = node.state === "locked";
                  // 開けるのは、見えていて解放済みのステージだけ (ロック中・霧の先は押せない)。
                  const openable = full && !locked;
                  // 進み具合は受講中・完了のステージだけに出す (完了は 100%)。
                  const progress =
                    !full || locked
                      ? undefined
                      : cleared
                        ? 100
                        : active && activeInfo
                          ? activeInfo.progress
                          : stageProgress.get(node.id);
                  const iconUrl = full && node.has_icon ? (iconUrls.get(node.id) ?? null) : null;
                  const Glyph = cleared ? Star : active ? Play : locked ? Lock : Sparkles;
                  return (
                    <article
                      key={node.id}
                      className={cn(
                        CARD_SIZE_CLASS,
                        "relative flex flex-col gap-2 overflow-hidden bg-card/90 shadow-sm",
                        active ? "border-brand dark:border-[#a78bfa]" : "border-border",
                        openable
                          ? "transition-colors focus-within:ring-2 focus-within:ring-brand hover:border-brand/70 dark:hover:border-[#a78bfa]/70"
                          : "",
                      )}
                      style={routeStyleOf(accent, routeSolidOf(lane.key))}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "tree-star relative grid h-8 w-8 shrink-0 place-items-center rounded-full border",
                            !full
                              ? "tree-star-fog"
                              : cleared
                                ? "tree-star-cleared"
                                : active
                                  ? "tree-star-active"
                                  : node.state === "unlocked"
                                    ? "tree-star-open"
                                    : "tree-star-locked",
                          )}
                        >
                          {iconUrl ? (
                            <span
                              className="tree-star-icon"
                              style={
                                {
                                  width: 16,
                                  height: 16,
                                  "--star-icon": `url("${iconUrl}")`,
                                } as CSSProperties
                              }
                            />
                          ) : (
                            <Glyph size={14} />
                          )}
                          {/* ツリーの星と同じく、完了とロックは右下の印でも示す。 */}
                          {full && (cleared || (locked && iconUrl)) ? (
                            <span
                              className={cn(
                                "tree-state-badge",
                                locked && "tree-state-badge-locked",
                              )}
                              style={{ width: 16, height: 16 }}
                            >
                              {cleared ? (
                                <Check size={10} strokeWidth={3} />
                              ) : (
                                <Lock size={10} strokeWidth={2.5} />
                              )}
                            </span>
                          ) : null}
                        </span>
                        <span className="text-[11px] font-medium text-ink-2">
                          {active ? "いまここ" : detail.stateText}
                        </span>
                      </div>
                      <h3 className="text-[13.5px] font-bold leading-snug">
                        {detail.obscured ? (
                          <>
                            <span
                              aria-hidden="true"
                              className="line-clamp-2 select-none blur-[1.5px]"
                            >
                              {detail.label}
                            </span>
                            <span className="sr-only">
                              {full ? "名前の伏せられたスキル" : "まだ見えないスキル"}
                            </span>
                          </>
                        ) : openable ? (
                          // カード全体を押せるように、ボタンの当たり判定をカードいっぱいに広げる。
                          <button
                            type="button"
                            data-testid="lane-open-stage"
                            className="line-clamp-2 text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                            onClick={() => onOpenStage(node.id)}
                          >
                            {detail.label}
                          </button>
                        ) : (
                          <span className="line-clamp-2">{detail.label}</span>
                        )}
                      </h3>
                      {nextIds.has(node.id) ? (
                        <span className="tree-next-unlock-pill self-start rounded-full px-2 py-0.5 text-[10px] font-bold">
                          次に解放
                        </span>
                      ) : null}
                      {/* 開く条件 (ロックの理由) はカードに書かない。説明文だけを出す。 */}
                      {detail.body.kind === "can-do" ? (
                        <p
                          className="line-clamp-3 text-xs leading-relaxed text-ink-3"
                          title={detail.body.text}
                        >
                          {detail.body.text}
                        </p>
                      ) : null}
                      {progress !== undefined ? (
                        <div className="mt-auto flex items-center gap-2">
                          <Progress value={progress} tone="brand" className="flex-1" />
                          <span
                            className={cn(
                              "inline-flex items-center gap-0.5 text-[10.5px] tabular-nums",
                              cleared ? "font-bold text-brand dark:text-[#c4b5fd]" : "text-ink-3",
                            )}
                          >
                            {cleared ? (
                              <>
                                <Check size={11} strokeWidth={3} aria-hidden="true" />
                                完了
                              </>
                            ) : (
                              `${progress}%`
                            )}
                          </span>
                        </div>
                      ) : null}
                    </article>
                  );
                })}
                {lane.moreCount > 0 ? (
                  // 続きがあることは、点線のカード 1 枚だけで示す (数は見せない)。
                  <div
                    aria-hidden="true"
                    className={cn(
                      CARD_SIZE_CLASS,
                      "flex flex-col gap-2 border-dashed border-ink-3/50 bg-card/50 opacity-70",
                    )}
                  >
                    <div className="h-7 w-7 rounded-full bg-ink-3/45" />
                    <div className="h-2 w-24 rounded bg-ink-3/45" />
                    <div className="h-2 w-16 rounded bg-ink-3/45" />
                  </div>
                ) : null}
                {lane.moreCount > 0 ? (
                  <span className="sr-only">この先にもステージがあります</span>
                ) : null}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
