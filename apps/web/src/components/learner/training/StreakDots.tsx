import { MASTERY_STREAK_DAYS } from "@stella/shared/srs/training";
import type { StreakDot } from "@/lib/training-view";
import { cn } from "@/lib/utils";

const SIZE = { sm: "size-2.5", md: "size-3", lg: "size-6" } as const;

/**
 * 連続正解の点 (●●○)。灯った点は別の日に正解した日、点線は今日解けば灯る点。
 * 3 つ灯ると「できた」になる。
 */
export function StreakDots({
  dots,
  size = "md",
  className,
}: {
  dots: readonly StreakDot[];
  size?: keyof typeof SIZE;
  className?: string;
}) {
  const lit = dots.filter((dot) => dot === "lit").length;
  return (
    <span
      role="img"
      aria-label={`連続 ${lit} / ${MASTERY_STREAK_DAYS} 日`}
      className={cn(
        "inline-flex shrink-0 items-center gap-1",
        size === "lg" && "gap-2.5",
        className,
      )}
    >
      {dots.map((dot, i) => (
        <span
          // 点は位置そのものが意味 (1 日目・2 日目・3 日目) なので添字で数える。
          // biome-ignore lint/suspicious/noArrayIndexKey: 位置が識別子
          key={i}
          className={cn(
            "block rounded-full box-border",
            SIZE[size],
            dot === "lit" && "bg-recent",
            dot === "next" && "border-2 border-dashed border-brand",
            dot === "empty" && "border-2 border-border-strong",
          )}
        />
      ))}
    </span>
  );
}

/** 別の日に 3 回正解すると「できた」になる、を記号だけで示す凡例。 */
export function StreakLegend() {
  return (
    <span
      role="img"
      aria-label={`別の日に ${MASTERY_STREAK_DAYS} 回続けて正解すると、できるようになります`}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5"
    >
      <StreakDots dots={["lit", "empty", "empty"]} size="sm" />
      <span aria-hidden="true" className="text-ink-4">
        →
      </span>
      <StreakDots dots={["lit", "lit", "lit"]} size="sm" />
      <span aria-hidden="true" className="text-ink-4">
        →
      </span>
      <MasteredStar className="size-4" />
    </span>
  );
}

export function MasteredStar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("fill-success shrink-0", className)}>
      <path d="M12 2l2.9 6.9L22 9.6l-5.4 4.8L18.2 22 12 18.3 5.8 22l1.6-7.6L2 9.6l7.1-.7z" />
    </svg>
  );
}
