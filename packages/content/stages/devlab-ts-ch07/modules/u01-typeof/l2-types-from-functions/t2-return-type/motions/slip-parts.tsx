// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,200,976,~370] (fontSize 26、1 行 39px、8 行)。右の図は x 1044〜1876。
// 場面 2: 関数の型のパネル (青) [1044,170,832,320]、名前を付けた型のパネル (すみれ色) [1044,620,832,230]。
// 場面 3: 型のパネル [1044,170,832,190]、値のパネル [1044,400,832,190]、結果のパネル [1044,630,832,190]。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#DDDDE2";
export const paper = "#F4F4F7";
export const mute = "#6B6B75";
export const white = "#FFFFFF";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.4) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, at, progress };
}

export const slipLines = [
  "function makeSlip(bookId: number, today: number) {",
  "  return { bookId, dueDay: today + 14, renewed: false };",
  "}",
  "type Slip = ReturnType<typeof makeSlip>;",
  "function renew(slip: Slip): Slip {",
  "  return { ...slip, renewed: true };",
  "}",
  "console.log(renew(makeSlip(7, 10)));",
];

export function SlipCode({
  time,
  lit,
  underlines,
}: {
  time: number;
  lit: { at: number; lines: number[] }[];
  underlines?: { line: number; text: string; color: string; from: number; to?: number }[];
}) {
  return (
    <CodePane
      x={24}
      y={200}
      width={976}
      fontSize={26}
      lines={slipLines}
      time={time}
      lit={lit}
      underlines={underlines}
    />
  );
}

export function SlipCanvas({ children }: { children: ReactNode }) {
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
  size = 28,
  fill = ink,
  anchor = "start",
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle";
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

/** パネルの枠と題 (mono)。`glow` が 0 より大きいとピンクの太い外枠が付く。 */
export function Panel({
  x = 1044,
  y,
  width = 832,
  height,
  color,
  title,
  opacity = 1,
  glow = 0,
}: {
  x?: number;
  y: number;
  width?: number;
  height: number;
  color: string;
  title: string;
  opacity?: number;
  glow?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x - 8}
        y={y - 8}
        width={width + 16}
        height={height + 16}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={glow}
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={24}
        fill={white}
        stroke={color}
        strokeWidth={4}
      />
      <Mono x={x + 24} y={y + 34} fill={color}>
        {title}
      </Mono>
    </g>
  );
}

/** 札 1 枚 (名前: 型 または 名前: 値)。 */
export function Tag({
  x,
  y,
  width,
  height = 56,
  text,
  color = grey,
  fill = paper,
  textColor = ink,
  opacity = 1,
  dashed = false,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  text: string;
  color?: string;
  fill?: string;
  textColor?: string;
  opacity?: number;
  dashed?: boolean;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={14}
        fill={fill}
        stroke={color}
        strokeWidth={dashed ? 3 : 3}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      <Mono x={x + width / 2} y={y + height / 2} size={22} fill={textColor} anchor="middle">
        {text}
      </Mono>
    </g>
  );
}

export const typeTexts = ["bookId: number", "dueDay: number", "renewed: boolean"] as const;
export const valueTexts = ["bookId: 7", "dueDay: 24", "renewed: false"] as const;

/** 3 つの札を横一列に並べる (場面 3 の各パネル、場面 2 の名前を付けた型)。 */
export const rowX = (index: number) => 1068 + 268 * index;
