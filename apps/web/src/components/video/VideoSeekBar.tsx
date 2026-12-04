import type { CommentMarker } from "@stella/shared/lessons/comments";
import { useMemo } from "react";
import { cn } from "@/lib/utils";
import {
  clusterMarkers,
  formatSeekValue,
  formatVideoTime,
  timeAtPointer,
} from "@/lib/video-player";

export function VideoSeekBar({
  currentTime,
  duration,
  onSeek,
  markers,
  onMarkerSelect,
}: {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  markers?: readonly CommentMarker[];
  onMarkerSelect?: (threadId: string) => void;
}) {
  const position = Math.min(currentTime, duration);
  const percent = duration > 0 ? (position / duration) * 100 : 0;
  const clusters = useMemo(
    () => (markers ? clusterMarkers(markers, duration) : []),
    [markers, duration],
  );

  const seekAtPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    onSeek(timeAtPointer(event.clientX, event.currentTarget.getBoundingClientRect(), duration));
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    let time: number;
    switch (event.key) {
      case "ArrowLeft":
        time = position - 5;
        break;
      case "ArrowRight":
        time = position + 5;
        break;
      case "Home":
        time = 0;
        break;
      case "End":
        time = duration;
        break;
      default:
        return;
    }
    event.preventDefault();
    if (duration > 0) onSeek(Math.max(0, Math.min(duration, time)));
  };

  return (
    <div className="relative">
      <div
        role="slider"
        tabIndex={0}
        aria-label="再生位置"
        aria-valuemin={0}
        aria-valuemax={Math.floor(duration)}
        aria-valuenow={Math.floor(position)}
        aria-valuetext={formatSeekValue(position, duration)}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => {
          if (event.button !== 0 || !event.isPrimary || duration <= 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          seekAtPointer(event);
        }}
        onPointerMove={(event) => {
          if (
            event.isPrimary &&
            duration > 0 &&
            event.currentTarget.hasPointerCapture(event.pointerId)
          ) {
            seekAtPointer(event);
          }
        }}
        className="flex h-6 w-full touch-none cursor-pointer select-none items-center rounded focus-visible:outline-2 focus-visible:outline-white"
      >
        <div className="pointer-events-none relative h-1 w-full rounded-full bg-white/35">
          <div className="h-full rounded-full bg-white" style={{ width: `${percent}%` }} />
          <div
            className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
            style={{ left: `${percent}%` }}
          />
        </div>
      </div>
      {clusters.map((cluster) => {
        const at = `${(cluster.positionSec / duration) * 100}%`;
        const time = formatVideoTime(cluster.positionSec);
        return (
          <div key={cluster.ids[0]} className="group/marker pointer-events-none absolute inset-0">
            <button
              type="button"
              aria-label={`${time} のコメント ${cluster.count}件`}
              className="pointer-events-auto absolute top-0 grid size-6 -translate-x-1/2 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-white"
              style={{ left: at }}
              onClick={() => {
                onSeek(cluster.positionSec);
                onMarkerSelect?.(cluster.ids[0]);
              }}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "grid place-items-center rounded-full border-2 border-violet-950 bg-(--sf-rose) text-[10px] font-bold leading-none text-violet-950",
                  cluster.count === 1 ? "size-3" : "h-5 min-w-5 px-0.5",
                  cluster.resolved && "opacity-60",
                )}
              >
                {cluster.count > 1 ? cluster.count : null}
              </span>
            </button>
            <div
              className="invisible absolute bottom-full z-10 mb-1 w-48 max-w-full -translate-x-1/2 rounded-md border border-violet-300 bg-zinc-950 px-2 py-1 text-xs text-white shadow-md group-focus-within/marker:visible group-hover/marker:visible"
              style={{ left: `clamp(min(6rem, 50%), ${at}, max(calc(100% - 6rem), 50%))` }}
            >
              <div className="truncate font-semibold">
                {time} {cluster.authorName}
              </div>
              <div className="truncate">{cluster.excerpt}</div>
              {cluster.count > 1 ? <div>ほか {cluster.count - 1} 件</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
