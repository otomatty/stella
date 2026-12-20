import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import type { GroupPeerProgress } from "@stella/shared/groups/types";
import { AccessDeniedScreen } from "@/components/common/AccessDeniedScreen";
import { GroupTimeline } from "@/components/learner/GroupTimeline";
import { GroupWeeklyGoal } from "@/components/learner/GroupWeeklyGoal";
import { useAppShell } from "@/components/shell/app-shell-context";
import { RoleGuard } from "@/components/shell/RoleGuard";
import { UserAvatar } from "@/components/ui/avatar";
import { FadeMore } from "@/components/ui/fade-more";
import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { useRefreshOnReturn } from "@/hooks/useRefreshOnReturn";
import { ApiClientError } from "@/lib/api-client";
import {
  collapsedPeerMembers,
  peerHiddenBubble,
  peerNow,
  peerStageBubble,
  peerStageShortLabels,
  recentTier,
  stripSharedTitlePrefix,
  type PeerNow,
} from "@/lib/group-peers";
import { getGroupPeers } from "@/lib/groups-api";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/groups/$groupId")({
  component: GroupProgressPage,
});

const groupSections = [
  { id: "group-progress", label: "進捗" },
  { id: "group-timeline", label: "タイムライン" },
] as const;

const sectionScrollMargin =
  "scroll-mt-[calc(var(--shell-header-height)+var(--group-header-height,0px)+1rem)]";

function GroupProgressPage() {
  const { groupId } = Route.useParams();
  const { backendEnabled, currentUserId, myGroups, role } = useAppShell();
  const page = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLElement>(null);
  const [timelineSection, setTimelineSection] = useState<HTMLDivElement | null>(null);
  const [activeSection, setActiveSection] =
    useState<(typeof groupSections)[number]["id"]>("group-progress");
  const group =
    myGroups.status === "ready" ? myGroups.groups.find((group) => group.id === groupId) : undefined;
  const showBackLink = !(myGroups.status === "ready" && myGroups.groups.length === 1);
  const unavailable = !backendEnabled || currentUserId === null || role !== "learner";
  const showSharedSections = !unavailable && group?.shareProgress && group.shareActivity;
  const loadingGroup = !unavailable && myGroups.status === "loading";

  useEffect(() => {
    if (!showSharedSections || !timelineSection) return;
    const pageElement = page.current;
    const heading = header.current;
    const progressSection = progress.current;
    if (!pageElement || !heading || !progressSection) return;

    const updateActiveSection = () => {
      const timelineTop = timelineSection.getBoundingClientRect().top;
      const headerBottom = heading.getBoundingClientRect().bottom;
      const scroller = document.scrollingElement;
      const atBottom =
        scroller &&
        scroller.scrollTop > 0 &&
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
      const scrollMargin = Number.parseFloat(getComputedStyle(timelineSection).scrollMarginTop);
      const seesTimeline =
        timelineTop <= Math.max(headerBottom, scrollMargin) + 1 ||
        (atBottom &&
          progressSection.getBoundingClientRect().top < headerBottom &&
          timelineTop < window.innerHeight);
      setActiveSection(seesTimeline ? "group-timeline" : "group-progress");
    };
    const measure = () => {
      pageElement.style.setProperty("--group-header-height", `${heading.offsetHeight}px`);
      updateActiveSection();
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(pageElement);
    observer.observe(heading);
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, [showSharedSections, timelineSection]);

  if (role === "admin") return <AccessDeniedScreen allow={["learner"]} />;

  return (
    <RoleGuard allow={["learner"]}>
      <div ref={page} className="mx-auto min-w-0 max-w-6xl space-y-5">
        {showBackLink && (
          <Link
            to="/groups"
            className="inline-flex min-h-11 items-center text-sm text-brand underline"
          >
            グループ一覧に戻る
          </Link>
        )}
        <header
          ref={header}
          className="sticky top-[var(--shell-header-height)] z-5 border-b border-border bg-background/90 pt-2 backdrop-blur"
        >
          {loadingGroup ? (
            <div className="pb-2">
              <h1 className="sr-only">グループ</h1>
              <div className="flex h-8 items-center" aria-hidden="true">
                <Skeleton className="h-6 w-48 max-w-full" />
              </div>
            </div>
          ) : (
            <h1 className="min-w-0 break-words pb-2 text-2xl font-bold">
              {group?.name ?? "グループ"}
            </h1>
          )}
          {showSharedSections && (
            <nav aria-label="このページの中" className="flex flex-wrap gap-x-5">
              {groupSections.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  aria-current={activeSection === id ? "location" : undefined}
                  className="inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-medium text-ink-3 hover:text-ink-2 aria-[current=location]:border-brand aria-[current=location]:text-ink"
                  onClick={() => setActiveSection(id)}
                >
                  {label}
                </a>
              ))}
            </nav>
          )}
        </header>
        {!unavailable && group ? (
          <div className="space-y-6" key={JSON.stringify([currentUserId, groupId])}>
            {(group.shareProgress || group.shareActivity) && <GroupWeeklyGoal groupId={groupId} />}
            {showSharedSections ? (
              <>
                <section
                  id="group-progress"
                  ref={progress}
                  aria-labelledby="group-progress-heading"
                  className={cn(sectionScrollMargin, "space-y-3")}
                >
                  <h2 id="group-progress-heading" className="text-lg font-semibold">
                    仲間の進捗
                  </h2>
                  <GroupProgress groupId={groupId} />
                </section>
                <div
                  id="group-timeline"
                  ref={setTimelineSection}
                  className={cn(sectionScrollMargin, "border-t border-border pt-6")}
                >
                  <GroupTimeline groupId={groupId} />
                </div>
              </>
            ) : group.shareProgress ? (
              <section className="space-y-3" aria-label="仲間の進捗">
                <GroupProgress groupId={groupId} />
              </section>
            ) : group.shareActivity ? (
              <GroupTimeline groupId={groupId} />
            ) : null}
          </div>
        ) : loadingGroup ? (
          <GroupPageSkeleton />
        ) : (
          <p role="alert">
            {!unavailable && myGroups.status === "error" && !myGroups.accessDenied
              ? "グループを読み込めませんでした"
              : "このグループは表示できません"}
          </p>
        )}
      </div>
    </RoleGuard>
  );
}

type PeerResult = { data: GroupPeerProgress } | { error: string };

function GroupProgress({ groupId }: { groupId: string }) {
  const [result, setResult] = useState<PeerResult | null>(null);
  const refresh = useRef<() => void>(() => undefined);
  useEffect(() => {
    let request: AbortController | undefined;
    const load = () => {
      request?.abort();
      const controller = new AbortController();
      request = controller;
      const { signal } = controller;
      void getGroupPeers(groupId, signal).then(
        (data) => {
          if (!signal.aborted) setResult({ data });
        },
        (error: unknown) => {
          if (signal.aborted) return;
          const status = error instanceof ApiClientError ? error.status : undefined;
          setResult({
            error:
              status === 401 || status === 403 || status === 404
                ? "このグループは表示できません"
                : "仲間の進捗を読み込めませんでした",
          });
        },
      );
    };
    refresh.current = load;
    load();
    return () => {
      request?.abort();
      refresh.current = () => undefined;
    };
  }, [groupId]);
  useRefreshOnReturn(() => refresh.current());

  if (!result) return <PeerBandsSkeleton />;
  if ("error" in result) return <p role="alert">{result.error}</p>;
  return <PeerBands progress={result.data} />;
}

function PeerBandsSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">仲間の進捗を読み込んでいます</span>
      <PeerBandsPlaceholder />
    </div>
  );
}

function PeerBandsPlaceholder() {
  const segments = ["1", "2", "3", "4", "5", "6", "7", "8"];

  return (
    <div className="space-y-4" aria-hidden="true">
      <div className="overflow-x-auto p-1">
        <div className="min-w-[239px] space-y-2 sm:min-w-[670px]">
          <div className="grid h-4 items-center border border-transparent px-3 sm:grid-cols-[200px_200px_minmax(0,1fr)] sm:gap-3">
            <Skeleton className="hidden h-3 w-12 sm:block" />
            <Skeleton className="hidden h-3 w-8 sm:block" />
            <div className="flex gap-[3px] sm:gap-1">
              {segments.map((key) => (
                <div key={key} className="flex min-w-[24px] flex-1 justify-center">
                  <Skeleton className="h-2.5 w-4" />
                </div>
              ))}
            </div>
          </div>
          {["first", "second", "third", "fourth"].map((key) => (
            <div key={key} className="rounded-xl border border-border bg-card">
              <div className="grid grid-cols-1 items-center gap-2 px-3 py-2 sm:grid-cols-[200px_200px_minmax(0,1fr)] sm:gap-3 sm:py-3">
                <div className="flex h-6 min-w-0 items-center justify-between gap-2 sm:justify-start">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-12 sm:hidden" />
                </div>
                <div className="hidden sm:block">
                  <div className="flex h-5 items-center">
                    <Skeleton className="h-3.5 w-28" />
                  </div>
                </div>
                <div className="flex gap-[3px] sm:gap-1">
                  {segments.map((key) => (
                    <div
                      key={key}
                      className="flex min-h-[24px] min-w-[24px] flex-[1_1_0%] items-center"
                    >
                      <Skeleton className="h-3.5 w-full rounded-[4px] sm:h-5" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 w-14" />
        <Skeleton className="h-3 w-14" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}

interface DisplayStage {
  id: string;
  title: string;
  short: string;
  percent: number;
  percentDayAgo: number;
  cleared: boolean;
}

/** 「その先」の段の長さ。通常の段の何倍か。 */
const HIDDEN_SEGMENT_RATIO = 0.5;

/** 先に進んでいる人の「その先」の段。塗りつぶさず右へ薄くする。 */
const AHEAD_FADE: CSSProperties = {
  backgroundImage: "linear-gradient(to right, var(--brand), transparent)",
};

/**
 * 先に進んでいる人の「いま」。見えないステージの題名は API から来ないので、
 * ステージ名と同じ見た目でこの言葉を出す。
 */
const AHEAD_LABEL = "まだ開いていないステージ";

const HATCH: CSSProperties = {
  backgroundColor: "var(--bg-muted)",
  backgroundImage:
    "repeating-linear-gradient(-45deg, transparent, transparent 3px, var(--line-strong) 3px, var(--line-strong) 4px)",
};

function PeerBands({ progress }: { progress: GroupPeerProgress }) {
  const [expanded, setExpanded] = useState(false);
  const { visible, hiddenCount } = collapsedPeerMembers(progress.members);
  const showsRecent = progress.showsRecent;
  const gridColumns = showsRecent
    ? "sm:grid-cols-[200px_200px_76px_minmax(0,1fr)]"
    : "sm:grid-cols-[200px_200px_minmax(0,1fr)]";
  const titles = progress.stages.map((stage) => stage.title);
  const displayTitles = stripSharedTitlePrefix(titles);
  const shorts = peerStageShortLabels(titles);
  const stages = progress.stages.map((stage, index) => ({
    id: stage.id,
    title: displayTitles[index] ?? stage.title,
    short: shorts[index] ?? String(index + 1),
  }));
  const occurrences = new Map<string, number>();
  const hasHiddenStages = progress.hasHiddenStages;
  const segmentCount = stages.length + Number(hasHiddenStages);
  const segmentsWidth = 24 * stages.length + (hasHiddenStages ? 16 : 0);
  return (
    <div className="space-y-4">
      <FadeMore
        expanded={expanded}
        moreLabel={hiddenCount > 0 ? `もっと見る（ほか ${hiddenCount} 人）` : undefined}
        onToggle={() => setExpanded((value) => !value)}
      >
        <div className="overflow-x-auto p-1 [container-type:inline-size]">
          <div
            className={cn(
              "min-w-[calc(var(--band-width)+26px)] space-y-2 [--band-gap:3px] sm:[--band-gap:4px]",
              showsRecent
                ? "sm:min-w-[calc(var(--band-width)+538px)]"
                : "sm:min-w-[calc(var(--band-width)+450px)]",
            )}
            style={
              {
                "--band-width": `calc(${segmentsWidth}px + ${Math.max(0, segmentCount - 1)} * var(--band-gap))`,
              } as CSSProperties
            }
          >
            <div
              className={cn(
                "grid items-end border border-transparent px-3 text-xs text-ink-3 sm:gap-3",
                gridColumns,
              )}
            >
              <div className="hidden sm:block">メンバー</div>
              <div className="hidden sm:block">いま</div>
              {showsRecent && <div className="hidden sm:block">24時間</div>}
              <BandLabels stages={stages} hasHiddenStages={hasHiddenStages} />
            </div>
            <ul className="space-y-2">
              {(expanded ? progress.members : visible).map((member) => {
                const occurrence = (occurrences.get(member.name) ?? 0) + 1;
                occurrences.set(member.name, occurrence);
                const byId = new Map(member.stages.map((stage) => [stage.id, stage]));
                const snapshots: DisplayStage[] = stages.map((stage) => {
                  const row = byId.get(stage.id);
                  return {
                    ...stage,
                    percent: row?.percent ?? 0,
                    percentDayAgo: row?.percentDayAgo ?? row?.percent ?? 0,
                    cleared: row?.cleared ?? false,
                  };
                });
                const now = peerNow(snapshots, member.ahead, hasHiddenStages);
                const tier = showsRecent ? recentTier(member.recent) : 0;
                return (
                  <li
                    key={JSON.stringify([member.name, occurrence])}
                    className={cn(
                      "rounded-xl border border-border",
                      member.isMe ? "bg-brand-soft" : "bg-card",
                      tier === 2 && "border-recent",
                      tier === 3 && "peer-recent-card-glow relative isolate",
                    )}
                  >
                    {tier === 3 ? (
                      <span className="peer-recent-card-glow-ring" aria-hidden="true" />
                    ) : null}
                    <div
                      className={cn(
                        "grid grid-cols-1 items-center gap-2 px-3 py-2 sm:gap-3 sm:py-3",
                        gridColumns,
                        tier === 3 && "relative",
                      )}
                    >
                      <div className="flex min-w-0 items-center justify-between gap-2 max-sm:sticky max-sm:left-[17px] max-sm:max-w-[calc(100cqw-26px)] sm:justify-start">
                        <div className="flex min-w-0 items-center gap-2">
                          <UserAvatar
                            src={member.avatarUrl}
                            size="sm"
                            fallback={Array.from(member.name).slice(0, 2).join("")}
                          />
                          <span className="truncate font-medium">{member.name}</span>
                        </div>
                        <div className="flex max-w-[65%] min-w-0 items-center gap-2 text-xs sm:hidden">
                          <NowText now={now} />
                          {showsRecent && <RecentCount recent={member.recent} />}
                        </div>
                      </div>
                      <div className="hidden min-w-0 sm:block">
                        <NowLines now={now} />
                      </div>
                      {showsRecent && (
                        <div className="hidden text-sm sm:block">
                          <RecentCount recent={member.recent} />
                        </div>
                      )}
                      <Band
                        stages={snapshots}
                        ahead={member.ahead}
                        hasHiddenStages={hasHiddenStages}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </FadeMore>
      <PeerLegend hasHiddenStages={hasHiddenStages} showsRecent={showsRecent} />
    </div>
  );
}

function RecentCount({ recent }: { recent: GroupPeerProgress["members"][number]["recent"] }) {
  if (!recent) {
    return (
      <span role="img" aria-label="非公開" title="非公開" className="shrink-0 text-ink-3">
        —
      </span>
    );
  }
  const total = recent.lessons + recent.problems + recent.tasks;
  if (total === 0) {
    return (
      <span role="img" aria-label="直近24時間に 0 件" className="shrink-0 text-ink-3">
        —
      </span>
    );
  }
  const breakdown = [
    recent.lessons > 0 ? `レッスン ${recent.lessons}` : "",
    recent.problems > 0 ? `問題 ${recent.problems}` : "",
    recent.tasks > 0 ? `課題 ${recent.tasks}` : "",
  ]
    .filter(Boolean)
    .join("・");
  const tier = recentTier(recent);
  return (
    <span
      role="img"
      aria-label={`直近24時間に ${total} 件 (${breakdown})`}
      title={breakdown}
      className={cn(
        "shrink-0 whitespace-nowrap font-bold tabular-nums",
        tier === 0 && "text-recent",
        tier === 1 && "peer-recent-badge peer-recent-badge-outline",
        tier === 2 && "peer-recent-badge peer-recent-badge-fill",
        tier === 3 && "peer-recent-badge peer-recent-badge-gold",
      )}
    >
      +{total} <span className="text-[10px] font-medium">件</span>
    </span>
  );
}

function NowLines({ now }: { now: PeerNow }) {
  return (
    <div className="min-w-0 text-[13px]">
      <NowText now={now} />
    </div>
  );
}

function NowText({ now }: { now: PeerNow }) {
  if (now.kind === "stage") return <p className="truncate text-ink">{now.title}</p>;
  if (now.kind === "ahead") return <p className="truncate text-ink">{AHEAD_LABEL}</p>;
  if (now.kind === "done") return <p className="truncate text-success">{now.label}</p>;
  return null;
}

function BandLabels({
  stages,
  hasHiddenStages,
}: {
  stages: { id: string; short: string }[];
  hasHiddenStages: boolean;
}) {
  if (stages.length === 0 && !hasHiddenStages) return null;
  return (
    <div className="flex min-w-0 gap-[var(--band-gap)]" aria-hidden="true">
      {stages.map((stage) => (
        <div
          key={stage.id}
          className="min-w-[24px] flex-[1_1_0%] truncate text-center text-[10px] text-ink-3 sm:text-[11px]"
        >
          {stage.short}
        </div>
      ))}
      {hasHiddenStages ? (
        <div
          className="min-w-[16px] truncate text-center text-[10px] text-ink-3 sm:text-[11px]"
          style={{ flex: `${HIDDEN_SEGMENT_RATIO} 1 0%` }}
        >
          ››
        </div>
      ) : null}
    </div>
  );
}

function Band({
  stages,
  ahead,
  hasHiddenStages,
}: {
  stages: DisplayStage[];
  ahead: boolean;
  hasHiddenStages: boolean;
}) {
  if (stages.length === 0 && !hasHiddenStages) return null;
  return (
    <div className="flex min-w-0 gap-[var(--band-gap)]">
      {stages.map((stage) => (
        <SegmentButton
          key={stage.id}
          label={peerStageBubble(stage)}
          kind={stage.cleared ? "cleared" : stage.percent > 0 ? "progress" : "idle"}
          percent={stage.percent}
          percentDayAgo={stage.percentDayAgo}
        />
      ))}
      {hasHiddenStages ? (
        <SegmentButton label={peerHiddenBubble(ahead)} kind={ahead ? "ahead" : "hidden"} wide />
      ) : null}
    </div>
  );
}

function SegmentButton({
  label,
  kind,
  percent = 0,
  percentDayAgo = percent,
  wide = false,
}: {
  label: string;
  kind: "cleared" | "progress" | "idle" | "hidden" | "ahead";
  percent?: number;
  percentDayAgo?: number;
  wide?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const touch = useRef(false);
  const button = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const openOnPointerEnter = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeOnPointerLeave = (event: PointerEvent) => {
    if (event.pointerType === "touch" || button.current?.matches(":focus-visible")) return;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 180);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <button
          ref={button}
          type="button"
          aria-label={label}
          aria-expanded={open}
          className={cn(
            "flex min-h-[24px] items-center justify-center rounded-[4px] focus-visible:outline-2 focus-visible:outline-brand",
            wide ? "min-w-[16px]" : "min-w-[24px] flex-[1_1_0%]",
          )}
          style={wide ? { flex: `${HIDDEN_SEGMENT_RATIO} 1 0%` } : undefined}
          onPointerDown={(event) => {
            touch.current = event.pointerType === "touch";
            if (touch.current) clearTimeout(closeTimer.current);
          }}
          onPointerEnter={openOnPointerEnter}
          onPointerLeave={closeOnPointerLeave}
          onFocus={() => {
            if (!touch.current) {
              clearTimeout(closeTimer.current);
              setOpen(true);
            }
          }}
          onBlur={() => {
            setOpen(false);
            touch.current = false;
          }}
          onClick={() => {
            if (touch.current) setOpen((value) => !value);
            touch.current = false;
          }}
        >
          <span
            aria-hidden="true"
            className={cn(
              "relative flex h-3.5 w-full items-center justify-center overflow-hidden rounded-[4px] sm:h-5",
              kind === "cleared" && "bg-success",
              kind === "progress" && "bg-brand-soft",
              kind === "idle" && "border border-border bg-card",
            )}
            style={kind === "hidden" ? HATCH : kind === "ahead" ? AHEAD_FADE : undefined}
          >
            {kind === "progress" ? (
              <span
                className="absolute inset-y-0 left-0 bg-brand"
                style={{ width: `${Math.min(percentDayAgo, percent)}%` }}
              />
            ) : null}
            {percent > percentDayAgo && (
              <span
                className="absolute inset-y-0 bg-recent"
                style={{ left: `${percentDayAgo}%`, width: `${percent - percentDayAgo}%` }}
              />
            )}
          </span>
        </button>
      </PopoverAnchor>
      <PopoverContent
        side="top"
        sideOffset={0}
        className="w-auto max-w-48 px-2 py-1 text-center text-xs shadow-md"
        onPointerEnter={openOnPointerEnter}
        onPointerLeave={closeOnPointerLeave}
        onInteractOutside={(event) => {
          if (event.target instanceof Node && button.current?.contains(event.target)) {
            event.preventDefault();
          }
        }}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        {label}
      </PopoverContent>
    </Popover>
  );
}

function PeerLegend({
  hasHiddenStages,
  showsRecent,
}: {
  hasHiddenStages: boolean;
  showsRecent: boolean;
}) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-ink-2">
      <li className="flex items-center gap-1.5">
        <span className="h-3 w-5 rounded-[4px] bg-success" aria-hidden="true" />
        修了
      </li>
      <li className="flex items-center gap-1.5">
        <span
          className="relative h-3 w-5 overflow-hidden rounded-[4px] bg-brand-soft"
          aria-hidden="true"
        >
          <span className="absolute inset-y-0 left-0 w-1/2 bg-brand" />
        </span>
        受講中
      </li>
      {showsRecent && (
        <li className="flex items-center gap-1.5">
          <span
            className="relative h-3 w-5 overflow-hidden rounded-[4px] bg-brand-soft"
            aria-hidden="true"
          >
            <span className="absolute inset-y-0 left-0 w-1/4 bg-brand" />
            <span className="absolute inset-y-0 left-1/4 w-1/2 bg-recent" />
          </span>
          直近24時間の進み
        </li>
      )}
      <li className="flex items-center gap-1.5">
        <span className="h-3 w-5 rounded-[4px] border border-border bg-card" aria-hidden="true" />
        未着手
      </li>
      {hasHiddenStages ? (
        <>
          <li className="flex items-center gap-1.5">
            <span className="h-3 w-5 rounded-[4px]" style={HATCH} aria-hidden="true" />
            その先 (まだ開いていないステージ)
          </li>
          <li className="flex items-center gap-1.5">
            <span className="h-3 w-5 rounded-[4px]" style={AHEAD_FADE} aria-hidden="true" />
            先に進んでいます
          </li>
        </>
      ) : null}
    </ul>
  );
}

function GroupPageSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-live="polite" className="space-y-6">
      <span className="sr-only">グループを読み込んでいます</span>
      <section className="space-y-3 rounded-xl border border-border bg-card p-4" aria-hidden="true">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <div className="flex items-center gap-1 font-semibold">
            <h2>今週の目標: 課題の合格</h2>
            <Skeleton className="h-4 w-5" aria-hidden="true" />
            <span aria-hidden="true">件</span>
          </div>
          <Skeleton className="h-3 w-24" aria-hidden="true" />
        </div>
        <div className="flex h-6 items-center gap-3" aria-hidden="true">
          <Skeleton className="h-2 w-full rounded-full" />
          <Skeleton className="h-3.5 w-16 shrink-0" />
        </div>
      </section>

      <section className={cn(sectionScrollMargin, "space-y-3")} aria-hidden="true">
        <h2 className="text-lg font-semibold">仲間の進捗</h2>
        <PeerBandsPlaceholder />
      </section>
    </div>
  );
}
