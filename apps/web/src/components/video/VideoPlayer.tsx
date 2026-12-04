/**
 * HTML5 動画の操作バーと字幕を表示する。
 *
 * キーボード操作は Space / ←→ / J L / M / F。
 * 読み込みに失敗したときは再読み込みとダウンロードを案内する。
 */

import type { CommentMarker } from "@stella/shared/lessons/comments";
import {
  Fragment,
  type ReactNode,
  type Ref,
  type RefObject,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  Captions,
  Download,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RefreshCw,
  Volume2,
  VolumeX,
} from "@/lib/icons";
import { cn } from "@/lib/utils";
import { readVideoCaptions, useVideoCaptions, writeVideoCaptions } from "@/lib/video-captions";
import { formatVideoTime } from "@/lib/video-player";
import { VideoSeekBar } from "./VideoSeekBar";
import "./VideoPlayer.css";

export interface VideoPlaybackState {
  currentTime: number;
  duration: number;
  paused: boolean;
  hasPlayed: boolean;
  ended: boolean;
}

export interface VideoPlayerHandle {
  seekTo(sec: number): void;
  getPlaybackState(): VideoPlaybackState | null;
  pause(): void;
  play(): void;
}

interface Props {
  src: string;
  poster?: string;
  captions?: string;
  label?: string;
  /** メタデータを読み込む前に表示する動画の長さ。 */
  initialDuration?: number;
  markers?: readonly CommentMarker[];
  onMarkerSelect?: (threadId: string) => void;
  ref?: Ref<VideoPlayerHandle>;
  containerRef?: RefObject<HTMLDivElement | null>;
  onMediaChange?: (video: HTMLVideoElement | null) => void;
  onLoadedMetadata?: (video: HTMLVideoElement) => void;
  onTimeUpdate?: (video: HTMLVideoElement) => void;
  onPlay?: (video: HTMLVideoElement) => void;
  onPause?: (video: HTMLVideoElement) => void;
  onEnded?: (video: HTMLVideoElement) => void;
  /** 保留中のシークも含め、再生位置を設定した直後に呼ぶ。 */
  onSeek?: () => void;
  onSeeked?: (video: HTMLVideoElement) => void;
  onPlaybackChange?: (state: VideoPlaybackState) => void;
  onRetry?: () => void;
  overlay?: ReactNode;
  extraControls?: ReactNode;
}

const SPEEDS = [0.75, 1, 1.25, 1.5, 2] as const;
export const CONTROL_BUTTON =
  "inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center gap-1 rounded hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white";

type FullscreenVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
  webkitDisplayingFullscreen?: boolean;
};

export function VideoPlayer({
  src,
  poster,
  captions,
  label = "動画ビューア",
  initialDuration = 0,
  markers,
  onMarkerSelect,
  ref,
  containerRef: suppliedContainerRef,
  onMediaChange,
  onLoadedMetadata,
  onTimeUpdate,
  onPlay,
  onPause,
  onEnded,
  onSeek,
  onSeeked,
  onPlaybackChange,
  onRetry,
  overlay,
  extraControls,
}: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [captionsShowing, setCaptionsShowing] = useState(readVideoCaptions);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [duration, setDuration] = useState(initialDuration);
  const [currentTime, setCurrentTime] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const seekDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;

  const videoRef = useRef<FullscreenVideo | null>(null);
  const captionsTrackRef = useRef<HTMLTrackElement>(null);
  const localContainerRef = useRef<HTMLDivElement>(null);
  const containerRef = suppliedContainerRef ?? localContainerRef;
  const attachVideo = useCallback(
    (video: FullscreenVideo | null) => {
      if (!video) return;
      videoRef.current = video;
      onMediaChange?.(video);

      const syncFullscreen = () => {
        const container = containerRef.current;
        setIsFullscreen(
          (container !== null && document.fullscreenElement === container) ||
            video.webkitDisplayingFullscreen === true,
        );
      };
      document.addEventListener("fullscreenchange", syncFullscreen);
      video.addEventListener("webkitbeginfullscreen", syncFullscreen);
      video.addEventListener("webkitendfullscreen", syncFullscreen);
      syncFullscreen();
      return () => {
        videoRef.current = null;
        onMediaChange?.(null);
        document.removeEventListener("fullscreenchange", syncFullscreen);
        video.removeEventListener("webkitbeginfullscreen", syncFullscreen);
        video.removeEventListener("webkitendfullscreen", syncFullscreen);
      };
    },
    [containerRef, onMediaChange],
  );
  const hasPlayedRef = useRef(false);
  const pendingSeek = useRef<number | null>(null);
  const readPlayback = useCallback(
    (video: HTMLVideoElement): VideoPlaybackState => ({
      currentTime: video.currentTime,
      duration: Number.isFinite(video.duration) ? video.duration : seekDuration,
      paused: video.paused,
      hasPlayed: hasPlayedRef.current,
      ended: video.ended,
    }),
    [seekDuration],
  );
  const getPlaybackState = useCallback(
    () => (videoRef.current ? readPlayback(videoRef.current) : null),
    [readPlayback],
  );
  const lastPlaybackState = useRef<VideoPlaybackState | null>(null);
  const reportPlayback = useCallback(
    (video: HTMLVideoElement, fromTimeUpdate = false) => {
      if (!onPlaybackChange) return;
      const previous = lastPlaybackState.current;
      if (
        fromTimeUpdate &&
        (video.paused || Math.floor(previous?.currentTime ?? -1) === Math.floor(video.currentTime))
      ) {
        return;
      }
      const state = readPlayback(video);
      if (
        previous?.currentTime === state.currentTime &&
        previous.duration === state.duration &&
        previous.paused === state.paused &&
        previous.hasPlayed === state.hasPlayed &&
        previous.ended === state.ended
      ) {
        return;
      }
      lastPlaybackState.current = state;
      onPlaybackChange(state);
    },
    [onPlaybackChange, readPlayback],
  );

  const seekTo = useCallback(
    (time: number) => {
      const video = videoRef.current;
      if (!Number.isFinite(time)) return;
      if (!video || video.readyState === 0) {
        pendingSeek.current = time;
        return;
      }
      pendingSeek.current = null;
      video.currentTime = Math.max(0, Math.min(video.duration || Number.POSITIVE_INFINITY, time));
      setCurrentTime(video.currentTime);
      onSeek?.();
    },
    [onSeek],
  );

  const captionMediaKey = captions && !hasError ? JSON.stringify([src, reloadKey, captions]) : null;
  const {
    available: hasCaptions,
    cues,
    picture,
  } = useVideoCaptions(videoRef, captionsTrackRef, captionMediaKey, captionsShowing);

  const play = useCallback(() => {
    void videoRef.current?.play().catch(() => {
      // 自動再生が拒否されても再生ボタンから再試行できる。
    });
  }, []);

  const pause = useCallback(() => {
    videoRef.current?.pause();
  }, []);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) play();
    else pause();
  }, [play, pause]);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  }, []);

  const toggleCaptions = () => {
    const next = !captionsShowing;
    setCaptionsShowing(next);
    writeVideoCaptions(next);
  };

  useImperativeHandle(ref, () => ({ seekTo, pause, play, getPlaybackState }), [
    seekTo,
    pause,
    play,
    getPlaybackState,
  ]);

  const seek = useCallback(
    (deltaSec: number) => {
      const video = videoRef.current;
      if (video) seekTo(video.currentTime + deltaSec);
    },
    [seekTo],
  );

  const toggleFullscreen = useCallback(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    try {
      if (document.fullscreenElement === container) {
        void document.exitFullscreen().catch(() => {
          // 全画面の解除が拒否されても操作は続行する。
        });
      } else if (video.webkitDisplayingFullscreen) {
        video.webkitExitFullscreen?.();
      } else if (container.requestFullscreen && document.fullscreenEnabled !== false) {
        void container.requestFullscreen().catch(() => {
          // 全画面の要求が拒否されても操作は続行する。
        });
      } else {
        video.webkitEnterFullscreen?.();
      }
    } catch {
      // メタデータの読み込み前など、全画面が拒否されても操作は続行する。
    }
  }, [containerRef]);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          'input, textarea, select, button, a, [contenteditable="true"], [role="slider"]',
        )
      ) {
        return;
      }
      switch (e.key) {
        case " ":
        case "Spacebar":
          e.preventDefault();
          togglePlay();
          break;
        case "ArrowLeft":
          e.preventDefault();
          seek(-5);
          break;
        case "ArrowRight":
          e.preventDefault();
          seek(5);
          break;
        case "j":
        case "J":
          e.preventDefault();
          seek(-10);
          break;
        case "l":
        case "L":
          e.preventDefault();
          seek(10);
          break;
        case "m":
        case "M":
          e.preventDefault();
          toggleMute();
          break;
        case "f":
        case "F":
          e.preventDefault();
          toggleFullscreen();
          break;
      }
    },
    [togglePlay, seek, toggleMute, toggleFullscreen],
  );

  const retry = () => {
    setHasError(false);
    setIsPlaying(false);
    setCurrentTime(0);
    setReloadKey((key) => key + 1);
    onRetry?.();
  };

  const togglePlaybackFromVideo = () => {
    containerRef.current?.focus({ preventScroll: true });
    togglePlay();
  };

  return (
    <div
      ref={containerRef}
      role="application"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: キーボード操作のためコンテナがフォーカスを持つ
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={cn(
        "relative bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/60",
        isFullscreen && "flex h-full flex-col",
      )}
      aria-label={label}
    >
      {hasError ? (
        <div className="aspect-[16/9] max-h-[62vh] grid place-items-center">
          <div className="bg-card text-foreground rounded-md p-5 max-w-md mx-4 flex gap-3 items-start">
            <AlertCircle size={18} className="text-warning shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="text-[13.5px] font-semibold">動画を読み込めませんでした</div>
              <div className="text-[12.5px] text-ink-3 mt-1">
                通信状況を確認して再読み込みしてください。
              </div>
              <div className="flex gap-2 mt-3">
                <Button
                  type="button"
                  aria-label="再読み込み"
                  size="sm"
                  variant="primary"
                  onClick={retry}
                  className="min-h-10 min-w-10"
                >
                  <RefreshCw size={12} /> 再読み込み
                </Button>
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-[12.5px] rounded border border-border hover:bg-sunken"
                >
                  <Download size={12} /> ダウンロード
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className={cn("relative", isFullscreen && "flex min-h-0 flex-1")}>
            <video
              key={reloadKey}
              ref={attachVideo}
              src={src}
              crossOrigin={captions ? "anonymous" : undefined}
              poster={poster}
              playsInline
              muted={isMuted}
              preload="metadata"
              className={cn(
                "video-viewer-media cursor-pointer bg-black object-contain",
                isFullscreen ? "h-full w-full max-h-none" : "w-full max-h-[62vh]",
              )}
              onClick={togglePlaybackFromVideo}
              onLoadedMetadata={(event) => {
                const video = event.currentTarget;
                if (Number.isFinite(video.duration) && video.duration > 0) {
                  setDuration(video.duration);
                }
                video.playbackRate = speed;
                if (pendingSeek.current !== null) seekTo(pendingSeek.current);
                onLoadedMetadata?.(video);
                setCurrentTime(video.currentTime);
                reportPlayback(video);
              }}
              onTimeUpdate={(event) => {
                const video = event.currentTarget;
                setCurrentTime(video.currentTime);
                reportPlayback(video, true);
                onTimeUpdate?.(video);
              }}
              onSeeked={(event) => {
                const video = event.currentTarget;
                onSeeked?.(video);
                reportPlayback(video);
              }}
              onVolumeChange={(event) => setIsMuted(event.currentTarget.muted)}
              onPlay={(event) => {
                const video = event.currentTarget;
                hasPlayedRef.current = true;
                reportPlayback(video);
                setIsPlaying(true);
                onPlay?.(video);
              }}
              onPause={(event) => {
                const video = event.currentTarget;
                setIsPlaying(false);
                reportPlayback(video);
                onPause?.(video);
              }}
              onEnded={(event) => {
                const video = event.currentTarget;
                setIsPlaying(false);
                reportPlayback(video);
                onEnded?.(video);
              }}
              onError={() => setHasError(true)}
            >
              <track
                key={captionMediaKey}
                ref={captionsTrackRef}
                kind="captions"
                src={captions}
                srcLang="ja"
                label="日本語"
                default={Boolean(captions)}
              />
            </video>
            {captionsShowing && picture && cues?.length ? (
              <div className="pointer-events-none absolute" aria-hidden="true" style={picture}>
                <p
                  className="absolute inset-x-[6%] bottom-[2.6%] line-clamp-2 text-center leading-[1.45] font-bold whitespace-pre-line"
                  style={{ fontSize: picture.width * 0.0195 }}
                >
                  {cues.map((cue, index) => (
                    <Fragment key={cue.key}>
                      {index > 0 ? "\n" : null}
                      <span className="video-caption">{cue.text}</span>
                    </Fragment>
                  ))}
                </p>
              </div>
            ) : null}
            {overlay ||
              (!isPlaying ? (
                <button
                  type="button"
                  aria-label="再生"
                  className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-white"
                  onClick={togglePlaybackFromVideo}
                >
                  <Play size={30} fill="currentColor" aria-hidden="true" />
                </button>
              ) : null)}
          </div>
          <div className="shrink-0 bg-zinc-950 px-2 pb-1 text-white">
            <VideoSeekBar
              currentTime={currentTime}
              duration={seekDuration}
              onSeek={seekTo}
              markers={markers}
              onMarkerSelect={onMarkerSelect}
            />
            <div className="flex flex-wrap items-center text-xs">
              <button
                type="button"
                aria-label={isPlaying ? "一時停止" : "再生"}
                onClick={togglePlay}
                className={CONTROL_BUTTON}
              >
                {isPlaying ? (
                  <Pause size={18} aria-hidden="true" />
                ) : (
                  <Play size={18} aria-hidden="true" />
                )}
              </button>
              {extraControls}
              <button
                type="button"
                aria-label={isMuted ? "ミュート解除" : "ミュート"}
                onClick={toggleMute}
                className={CONTROL_BUTTON}
              >
                {isMuted ? (
                  <VolumeX size={18} aria-hidden="true" />
                ) : (
                  <Volume2 size={18} aria-hidden="true" />
                )}
              </button>
              <span className="min-w-8 flex-1 wrap-anywhere tabular-nums">
                {formatVideoTime(currentTime)} / {formatVideoTime(seekDuration)}
              </span>
              <div className="ml-auto flex items-center">
                <select
                  aria-label="再生速度"
                  value={String(speed)}
                  onChange={(event) => {
                    const nextSpeed = Number(event.target.value);
                    setSpeed(nextSpeed);
                    if (videoRef.current) videoRef.current.playbackRate = nextSpeed;
                  }}
                  className={cn(CONTROL_BUTTON, "bg-zinc-950 [color-scheme:dark]")}
                >
                  {SPEEDS.map((s) => (
                    <option key={s} value={s} className="bg-zinc-950 text-white">
                      {s.toFixed(2)}x
                    </option>
                  ))}
                </select>
                {hasCaptions ? (
                  <button
                    type="button"
                    aria-label={captionsShowing ? "字幕を隠す" : "字幕を表示"}
                    aria-pressed={captionsShowing}
                    onClick={toggleCaptions}
                    className={CONTROL_BUTTON}
                  >
                    <Captions size={18} aria-hidden="true" />
                  </button>
                ) : null}
                <button
                  type="button"
                  aria-label={isFullscreen ? "全画面を終了" : "全画面"}
                  onClick={toggleFullscreen}
                  className={CONTROL_BUTTON}
                >
                  {isFullscreen ? (
                    <Minimize2 size={18} aria-hidden="true" />
                  ) : (
                    <Maximize2 size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
