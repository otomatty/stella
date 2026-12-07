// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,180,976,446] (fontSize 26、1 行 39px)。右の図は x 1044〜1876 に型の札を縦に 3 枚。
// 札 [1044,y,832,190]。札の中の枠は x = 1068 + 268 × 番号 (0〜2)、幅 248、y+60 から高さ 110。
// 札の y は 170・400・630。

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

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export const deskLines = [
  "const DESK = {",
  '  place: "中央",',
  "  hours: { open: 9, close: 17 },",
  "  staff: 2,",
  "};",
  'type DeskHours = (typeof DESK)["hours"];',
  "function closeAt(h: DeskHours): number {",
  "  return h.close;",
  "}",
  "console.log(closeAt(DESK.hours)); // => 17",
];

export function DeskCode({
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
      y={180}
      width={976}
      fontSize={26}
      lines={deskLines}
      time={time}
      lit={lit}
      underlines={underlines}
    />
  );
}

export function DeskCanvas({ children }: { children: ReactNode }) {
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

export const slotX = (index: number) => 1068 + 268 * index;

/** 札の枠と題。題は mono の名前と、任意の続きの文字。 */
export function CardFrame({
  y,
  color,
  name,
  tail,
  opacity = 1,
  glow = 0,
}: {
  y: number;
  color: string;
  name: string;
  tail?: string;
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
      {tail ? (
        <Mono x={1068 + name.length * 18} y={y + 32} fill={ink}>
          {tail}
        </Mono>
      ) : null}
    </g>
  );
}

/** 枠 1 つ。名前と、その下の 1 行の値 (value)、または 2 行の値 (lines)。 */
export function Slot({
  index,
  y,
  name,
  value,
  lines,
  valueColor = ink,
  frame,
  opacity = 1,
}: {
  index: number;
  y: number;
  name: string;
  value?: string;
  lines?: [string, string];
  valueColor?: string;
  frame?: string;
  opacity?: number;
}) {
  const x = slotX(index);
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y + 60}
        width={248}
        height={110}
        rx={16}
        fill={paper}
        stroke={frame ?? grey}
        strokeWidth={frame ? 6 : 2}
      />
      <Mono x={x + 20} y={y + (lines ? 82 : 94)} size={28} fill={frame ?? mute}>
        {name}
      </Mono>
      {value ? (
        <Mono x={x + 20} y={y + 140} size={36} fill={valueColor}>
          {value}
        </Mono>
      ) : null}
      {lines ? (
        <>
          <Mono x={x + 20} y={y + 116} size={25} fill={valueColor}>
            {lines[0]}
          </Mono>
          <Mono x={x + 20} y={y + 148} size={25} fill={valueColor}>
            {lines[1]}
          </Mono>
        </>
      ) : null}
    </g>
  );
}

/** 上から下へ向かう矢印。x は中心、y1 から y2 まで。 */
export function DownArrow({
  x,
  y1,
  y2,
  color,
  progress,
}: {
  x: number;
  y1: number;
  y2: number;
  color: string;
  progress: number;
}) {
  const end = y1 + (y2 - y1) * progress;
  return (
    <g opacity={progress > 0 ? 1 : 0}>
      <line
        x1={x}
        y1={y1}
        x2={x}
        y2={end - 12}
        stroke={color}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <path
        d={`M${x - 18} ${end - 26} L${x} ${end} L${x + 18} ${end - 26}`}
        fill="none"
        stroke={color}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
