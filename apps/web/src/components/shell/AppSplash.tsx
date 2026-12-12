import { DISPLAY_NAME } from "@stella/shared/brand/display";
import { BrandMark } from "@/components/common/BrandMark";

/** index.html の #root 内と同じ構造。マークアップを変えるときは両方を直す。 */
export function AppSplash({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      aria-label={label}
      className="app-splash"
    >
      <div className="app-splash-content" aria-hidden="true">
        <div className="app-splash-tile">
          <BrandMark className="app-splash-mark" />
        </div>
        <span className="app-splash-name">{DISPLAY_NAME}</span>
        <div className="app-splash-track">
          <div className="app-splash-indicator" />
        </div>
      </div>
    </div>
  );
}
