import { Button } from "@/components/ui/button";
import { Check } from "@/lib/icons";

export function VideoNextOverlay({
  nextTitle,
  nextLessonMeta,
  advanceLabel,
  autoAdvance,
  onReplay,
  onAdvance,
  onAutoAdvanceChange,
}: {
  nextTitle: string;
  nextLessonMeta: string | null;
  advanceLabel: string;
  autoAdvance: boolean;
  onReplay: () => void;
  onAdvance: () => void;
  onAutoAdvanceChange: (enabled: boolean) => void;
}) {
  return (
    <div className="absolute inset-0 overflow-y-auto overscroll-contain bg-black/75 text-center">
      <div className="flex min-h-full flex-col items-center justify-center gap-1 px-2 py-1 sm:gap-3 sm:px-3 sm:py-2">
        <div className="flex items-center justify-center gap-1.5 text-sm leading-4 font-semibold text-white sm:leading-5">
          <Check size={16} className="text-success" aria-hidden="true" />
          この動画を見終わりました
        </div>
        <div className="w-full max-w-sm rounded-xl bg-white p-2 text-zinc-900 shadow-lg sm:p-5">
          <div className="text-xs font-semibold text-zinc-600">次にやること</div>
          {nextLessonMeta ? (
            <div className="mt-0.5 wrap-anywhere text-xs text-zinc-600 sm:mt-1.5">
              {nextLessonMeta}
            </div>
          ) : null}
          <div className="mt-0.5 wrap-anywhere text-base leading-5 font-bold sm:mt-1.5 sm:text-lg sm:leading-7">
            {nextTitle}
          </div>
          <div className="mt-1.5 flex justify-center gap-2 sm:mt-2.5">
            <Button
              type="button"
              variant="outline"
              size="lg"
              aria-label="もう一度見る"
              className="h-9 border-zinc-300 px-3 text-xs text-zinc-900 hover:border-zinc-400 hover:bg-zinc-100 sm:h-10 sm:px-4.5 sm:text-sm"
              onClick={onReplay}
            >
              もう一度見る
            </Button>
            <Button
              type="button"
              variant="accent"
              size="lg"
              aria-label={advanceLabel}
              className="h-9 px-3 text-xs sm:h-10 sm:px-4.5 sm:text-sm"
              onClick={onAdvance}
            >
              {advanceLabel}
            </Button>
          </div>
          <label className="mt-1.5 flex items-center justify-center gap-1.5 text-xs sm:mt-2.5">
            <input
              type="checkbox"
              checked={autoAdvance}
              onChange={(event) => onAutoAdvanceChange(event.target.checked)}
              className="shrink-0 accent-brand"
            />
            再生終了後に自動で次へ進む
          </label>
        </div>
      </div>
    </div>
  );
}
