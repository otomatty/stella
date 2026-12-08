// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,180,976,446] (fontSize 26、1 行 39px、9 行)。右の図は x 1044〜1876 に型の札を縦に並べる。
// 札 [1044,y,832,190]。札の中の枠は x = 1068 + 268 × 番号 (0〜2)、幅 248、y+60 から高さ 110。
// 色: 青 = counts (数の記録)、紫 = genre (ジャンルの値)、ピンク = 強調。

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

export const countLines = [
  'type Genre = "picture" | "novel" | "guide";',
  'const returned: Genre[] = ["novel", "novel", "guide"];',
  "const counts: Record<Genre, number> = {",
  "  picture: 0, novel: 0, guide: 0,",
  "};",
  "for (const genre of returned) {",
  "  counts[genre]++;",
  "}",
  "console.log(counts);",
];

export function CountCode({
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
      lines={countLines}
      time={time}
      lit={lit}
      underlines={underlines}
    />
  );
}

export function CountCanvas({ children }: { children: ReactNode }) {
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
export const genreNames = ["picture", "novel", "guide"] as const;

/** 札の枠と題 (mono の名前と、任意の続きの文字)。 */
export function CardFrame({
  y,
  color,
  name,
  tail,
  opacity = 1,
}: {
  y: number;
  color: string;
  name: string;
  tail?: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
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

/** 枠 1 つ (名前と、その下の値)。ring でピンクの強調枠、hot で紫の枠。 */
export function Slot({
  index,
  y,
  name,
  value,
  valueColor = ink,
  opacity = 1,
  ring = 0,
  hot = 0,
  x: xOverride,
}: {
  index: number;
  y: number;
  x?: number;
  name?: string;
  value?: string;
  valueColor?: string;
  opacity?: number;
  ring?: number;
  hot?: number;
}) {
  const x = xOverride ?? slotX(index);
  return (
    <g opacity={opacity}>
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
      <rect
        x={x - 4}
        y={y + 56}
        width={256}
        height={118}
        rx={19}
        fill="none"
        stroke={violet}
        strokeWidth={5}
        opacity={hot}
      />
      <rect
        x={x - 4}
        y={y + 56}
        width={256}
        height={118}
        rx={19}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={ring}
      />
      {name ? (
        <Mono x={x + 20} y={y + 94} size={28} fill={mute}>
          {name}
        </Mono>
      ) : null}
      {value ? (
        <Mono x={x + 20} y={y + 140} size={36} fill={valueColor}>
          {value}
        </Mono>
      ) : null}
    </g>
  );
}

/** 枠の中の値。items の opacity で入れ替える (値の位置は Slot の value と同じ)。 */
export function Values({
  x,
  y,
  items,
}: {
  x: number;
  y: number;
  items: { text: string; color: string; opacity: number }[];
}) {
  return (
    <g>
      {items.map((item) => (
        <Mono
          key={item.text}
          x={x + 20}
          y={y + 140}
          size={36}
          fill={item.color}
          opacity={item.opacity}
        >
          {item.text}
        </Mono>
      ))}
    </g>
  );
}
