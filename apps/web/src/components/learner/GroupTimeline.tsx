import { GROUP_REACTION_EMOJIS } from "@stella/shared/groups/reactions";
import type { GroupTimeline as Timeline, GroupTimelineEvent } from "@stella/shared/groups/types";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";
import { UserAvatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FadeMore, MoreButton } from "@/components/ui/fade-more";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SkeletonRows } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ApiClientError } from "@/lib/api-client";
import {
  groupTimelineByDate,
  applyTimelinePage,
  timelineDateHeading,
  timelineEventText,
} from "@/lib/group-timeline";
import {
  addGroupReaction,
  getGroupTimeline,
  removeGroupReaction,
  revokeGroupReflection,
} from "@/lib/groups-api";
import { cn } from "@/lib/utils";

type Reactions = GroupTimelineEvent["reactions"];
type SaveEventUpdate = () => Promise<Partial<Pick<GroupTimelineEvent, "reactions" | "reflection">>>;

export function GroupTimeline({
  groupId,
  showHeading = true,
}: {
  groupId: string;
  showHeading?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const [timeline, setTimeline] = useState<Timeline | null>(null);
  const [error, setError] = useState<"unavailable" | "load-failed" | null>(null);
  const [loading, setLoading] = useState<"page" | "refresh" | null>("page");
  const request = useRef<AbortController | null>(null);
  const mutations = useRef({ pending: 0, version: 0 });

  const loadTimeline = useCallback(
    async (cursor?: string, mode: "page" | "refresh" = "page") => {
      const refreshing = mode === "refresh";
      if (request.current || (refreshing && mutations.current.pending > 0)) return;
      const mutationVersion = mutations.current.version;
      const controller = new AbortController();
      request.current = controller;
      setLoading(mode);
      if (!refreshing) setError(null);
      try {
        const page = await getGroupTimeline(groupId, cursor, controller.signal);
        if (controller.signal.aborted) return;
        // 取得中に書き込みが始まった場合、この応答は書き込み前の行を含みうる。
        if (refreshing && mutations.current.version !== mutationVersion) return;
        setError(null);
        setTimeline((previous) => applyTimelinePage(previous, page, cursor));
      } catch (err) {
        if (controller.signal.aborted) return;
        const status = err instanceof ApiClientError ? err.status : undefined;
        if (status === 401 || status === 403 || status === 404) {
          setTimeline(null);
          setError("unavailable");
        } else if (!refreshing) {
          setError("load-failed");
        }
      } finally {
        if (!controller.signal.aborted) {
          request.current = null;
          setLoading(null);
        }
      }
    },
    [groupId],
  );

  useEffect(() => {
    void loadTimeline();
    const refresh = () => void loadTimeline(undefined, "refresh");
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("focus", refresh);
      request.current?.abort();
      request.current = null;
    };
  }, [loadTimeline]);

  async function updateEvent(key: string, save: SaveEventUpdate) {
    mutations.current.pending += 1;
    mutations.current.version += 1;
    try {
      const changes = await save();
      setTimeline(
        (previous) =>
          previous && {
            ...previous,
            events: previous.events.map((event) =>
              event.key === key ? { ...event, ...changes } : event,
            ),
          },
      );
    } finally {
      mutations.current.pending -= 1;
    }
  }

  const events = timeline?.events ?? [];
  const canExpand = events.length > 10;
  const visibleEvents = expanded ? events : events.slice(0, 10);
  const nextCursor = timeline?.nextCursor;
  const now = Date.now();
  const DateHeading = showHeading ? "h3" : "h2";
  return (
    <section aria-label={showHeading ? "タイムライン" : undefined} className="min-w-0 space-y-4">
      {showHeading && <h2 className="text-lg font-semibold">タイムライン</h2>}
      {timeline ? (
        <FadeMore
          className="space-y-4"
          expanded={expanded}
          moreLabel={canExpand ? "もっと見る" : undefined}
          onToggle={() => setExpanded((value) => !value)}
        >
          {events.length === 0 && <p className="text-sm text-ink-3">まだ節目はありません</p>}
          <TooltipProvider>
            {groupTimelineByDate(visibleEvents).map(([date, events]) => (
              <div key={date} className="space-y-2">
                <DateHeading className="text-sm font-semibold text-ink-3">
                  <time dateTime={date}>{timelineDateHeading(date, now)}</time>
                </DateHeading>
                <ul className="space-y-2">
                  {events.map((event) => (
                    <TimelineRow
                      key={event.key}
                      groupId={groupId}
                      event={event}
                      onUpdate={(save) => updateEvent(event.key, save)}
                    />
                  ))}
                </ul>
              </div>
            ))}
          </TooltipProvider>
          {loading === "page" && <SkeletonRows rows={1} />}
          {nextCursor && (expanded || !canExpand) && (
            <MoreButton disabled={loading !== null} onClick={() => void loadTimeline(nextCursor)}>
              もっと見る
            </MoreButton>
          )}
        </FadeMore>
      ) : (
        loading === "page" && <SkeletonRows rows={3} />
      )}
      {error && (
        <div className="flex flex-wrap items-center gap-3">
          <p role="alert">
            {error === "unavailable"
              ? "このグループは表示できません"
              : "タイムラインを読み込めませんでした"}
          </p>
          {error === "load-failed" && !timeline && (
            <Button
              type="button"
              variant="outline"
              className="min-h-11"
              onClick={() => void loadTimeline()}
            >
              再読み込み
            </Button>
          )}
        </div>
      )}
    </section>
  );
}

const chipClass =
  "inline-flex min-h-8 min-w-8 items-center justify-center gap-1 rounded-full border border-border bg-sunken px-2 text-sm focus-visible:outline-2 focus-visible:outline-brand aria-disabled:opacity-70";

function TimelineRow({
  groupId,
  event,
  onUpdate,
}: {
  groupId: string;
  event: GroupTimelineEvent;
  onUpdate: (save: SaveEventUpdate) => Promise<void>;
}) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const pending = useRef(false);
  const isGoal = event.kind === "goal_achieved";
  const isMe = event.member?.isMe ?? false;
  const showsReactions = event.member !== null && !isGoal;
  const canReact = showsReactions && !isMe;

  async function toggleReaction(emoji: string) {
    if (!canReact || pending.current) return;
    pending.current = true;
    setSending(true);
    setPickerOpen(false);
    const mine = event.reactions.some((reaction) => reaction.emoji === emoji && reaction.mine);
    try {
      const send = mine ? removeGroupReaction : addGroupReaction;
      await onUpdate(() => send(groupId, event.key, emoji));
    } catch (error) {
      const status = error instanceof ApiClientError ? error.status : undefined;
      if (status === 409) toast.error("1 つの節目に押せるスタンプは 10 種類までです");
      else if (status === 404) toast.error("この節目は表示できなくなりました");
      else toast.error("スタンプを更新できませんでした");
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return (
    <li
      className={cn(
        "rounded-xl border px-3 py-3",
        isGoal
          ? "border-success bg-success-soft font-semibold text-success"
          : "border-border bg-card",
      )}
    >
      <div className="flex items-center gap-2">
        {event.member && (
          <UserAvatar
            src={event.member.avatarUrl}
            size="sm"
            fallback={Array.from(event.member.name).slice(0, 2).join("")}
          />
        )}
        <p className="min-w-0 text-sm [overflow-wrap:anywhere]">{timelineEventText(event)}</p>
      </div>
      {event.kind === "task_pass" && event.reflection && (
        <TimelineReflection
          text={event.reflection}
          onRevoke={
            isMe
              ? () =>
                  onUpdate(async () => {
                    await revokeGroupReflection(groupId, event.key);
                    return { reflection: null };
                  })
              : undefined
          }
        />
      )}
      {showsReactions && (canReact || event.reactions.length > 0) && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {event.reactions.map((reaction) => (
            <ReactionChip
              key={reaction.emoji}
              reaction={reaction}
              readOnly={isMe}
              sending={sending}
              onToggle={() => void toggleReaction(reaction.emoji)}
            />
          ))}
          {canReact && (
            <Popover
              open={pickerOpen}
              onOpenChange={(open) => setPickerOpen(open && !pending.current)}
            >
              <PopoverTrigger asChild>
                <button
                  type="button"
                  aria-label="スタンプを押す"
                  aria-disabled={sending}
                  className={cn(chipClass, "hover:border-brand")}
                >
                  ＋
                </button>
              </PopoverTrigger>
              <PopoverContent
                aria-label="スタンプを選ぶ"
                align="start"
                className="grid w-60 max-w-[calc(100vw-1rem)] grid-cols-5 gap-1 p-2"
              >
                {GROUP_REACTION_EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    aria-pressed={event.reactions.some(
                      (reaction) => reaction.emoji === emoji && reaction.mine,
                    )}
                    className="min-h-9 rounded-md text-lg hover:bg-sunken focus-visible:outline-2 focus-visible:outline-brand aria-pressed:bg-brand-soft"
                    onClick={() => void toggleReaction(emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </PopoverContent>
            </Popover>
          )}
        </div>
      )}
    </li>
  );
}

function TimelineReflection({ text, onRevoke }: { text: string; onRevoke?: () => Promise<void> }) {
  const id = useId();
  const quote = useRef<HTMLQuoteElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [long, setLong] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [revoking, setRevoking] = useState(false);

  useEffect(() => {
    const element = quote.current;
    if (!element || !text) return;
    const measure = () => {
      const lineHeight = Number.parseFloat(getComputedStyle(element).lineHeight);
      setLong(element.scrollHeight > Math.ceil(lineHeight * 6));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, [text]);

  async function revoke() {
    if (!onRevoke || revoking) return;
    setRevoking(true);
    try {
      await onRevoke();
      setConfirmOpen(false);
    } catch {
      toast.error("振り返りの共有を取り消せませんでした");
    } finally {
      setRevoking(false);
    }
  }

  return (
    <div className="mt-2">
      <blockquote
        id={id}
        ref={quote}
        className={cn(
          "border-l-2 border-border pl-3 text-sm leading-6 text-ink-2 whitespace-pre-wrap [overflow-wrap:anywhere]",
          !expanded && "line-clamp-6",
        )}
      >
        {text}
      </blockquote>
      {(long || expanded || onRevoke) && (
        <div className="flex flex-wrap gap-x-2">
          {(long || expanded) && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              aria-controls={id}
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? "閉じる" : "続きを読む"}
            </Button>
          )}
          {onRevoke && (
            <Dialog
              open={confirmOpen}
              onOpenChange={(open) => {
                if (!revoking) setConfirmOpen(open);
              }}
            >
              <DialogTrigger asChild>
                <Button type="button" variant="ghost" size="sm">
                  共有をやめる
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md overflow-y-auto">
                <DialogHeader className="pr-12">
                  <DialogTitle>この振り返りをグループに共有するのをやめますか？</DialogTitle>
                  <DialogDescription>すべてのグループで表示されなくなります</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button
                    type="button"
                    className="min-h-11"
                    variant="outline"
                    disabled={revoking}
                    onClick={() => setConfirmOpen(false)}
                  >
                    キャンセル
                  </Button>
                  <Button
                    type="button"
                    className="min-h-11"
                    variant="destructive"
                    disabled={revoking}
                    onClick={() => void revoke()}
                  >
                    共有をやめる
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>
      )}
    </div>
  );
}

function ReactionChip({
  reaction,
  readOnly,
  sending,
  onToggle,
}: {
  reaction: Reactions[number];
  readOnly: boolean;
  sending: boolean;
  onToggle: () => void;
}) {
  const [open, setOpen] = useState(false);
  const pressTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touch = useRef(false);
  const longPressed = useRef(false);
  useEffect(() => () => clearTimeout(pressTimer.current), []);
  const reactorOccurrences = new Map<string, number>();

  return (
    <Tooltip open={open} onOpenChange={setOpen}>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-pressed={reaction.mine}
          aria-disabled={readOnly || sending}
          className={cn(
            chipClass,
            readOnly ? "aria-disabled:opacity-100" : "hover:border-brand",
            reaction.mine && "border-brand bg-brand-soft",
          )}
          onPointerDown={(event) => {
            clearTimeout(pressTimer.current);
            longPressed.current = false;
            touch.current = event.pointerType === "touch";
            if (!touch.current) return;
            pressTimer.current = setTimeout(() => {
              longPressed.current = true;
              setOpen(true);
            }, 500);
          }}
          onPointerUp={() => clearTimeout(pressTimer.current)}
          onPointerCancel={() => clearTimeout(pressTimer.current)}
          onPointerLeave={() => clearTimeout(pressTimer.current)}
          onContextMenu={(event) => {
            if (!touch.current) return;
            event.preventDefault();
            longPressed.current = true;
            setOpen(true);
          }}
          onClickCapture={(event) => {
            if (event.detail === 0 || !longPressed.current) return;
            event.stopPropagation();
            longPressed.current = false;
          }}
          onClick={() => {
            if (!readOnly && !sending) onToggle();
          }}
        >
          {reaction.emoji} {reaction.count}
        </button>
      </TooltipTrigger>
      <TooltipContent
        collisionPadding={8}
        className="max-h-[min(12rem,var(--radix-tooltip-content-available-height))] max-w-[min(16rem,calc(100vw-1rem))] overflow-y-auto overscroll-contain"
      >
        <ul className="space-y-1">
          {reaction.reactors.map(({ name, avatarUrl }) => {
            // 表示名と画像が同じ人もいるため、出現回数をキーに含める。
            const identity = JSON.stringify([name, avatarUrl]);
            const occurrence = (reactorOccurrences.get(identity) ?? 0) + 1;
            reactorOccurrences.set(identity, occurrence);
            return (
              <li key={`${identity}:${occurrence}`} className="flex items-center gap-2">
                <UserAvatar
                  src={avatarUrl}
                  size="sm"
                  fallback={Array.from(name).slice(0, 2).join("")}
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">{name}</span>
              </li>
            );
          })}
        </ul>
      </TooltipContent>
    </Tooltip>
  );
}
