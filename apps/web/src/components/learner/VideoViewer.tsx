/** 教材の再開位置、進捗の保存と完了、次のレッスンへの遷移を扱う。 */

import type { CommentMarker } from "@stella/shared/lessons/comments";
import {
  type Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CONTROL_BUTTON,
  type VideoPlaybackState,
  VideoPlayer,
  type VideoPlayerHandle,
} from "@/components/video/VideoPlayer";
import { useLessonProgress, useProgressReady } from "@/hooks/useLessonProgress";
import { useAutoplayNext } from "@/lib/autoplay-pref";
import { isBackendConfigured } from "@/lib/backend";
import { AlertCircle, SkipForward } from "@/lib/icons";
import { flushNow } from "@/lib/lesson-progress";
import { getMaterialUrl } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { VideoNextOverlay } from "./VideoNextOverlay";

export type { VideoPlaybackState };
export type VideoViewerHandle = VideoPlayerHandle;

export interface VideoCommentControls {
  markers?: readonly CommentMarker[];
  onMarkerSelect?: (threadId: string) => void;
  onPlaybackChange?: (state: VideoPlaybackState) => void;
  ref?: Ref<VideoViewerHandle>;
  autoAdvanceBlocked?: boolean;
}

interface Props extends VideoCommentControls {
  lessonId: string;
  videoPath: string;
  totalSec?: number;
  captionsPath?: string;
  posterPath?: string;
  /** false なら再生位置を保存・復元せず、完了は onComplete が渡されたときだけ通知する。 */
  recordProgress?: boolean;
  onComplete?: () => void;
  /** 再生終了後に案内する次のレッスン名。 次が無いステージ末尾では null。 */
  nextLessonTitle?: string | null;
  /** 次の教材の種類と所要時間 (例: 知識問題 · 5分)。 */
  nextLessonMeta?: string | null;
  /** 次のレッスンへ進む。 未指定 (次が無い) ならオーバーレイを出さない。 */
  onAdvanceNext?: (() => void) | undefined;
}

const SAVE_DEBOUNCE_MS = 250;
const COMPLETION_THRESHOLD = 0.9;
/** 再生終了から自動で次へ進むまでの秒数。 */
const AUTO_ADVANCE_SEC = 5;

export function reachesVideoCompletion(currentTime: number, duration: number): boolean {
  return (
    Number.isFinite(duration) && duration > 0 && currentTime >= duration * COMPLETION_THRESHOLD
  );
}

export function seekDismissesNextOverlay(currentTime: number, duration: number): boolean {
  return Number.isFinite(duration) && currentTime < duration - 1;
}

export function VideoViewer({
  lessonId,
  videoPath,
  totalSec,
  captionsPath,
  posterPath,
  recordProgress = true,
  onComplete,
  nextLessonTitle = null,
  nextLessonMeta = null,
  onAdvanceNext,
  markers,
  onMarkerSelect,
  onPlaybackChange,
  ref,
  autoAdvanceBlocked = false,
}: Props) {
  const { entry, recordWatchTime, markComplete } = useLessonProgress(lessonId);
  const isCompleted = entry?.completed === true;
  // サーバ進捗の取り込みが決着するまで再開位置は確定しない。
  const ready = useProgressReady();

  const [completedDuringPlayback, setCompletedDuringPlayback] = useState(false);
  const [autoAdvance, setAutoAdvance] = useAutoplayNext();
  const [showNextOverlay, setShowNextOverlay] = useState(false);
  /** 自動遷移までの残り秒。 null なら自動遷移しない (ボタンのみ)。 */
  const [countdown, setCountdown] = useState<number | null>(null);
  const canAdvance = Boolean(onAdvanceNext);
  const nextTitle = nextLessonTitle ?? "次の教材";

  const playerRef = useRef<VideoPlayerHandle>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  // unmount 時は React が ref を外したあとも最後の再生位置を読めるようにする。
  const lastVideoRef = useRef<HTMLVideoElement | null>(null);
  const pendingSeek = useRef<number | null>(null);
  const durationRef = useRef(totalSec ?? 0);
  const onMediaChange = useCallback((video: HTMLVideoElement | null) => {
    videoRef.current = video;
    if (video) lastVideoRef.current = video;
  }, []);
  const attachPlayer = useCallback((player: VideoPlayerHandle | null) => {
    playerRef.current = player;
    if (player && pendingSeek.current !== null) {
      player.seekTo(pendingSeek.current);
      pendingSeek.current = null;
    }
  }, []);
  useImperativeHandle(
    ref,
    () => ({
      seekTo(sec) {
        if (playerRef.current) playerRef.current.seekTo(sec);
        else if (Number.isFinite(sec)) pendingSeek.current = sec;
      },
      pause: () => playerRef.current?.pause(),
      play: () => playerRef.current?.play(),
      getPlaybackState: () => playerRef.current?.getPlaybackState() ?? null,
    }),
    [],
  );

  const completedRef = useRef(isCompleted);
  const lastSaveRef = useRef<number>(0);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resumedRef = useRef(false);
  const onSeek = useCallback(() => {
    resumedRef.current = true;
  }, []);

  const url = useMemo<string | null>(() => {
    if (!isBackendConfigured()) return null;
    try {
      return getMaterialUrl(videoPath);
    } catch {
      return null;
    }
  }, [videoPath]);

  // 前回視聴位置から再開する。 メタデータ読み込みとサーバ進捗の取り込みは
  // どちらが先に終わるか決まっていないので、 両方揃った時点で 1 度だけ実行する。
  const resumePlayback = useCallback(() => {
    const v = videoRef.current;
    if (!recordProgress || !v || resumedRef.current || !ready) return;
    if (!Number.isFinite(v.duration) || v.duration <= 0) return;
    resumedRef.current = true;
    const dur = v.duration;
    const resumeFrom = entry?.watchedSec ?? 0;
    const tooNearEnd = resumeFrom >= dur - 5;
    if (entry?.completed) {
      playerRef.current?.seekTo(0);
    } else if (resumeFrom > 0 && !tooNearEnd) {
      try {
        playerRef.current?.seekTo(resumeFrom);
      } catch {
        // ignore (range request 失敗など)
      }
    }
  }, [entry, ready, recordProgress]);

  const onLoadedMetadata = (video: HTMLVideoElement) => {
    if (Number.isFinite(video.duration) && video.duration > 0) {
      durationRef.current = video.duration;
    }
    resumePlayback();
  };

  // メタデータが先に読み終わっていた場合は、 進捗が決着した時点で再開位置を当てる。
  useEffect(() => {
    resumePlayback();
  }, [resumePlayback]);

  const flushSave = useCallback(
    (sec: number, mediaDuration = videoRef.current?.duration) => {
      if (!recordProgress) return;
      const dur = mediaDuration || durationRef.current || totalSec || 0;
      recordWatchTime(sec, dur);
      if (!completedRef.current && dur > 0 && sec / dur >= COMPLETION_THRESHOLD) {
        completedRef.current = true;
        setCompletedDuringPlayback(true);
        markComplete();
        onComplete?.();
      }
    },
    [recordProgress, recordWatchTime, totalSec, markComplete, onComplete],
  );

  const completeSlideVideo = useCallback(() => {
    if (recordProgress || isCompleted || completedRef.current || (!onComplete && !canAdvance)) {
      return;
    }
    completedRef.current = true;
    setCompletedDuringPlayback(true);
    if (onComplete) {
      onComplete();
      flushNow();
    }
  }, [recordProgress, onComplete, isCompleted, canAdvance]);

  const onTimeUpdate = (video: HTMLVideoElement) => {
    const sec = video.currentTime;
    if (!recordProgress) {
      if (reachesVideoCompletion(sec, video.duration)) completeSlideVideo();
      return;
    }
    lastSaveRef.current = sec;
    if (saveTimerRef.current) return;
    // 視聴位置の保存は 250ms ごとにまとめる。
    saveTimerRef.current = setTimeout(() => {
      saveTimerRef.current = null;
      flushSave(lastSaveRef.current);
    }, SAVE_DEBOUNCE_MS);
  };

  const onPauseOrEnded = (video: HTMLVideoElement) => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    flushSave(video.currentTime, video.duration);
    if (recordProgress) flushNow();
  };

  // 最後まで見終わったら次のレッスンへの導線を出す。 自動遷移が有効なら
  // カウントダウンも始める (見直しのために再生を再開したら取り消す)。
  const handleEnded = (video: HTMLVideoElement) => {
    onPauseOrEnded(video);
    completeSlideVideo();
    if (!canAdvance) return;
    setShowNextOverlay(true);
    setCountdown(autoAdvance && !autoAdvanceBlocked ? AUTO_ADVANCE_SEC : null);
  };

  const dismissOverlay = () => {
    setShowNextOverlay(false);
    setCountdown(null);
  };

  // unmount でフラッシュ。 flushSave の identity 変化で unmount 相当の保存を走らせない
  // biome-ignore lint/correctness/useExhaustiveDependencies: unmount 時だけフラッシュする
  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      const v = lastVideoRef.current;
      if (v) {
        try {
          flushSave(v.currentTime, v.duration);
        } catch {
          // ignore
        }
      }
      if (recordProgress) flushNow();
    };
    // 1 回登録すれば良い
  }, []);

  // 自動遷移のカウントダウン。 コールバックは ref 経由で読み、 親の再レンダで
  // identity が変わっても 1 秒の刻みをやり直さない。
  const advanceRef = useRef(onAdvanceNext);
  useEffect(() => {
    advanceRef.current = onAdvanceNext;
  }, [onAdvanceNext]);

  useEffect(() => {
    if (autoAdvanceBlocked || countdown === null) return;
    if (countdown <= 0) {
      setCountdown(null);
      setShowNextOverlay(false);
      advanceRef.current?.();
      return;
    }
    const timer = setTimeout(() => {
      setCountdown((sec) => (sec === null ? null : sec - 1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [autoAdvanceBlocked, countdown]);

  const advanceNext = () => {
    dismissOverlay();
    onAdvanceNext?.();
  };

  const replay = () => {
    dismissOverlay();
    containerRef.current?.focus({ preventScroll: true });
    playerRef.current?.seekTo(0);
    playerRef.current?.play();
  };

  if (!url) {
    return (
      <div className="bg-black/90 aspect-[16/9] max-h-[62vh] grid place-items-center text-white/80 text-sm">
        <div className="bg-card text-foreground rounded-md p-5 max-w-md mx-4 flex gap-3 items-start">
          <AlertCircle size={18} className="text-warning shrink-0 mt-0.5" />
          <div>
            <div className="text-[13.5px] font-semibold">教材が設定されていません</div>
            <div className="text-[12.5px] text-ink-3 mt-1">
              VITE_SERVER_URL / VITE_MATERIALS_BASE_URL を apps/web/.env.local に設定してください。
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <VideoPlayer
      ref={attachPlayer}
      containerRef={containerRef}
      src={url}
      poster={posterPath ? getMaterialUrl(posterPath) : undefined}
      captions={captionsPath ? getMaterialUrl(captionsPath) : undefined}
      initialDuration={totalSec}
      markers={markers}
      onMarkerSelect={onMarkerSelect}
      onPlaybackChange={onPlaybackChange}
      onMediaChange={onMediaChange}
      onLoadedMetadata={onLoadedMetadata}
      onTimeUpdate={onTimeUpdate}
      onPause={onPauseOrEnded}
      onEnded={handleEnded}
      // 見直しを始めたら勝手に次へ飛ばさない。
      onPlay={dismissOverlay}
      onSeek={onSeek}
      onSeeked={(video) => {
        if (seekDismissesNextOverlay(video.currentTime, video.duration)) dismissOverlay();
      }}
      onRetry={() => {
        dismissOverlay();
        resumedRef.current = false;
      }}
      overlay={
        showNextOverlay && canAdvance ? (
          <VideoNextOverlay
            nextTitle={nextTitle}
            nextLessonMeta={nextLessonMeta}
            advanceLabel={
              autoAdvanceBlocked || countdown === null ? "次へ進む" : `次へ進む (${countdown})`
            }
            autoAdvance={autoAdvance}
            onReplay={replay}
            onAdvance={advanceNext}
            onAutoAdvanceChange={(enabled) => {
              setAutoAdvance(enabled);
              setCountdown(enabled && !autoAdvanceBlocked ? AUTO_ADVANCE_SEC : null);
            }}
          />
        ) : null
      }
      extraControls={
        canAdvance && (isCompleted || completedDuringPlayback) ? (
          <button
            type="button"
            aria-label={`次の教材へ: ${nextTitle}`}
            onClick={advanceNext}
            className={cn(CONTROL_BUTTON, "px-1")}
          >
            <SkipForward size={16} aria-hidden="true" /> 次へ
          </button>
        ) : null
      }
    />
  );
}

export default VideoViewer;
