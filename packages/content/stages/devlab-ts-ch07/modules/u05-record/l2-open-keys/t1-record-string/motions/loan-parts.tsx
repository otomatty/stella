// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,180,976,…] (fontSize 26、1 行 39px)。右の図は x 1044〜1876 に型の札を縦に 3 枚。
// 札 [1044,y,832,190]。札の中の枠は 2 つ: x = 1068 と 1464、幅 384、y+60 から高さ 110。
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
export const mute = "#6B6B75";
export const white = "#FFFFFF";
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

export function LoanCode({
  lines,
  time,
  lit,
  underlines,
}: {
  lines: string[];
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
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  fill?: string;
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
      dominantBaseline="central"
      style={{ fontVariantLigatures: "none", fontFeatureSettings: '"liga" 0, "calt" 0' }}
    >
      {children}
    </text>
  );
}

export const slotX = (index: number) => 1068 + 396 * index;
const slotW = 384;

/** 札の枠と題。glow はピンクの囲み。 */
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

/** 枠 1 つ (名前と、その下の値・型)。note は日本語の注記。 */
export function Slot({
  index,
  y,
  name,
  value,
  valueColor = ink,
  valueSize = 36,
  opacity = 1,
  dashed = false,
  hot = 0,
  note,
}: {
  index: number;
  y: number;
  name: string;
  value?: string;
  valueColor?: string;
  valueSize?: number;
  opacity?: number;
  dashed?: boolean;
  hot?: number;
  note?: string;
}) {
  const x = slotX(index);
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y + 60}
        width={slotW}
        height={110}
        rx={16}
        fill={dashed ? white : paper}
        stroke={dashed ? mute : grey}
        strokeWidth={dashed ? 3 : 2}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      <rect
        x={x}
        y={y + 60}
        width={slotW}
        height={110}
        rx={16}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={hot}
      />
      <text
        x={x + 20}
        y={y + 94}
        fontSize={28}
        fontWeight={700}
        fill={mute}
        fontFamily="JetBrains Mono"
        dominantBaseline="central"
        style={{ fontVariantLigatures: "none" }}
      >
        {name}
      </text>
      {value ? (
        <Mono x={x + 20} y={y + 140} size={valueSize} fill={valueColor}>
          {value}
        </Mono>
      ) : null}
      {note ? (
        <text
          x={x + 20}
          y={y + 140}
          fontSize={30}
          fontWeight={700}
          fill={mute}
          dominantBaseline="central"
        >
          {note}
        </text>
      ) : null}
    </g>
  );
}

/** 札から札へ、下向きの短い矢印。 */
export function DownArrow({
  x,
  y,
  color,
  progress,
}: {
  x: number;
  y: number;
  color: string;
  progress: number;
}) {
  return (
    <g
      opacity={progress}
      fill="none"
      stroke={color}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M${x} ${y} V ${y + 30}`} />
      <path d={`M${x - 12} ${y + 18} L${x} ${y + 32} L${x + 12} ${y + 18}`} />
    </g>
  );
}
