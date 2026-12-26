import { cn } from "@/lib/utils";
import { DISPLAY_NAME } from "@stella/shared/brand/display";
import { BrandMark } from "@/components/common/BrandMark";

interface BrandProps {
  /** 34px for login, 28px for sidebar */
  size?: "sm" | "md";
  title?: string;
  subtitle?: string;
  className?: string;
}

export const Brand = ({
  size = "sm",
  title = DISPLAY_NAME,
  subtitle = "",
  className,
}: BrandProps) => {
  const markSize = size === "md" ? "size-[34px]" : "size-7";
  const titleSize = size === "md" ? "text-[19px]" : "text-base";
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <BrandMark className={cn("shrink-0 text-brand", markSize)} />
      {(title || subtitle) && (
        <div className="leading-tight">
          {title && (
            <div className={cn("font-display font-extrabold tracking-[-0.01em]", titleSize)}>
              {title}
            </div>
          )}
          {subtitle && <div className="text-[11px] text-ink-3">{subtitle}</div>}
        </div>
      )}
    </div>
  );
};
