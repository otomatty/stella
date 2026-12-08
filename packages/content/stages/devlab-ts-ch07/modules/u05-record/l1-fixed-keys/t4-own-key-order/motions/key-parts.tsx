// 場面 2・3・4 の共通部品 (左にコード、右にキーの札と値の札)。文と動きの対応は各場面の先頭を参照。
// 右の図の矩形 [x, y, 幅, 高さ]
// 上のパネル [1044,200,832,150]、下のパネル [1044,440,832,220]、間の札 [1204,372,512,52]。
// 札の格子: 左の列 x=1068、列の間隔 266、幅 250、高さ 60。
// 上のパネルの札は y=262。下のパネルの札は、キーの行が y=502、値の行が y=578。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const white = "#FFFFFF";
export const grey = "#6B6B75";
const mono = "'JetBrains Mono', 'Noto Sans JP'";
const japanese = "Noto Sans JP";
const monoStyle = { fontVariantLigatures: "none" } as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const topY = 200;
export const topHeight = 150;
export const bottomY = 440;
export const bottomHeight = 220;
const panelX = 1044;
const panelWidth = 832;

export type Genre = "picture" | "novel" | "guide";
export const genres: Genre[] = ["picture", "novel", "guide"];
/** 札の左上。列は 0〜2。 */
export const colX = (col: number) => 1068 + col * 266;
export const topCellY = topY + 62;
export const keyCellY = bottomY + 62;
export const valueCellY = bottomY + 138;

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
  height,
  title,
  color,
  opacity = 1,
}: {
  top: number;
  height: number;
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
        height={height}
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

/** 札。`hot` が 0〜1 のとき、ピンクの枠に近づく。 */
export function Cell({
  col,
  y,
  text,
  color,
  opacity = 1,
  hot = 0,
  fill = white,
  textColor = ink,
}: {
  col: number;
  y: number;
  text: string;
  color: string;
  opacity?: number;
  hot?: number;
  fill?: string;
  textColor?: string;
}) {
  const x = colX(col);
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={250}
        height={60}
        rx={14}
        fill={fill}
        stroke={color}
        strokeWidth={4}
      />
      {hot > 0 && (
        <rect
          x={x - 6}
          y={y - 6}
          width={262}
          height={72}
          rx={18}
          fill="none"
          stroke={pink}
          strokeWidth={6}
          opacity={hot}
        />
      )}
      <text
        x={x + 125}
        y={y + 30}
        fontSize={22}
        fontFamily={mono}
        textAnchor="middle"
        dominantBaseline="central"
        fill={textColor}
        style={monoStyle}
      >
        {text}
      </text>
    </g>
  );
}

/** パネルの間の札。 */
export function Banner({
  text,
  color,
  opacity,
  x = 1204,
  width = 512,
}: {
  text: string;
  color: string;
  opacity: number;
  x?: number;
  width?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={372} width={width} height={52} rx={26} fill={color} />
      <text
        x={x + width / 2}
        y={398}
        fontSize={28}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        fill={white}
      >
        {text}
      </text>
    </g>
  );
}

/** 行の右端の印 (ピンクの ✕)。 */
export function Cross({ x, y, opacity }: { x: number; y: number; opacity: number }) {
  return (
    <path
      d={`M${x - 14} ${y - 14} L${x + 14} ${y + 14} M${x + 14} ${y - 14} L${x - 14} ${y + 14}`}
      stroke={pink}
      strokeWidth={8}
      strokeLinecap="round"
      opacity={opacity}
    />
  );
}
