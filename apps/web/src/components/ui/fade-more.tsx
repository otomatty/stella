import { ChevronDown, ChevronUp } from "lucide-react";
import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function MoreButton({
  children,
  expanded,
  controls,
  disabled,
  onClick,
}: {
  children: ReactNode;
  expanded?: boolean;
  controls?: string;
  disabled?: boolean;
  onClick: () => void;
}) {
  const Chevron = expanded ? ChevronUp : ChevronDown;
  return (
    <div className={cn("relative flex items-center gap-3", expanded === false && "-mt-4")}>
      <span
        className="h-px flex-1 bg-gradient-to-r from-transparent to-border"
        aria-hidden="true"
      />
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={controls}
        disabled={disabled}
        onClick={onClick}
        className="inline-flex min-h-11 items-center gap-1 px-2 text-sm font-medium text-brand hover:underline disabled:opacity-50"
      >
        {children}
        <Chevron className="size-4" aria-hidden="true" />
      </button>
      <span
        className="h-px flex-1 bg-gradient-to-l from-transparent to-border"
        aria-hidden="true"
      />
    </div>
  );
}

export function FadeMore({
  children,
  className,
  moreLabel,
  expanded,
  onToggle,
}: {
  children: ReactNode;
  className?: string;
  moreLabel?: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  return (
    <div>
      <div
        id={id}
        className={cn(
          className,
          moreLabel &&
            !expanded &&
            "[mask-image:linear-gradient(to_bottom,#000_calc(100%_-_150px),#00000014)] focus-within:[mask-image:none]",
        )}
      >
        {children}
      </div>
      {moreLabel && (
        <MoreButton expanded={expanded} controls={id} onClick={onToggle}>
          {expanded ? "閉じる" : moreLabel}
        </MoreButton>
      )}
    </div>
  );
}
