// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,180,1000,約 290〜440] (fontSize 24、1 行 36px)。右の図は x 1044〜1876 に型の札を縦に並べる。
// 札 [1044,y,832,190]。札の中の枠は x = 1068 + 268 × 番号 (0〜2)、幅 248、y+60 から高さ 110。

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

export function GuardCode({
  time,
  lines,
  lit,
  underlines,
  fontSize = 24,
}: {
  time: number;
  lines: string[];
  lit: { at: number; lines: number[] }[];
  underlines?: {
    line: number;
    text: string;
    nth?: number;
    color: string;
    from: number;
    to?: number;
  }[];
  fontSize?: number;
}) {
  return (
    <CodePane
      x={24}
      y={180}
      width={1000}
      fontSize={fontSize}
      lines={lines}
      time={time}
      lit={lit}
      underlines={underlines}
    />
  );
}

export function PlanCanvas({ children }: { children: ReactNode }) {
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
export const slotNames = ["fullName", "mail", "phone"] as const;

/** 確認ずみの印 (青い丸にチェック)。枠の右下に付く。 */
export function Tick({ index, y, progress }: { index: number; y: number; progress: number }) {
  const cx = slotX(index) + 248 - 34;
  const cy = y + 60 + 80;
  return (
    <g opacity={progress} transform={`translate(${cx} ${cy}) scale(${0.9 + 0.1 * progress})`}>
      <circle r={20} fill={blue} />
      <path
        d="M-9 0 L-3 7 L10 -8"
        fill="none"
        stroke={white}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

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

/** 枠 1 つ (名前と、その下の型または値)。 */
export function Slot({
  index,
  y,
  name,
  value,
  valueColor = ink,
  opacity = 1,
  dashed = false,
  note,
}: {
  index: number;
  y: number;
  name: string;
  value?: string;
  valueColor?: string;
  opacity?: number;
  dashed?: boolean;
  note?: string;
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
        fill={dashed ? white : paper}
        stroke={dashed ? mute : grey}
        strokeWidth={dashed ? 3 : 2}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      <Mono x={x + 20} y={y + 94} size={28} fill={mute}>
        {name}
      </Mono>
      {value ? (
        <Mono x={x + 20} y={y + 140} size={36} fill={valueColor}>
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

/** 「?」の札。枠の右上に付く。 */
export function Badge({ index, y, progress }: { index: number; y: number; progress: number }) {
  const cx = slotX(index) + 248 - 30;
  const cy = y + 60 + 30;
  return (
    <g opacity={progress} transform={`translate(${cx} ${cy}) scale(${0.9 + 0.1 * progress})`}>
      <circle r={22} fill={pink} />
      <text
        fontSize={30}
        fontWeight={700}
        fill={white}
        textAnchor="middle"
        dominantBaseline="central"
      >
        ?
      </text>
    </g>
  );
}
