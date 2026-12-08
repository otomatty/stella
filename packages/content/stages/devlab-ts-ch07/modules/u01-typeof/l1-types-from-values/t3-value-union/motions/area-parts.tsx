// 場面 2〜4 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,180,976,…] (fontSize 26、1 行 39px。行 n の中心は y = 227.5 + 39n)。
// 右の図は x 1044〜1876 に札を縦に 3 枚 [1044,y,832,190]。AREAS の札 y=140、keyof typeof AREAS の札 y=400、AreaName の札 y=660。
// 札の中の枠は x = 1068 + 268 × 番号 (0〜2)、幅 248、y+60 から高さ 110。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
const grey = "#DDDDE2";
const paper = "#F4F4F7";
const mute = "#6B6B75";
const white = "#FFFFFF";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const cardY = { areas: 140, keys: 400, name: 660 } as const;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export const areaLines = [
  "const AREAS = {",
  '  quiet: "静読室",',
  '  group: "会話室",',
  '  kids: "こども室",',
  "} as const;",
  "type AreaName = (typeof AREAS)[keyof typeof AREAS];",
  'const room: AreaName = "会話室";',
  'const wrong: AreaName = "読書室";',
];

export const roomLines = [
  'const ROOMS = ["静読室", "会話室", "こども室"] as const;',
  "type RoomName = (typeof ROOMS)[number];",
];

export function AreaCode({
  time,
  lines,
  lit,
  underlines,
}: {
  time: number;
  lines: string[];
  lit: { at: number; lines: number[] }[];
  underlines?: { line: number; text: string; color: string; from: number; to?: number }[];
}) {
  return (
    <CodePane
      x={24}
      y={180}
      width={976}
      fontSize={26}
      lines={lines}
      time={time}
      lit={lit}
      underlines={underlines}
    />
  );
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
  anchor?: "start" | "middle";
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontFamily="JetBrains Mono, Noto Sans JP"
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

export const slotX = (index: number) => 1068 + 268 * index;

/** 札の枠と題。 */
export function CardFrame({
  y,
  color,
  name,
  opacity = 1,
  glow = 0,
}: {
  y: number;
  color: string;
  name: string;
  opacity?: number;
  glow?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={1036}
        y={y - 8}
        width={848}
        height={206}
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
        height={190}
        rx={24}
        fill={white}
        stroke={color}
        strokeWidth={4}
      />
      <Mono x={1068} y={y + 32} fill={color}>
        {name}
      </Mono>
    </g>
  );
}

/** 枠 1 つ。name を渡すと上に小さく名前、下に値。name が無いときは値だけを中央に置く。 */
export function Slot({
  index,
  y,
  name,
  value,
  valueColor = ink,
  opacity = 1,
  glow = 0,
}: {
  index: number;
  y: number;
  name?: string;
  value: string;
  valueColor?: string;
  opacity?: number;
  glow?: number;
}) {
  const x = slotX(index);
  return (
    <g opacity={opacity}>
      <rect
        x={x - 6}
        y={y + 54}
        width={260}
        height={122}
        rx={20}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={glow}
      />
      <rect
        x={x}
        y={y + 60}
        width={248}
        height={110}
        rx={16}
        fill={paper}
        stroke={grey}
        strokeWidth={2}
      />
      {name ? (
        <>
          <Mono x={x + 20} y={y + 94} size={28} fill={mute}>
            {name}
          </Mono>
          <Mono x={x + 20} y={y + 140} size={34} fill={valueColor}>
            {value}
          </Mono>
        </>
      ) : (
        <Mono x={x + 124} y={y + 115} size={34} fill={valueColor} anchor="middle">
          {value}
        </Mono>
      )}
    </g>
  );
}

/** 枠の間の「|」 (ユニオン型の区切り)。 */
export function UnionBars({ y, color, opacity }: { y: number; color: string; opacity: number }) {
  return (
    <g opacity={opacity}>
      {[0, 1].map((i) => (
        <Mono key={i} x={slotX(i) + 258} y={y + 115} size={40} fill={color} anchor="middle">
          |
        </Mono>
      ))}
    </g>
  );
}

/** 札と札の間の、上向きの矢印 (下の札から上の札の値を読む)。 */
export function UpArrow({
  index,
  fromY,
  toY,
  color,
  opacity,
}: {
  index: number;
  fromY: number;
  toY: number;
  color: string;
  opacity: number;
}) {
  const x = slotX(index) + 124;
  return (
    <g opacity={opacity} stroke={color} strokeWidth={6} fill={color} strokeLinecap="round">
      <line x1={x} y1={fromY} x2={x} y2={toY + 14} />
      <polygon points={`${x - 14},${toY + 18} ${x + 14},${toY + 18} ${x},${toY}`} stroke="none" />
    </g>
  );
}
