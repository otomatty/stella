// 場面 1・2・4 の共通部品 (色、時刻、札、付箋)。文と動きの対応は各場面の先頭を参照。

import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const grey = "#DDDDE2";
export const ink = "#0E0E10";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export const easeOut = (p: number) => 1 - (1 - p) ** 3;
export const easeInOut = (p: number) => p ** 2 * (3 - 2 * p);

export function position(x: number, y: number, width: number, height: number) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

export const centeredText = {
  display: "grid",
  placeItems: "center",
  lineHeight: 1,
  fontFamily: "JetBrains Mono",
  fontVariantLigatures: "none",
} as const;

/** 物に貼る付箋。reveal 0→1 で 0.94 倍から等倍にフェードインする。 */
export function Note({
  name,
  x,
  y,
  reveal,
  color,
  width = 200,
  tilt = -3,
}: {
  name: string;
  x: number;
  y: number;
  reveal: number;
  color: string;
  width?: number;
  tilt?: number;
}) {
  const shown = easeOut(reveal);
  return (
    <div
      style={{
        ...position(x, y, width, 68),
        ...centeredText,
        borderRadius: 6,
        background: color,
        color: "#fff",
        fontSize: 40,
        fontWeight: 700,
        opacity: Math.min(1, reveal * 3),
        transform: `rotate(${tilt}deg) scale(${0.94 + 0.06 * shown})`,
      }}
    >
      {name}
    </div>
  );
}
