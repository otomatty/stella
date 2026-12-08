// 場面 2・3 の共通部品 (左にコード、右にジャンルの型の札と、注文の型・値の札)。文と動きの対応は各場面の先頭を参照。
// 右の図の矩形 [x, y, 幅, 高さ]
// 上のパネル [1044,200,832,220]、下のパネル [1044,490,832,220]。
// 札の格子: 左の列 x=1068、列の間隔 266、幅 250、高さ 60。行は上のパネルの上端から 62 と 138。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const white = "#FFFFFF";
const mono = "'JetBrains Mono', 'Noto Sans JP'";
const japanese = "Noto Sans JP";
const monoStyle = { fontVariantLigatures: "none" } as const;
const grey = "#B8B8C2";
const mute = "#6B6B75";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const topY = 200;
export const bottomY = 490;
const panelX = 1044;
const panelWidth = 832;

export type Genre = "picture" | "novel" | "guide";
export const genres: Genre[] = ["picture", "novel", "guide"];

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.4) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export function Canvas({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily={japanese}
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {children}
    </svg>
  );
}

export function Panel({
  top,
  title,
  color,
  opacity = 1,
}: {
  top: number;
  title: string;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={panelX}
        y={top}
        width={panelWidth}
        height={220}
        rx={24}
        fill="none"
        stroke={color}
        strokeWidth={5}
      />
      <text
        x={panelX + 24}
        y={top + 34}
        fontSize={28}
        fontFamily={mono}
        fill={color}
        fontWeight={700}
        style={monoStyle}
      >
        {title}
      </text>
    </g>
  );
}

/** 札。`kind` は型 (すみれ色)・値 (青)・書いていない欄 (灰色の破線)。`hot` が 0 より大きいとピンクの枠になる。 */
export function Tag({
  genre,
  top,
  row,
  text,
  kind,
  opacity = 1,
  hot = 0,
  size = 22,
}: {
  genre: Genre;
  top: number;
  row: 0 | 1;
  text: string;
  kind: "type" | "value" | "empty";
  opacity?: number;
  hot?: number;
  size?: number;
}) {
  const x = 1068 + genres.indexOf(genre) * 266;
  const y = top + 62 + row * 76;
  const base = kind === "value" ? blue : violet;
  const stroke = hot > 0.5 ? pink : kind === "empty" ? grey : base;
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={250}
        height={60}
        rx={14}
        fill={white}
        stroke={stroke}
        strokeWidth={hot > 0.5 ? 6 : 4}
        strokeDasharray={kind === "empty" ? "10 8" : undefined}
      />
      <text
        x={x + 125}
        y={y + 30}
        fontSize={size}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={kind === "empty" ? mute : kind === "value" ? blue : ink}
        style={monoStyle}
      >
        {text}
      </text>
    </g>
  );
}

/** 型の札の右上に付く、省略できる印 (ピンクの「?」)。 */
export function OptionalMark({
  genre,
  top,
  opacity,
}: {
  genre: Genre;
  top: number;
  opacity: number;
}) {
  const cx = 1068 + genres.indexOf(genre) * 266 + 250;
  const cy = top + 62;
  return (
    <g opacity={opacity}>
      <circle cx={cx} cy={cy} r={19} fill={pink} />
      <text
        x={cx}
        y={cy + 1}
        fontSize={26}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        fill={white}
      >
        ?
      </text>
    </g>
  );
}
