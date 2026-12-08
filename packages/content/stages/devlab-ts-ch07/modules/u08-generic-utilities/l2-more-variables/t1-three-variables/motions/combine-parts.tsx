// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// 右の図は x 1044〜1876 の札 4 枚。titles [1044,150,832,150]、counts [1044,330,832,150]、
// format [1044,510,832,130]、戻り値 [1044,660,832,190]。
// 札の中のチップは x = 1068 + 220 × 番号、高さ 66 (題名・冊数は y = 札の y + 66、戻り値は y = 札の y + 100)。
// 型の札 (Tag) は札の右上、右端を x 1852 にそろえる。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const mute = "#6B6B75";
const paper = "#F4F4F7";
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

/** 値のチップ (青)。 */
export function Chip({
  x,
  y,
  width = 200,
  text,
  size = 30,
  opacity = 1,
  dashed = false,
}: {
  x: number;
  y: number;
  width?: number;
  text: string;
  size?: number;
  opacity?: number;
  dashed?: boolean;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={66}
        rx={14}
        fill={paper}
        stroke={dashed ? mute : blue}
        strokeWidth={3}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      <Mono x={x + width / 2} y={y + 33} size={size} fill={blue} anchor="middle">
        {text}
      </Mono>
    </g>
  );
}

/** 型の札 (枠線つきの文字)。右端 right にそろえる。 */
export function Tag({
  right,
  y,
  width,
  color = violet,
  opacity = 1,
  children,
}: {
  right: number;
  y: number;
  width: number;
  color?: string;
  opacity?: number;
  children: ReactNode;
}) {
  const x = right - width;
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

export const cards = {
  titles: { y: 150, height: 150 },
  counts: { y: 330, height: 150 },
  format: { y: 510, height: 130 },
  result: { y: 660, height: 190 },
} as const;

export const titleList = ["月の本", "星の本"] as const;
export const countList = ["2", "1"] as const;
