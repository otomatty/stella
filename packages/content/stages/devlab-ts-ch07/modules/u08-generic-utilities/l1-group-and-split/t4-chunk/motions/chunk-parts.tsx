// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// 右の図は x 1044〜1876。items の札 [1044,150,832,290]、rows の札 [1044,470,832,380]。
// チップは 104×80 で、items は x = 1068 + 114 × 番号・y 222。段の帯は x 1068・幅 372・高さ 88・y 526 / 626 / 726。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
const paper = "#F4F4F7";
export const mute = "#6B6B75";
const white = "#FFFFFF";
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

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function Canvas({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {children}
    </svg>
  );
}

export function Mono({
  x,
  y,
  size = 30,
  fill = ink,
  anchor = "start",
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontFamily="JetBrains Mono"
      fontSize={size}
      fontWeight={700}
      opacity={opacity}
      textAnchor={anchor}
      dominantBaseline="central"
      style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
    >
      {children}
    </text>
  );
}

export function Label({
  x,
  y,
  size = 28,
  fill = mute,
  anchor = "start",
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontSize={size}
      fontWeight={700}
      opacity={opacity}
      textAnchor={anchor}
      dominantBaseline="central"
    >
      {children}
    </text>
  );
}

/** 札の枠。glow は外側のピンクの輪。 */
export function Card({
  y,
  height,
  color,
  title,
  titleColor,
  opacity = 1,
  glow = 0,
}: {
  y: number;
  height: number;
  color: string;
  title: string;
  titleColor?: string;
  opacity?: number;
  glow?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={1036}
        y={y - 8}
        width={848}
        height={height + 16}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={glow}
      />
      <rect
        x={1044}
        y={y}
        width={832}
        height={height}
        rx={24}
        fill={white}
        stroke={color}
        strokeWidth={4}
      />
      <Mono x={1068} y={y + 32} fill={titleColor ?? color}>
        {title}
      </Mono>
    </g>
  );
}

/** 本のチップ。値は page 数。 */
export function Chip({
  x,
  y,
  value,
  opacity = 1,
}: {
  x: number;
  y: number;
  value: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={104}
        height={80}
        rx={14}
        fill={paper}
        stroke={blue}
        strokeWidth={3}
      />
      <Mono x={x + 52} y={y + 40} size={36} fill={blue} anchor="middle">
        {value}
      </Mono>
    </g>
  );
}

/** 小さな型の札 (枠線つきの文字)。 */
export function Tag({
  x,
  y,
  width,
  color,
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  width: number;
  color: string;
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={38}
        rx={10}
        fill={white}
        stroke={color}
        strokeWidth={3}
      />
      <Mono x={x + width / 2} y={y + 19} size={24} fill={color} anchor="middle">
        {children}
      </Mono>
    </g>
  );
}

export const chipX = (k: number) => 1068 + 114 * k;
export const stripY = [526, 626, 726] as const;

/** 段の帯 (点線の枠)。 */
export function Strip({ index, opacity = 1 }: { index: 0 | 1 | 2; opacity?: number }) {
  return (
    <rect
      x={1068}
      y={stripY[index]}
      width={372}
      height={88}
      rx={16}
      fill={paper}
      stroke={mute}
      strokeWidth={3}
      strokeDasharray="10 8"
      opacity={opacity}
    />
  );
}

/** 添字 i の印 (三角と値)。k は印を置く本の番号。 */
export function Marker({
  k,
  color = pink,
  label,
  opacity = 1,
}: {
  k: number;
  color?: string;
  label?: string;
  opacity?: number;
}) {
  const cx = chipX(k) + 52;
  return (
    <g opacity={opacity}>
      <polygon points={`${cx - 14},368 ${cx + 14},368 ${cx},346`} fill={color} />
      {label ? (
        <Mono x={cx} y={392} size={26} fill={color} anchor="middle">
          {label}
        </Mono>
      ) : null}
    </g>
  );
}
