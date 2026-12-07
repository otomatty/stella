// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,180,976,416] (fontSize 24、1 行 36px、10 行)。右の図は x 1044〜1876 に予定の札を縦に 2 枚。
// 札 [1044,y,832,190]。札の中の棚の枠は x = 1068 + 268 × 番号 (0〜2)、幅 248、y+60 から高さ 110。
// plan の札 y=170、next の札 y=430。棚の枠の中は上に棚の名前、下に題名の札 (高さ 44) を横に並べる。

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

export const planLines = [
  'type Genre = "picture" | "novel" | "guide";',
  "type Plan = Record<Genre, string[]>;",
  "const plan: Plan = {",
  '  picture: ["うみ"], novel: ["雨の本"], guide: ["地図"],',
  "};",
  "function add(plan: Plan, genre: Genre, title: string): Plan {",
  "  return { ...plan, [genre]: [...plan[genre], title] };",
  "}",
  'const next = add(plan, "novel", "月の本");',
  "console.log(plan.novel, next.novel);",
];

export function PlanCode({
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
      fontSize={24}
      lines={planLines}
      time={time}
      lit={lit}
      underlines={underlines}
    />
  );
}

export function ShelfCanvas({ children }: { children: ReactNode }) {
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
export const genres = ["picture", "novel", "guide"] as const;

/** 予定の札の枠と題 (mono の名前と、任意の続きの文字)。glow はピンクの囲み。 */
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

export type Chip = { text: string; color: string; opacity?: number };

const chipWidth = (text: string) => text.length * 26 + 24;

/** 棚の枠 1 つ。上に棚の名前、下に題名の札を横に並べる。frame は枠の色 (省くと灰色)。 */
export function Shelf({
  index,
  y,
  name,
  chips,
  frame,
  frameOpacity = 1,
  glow = 0,
  opacity = 1,
}: {
  index: number;
  y: number;
  name: string;
  chips: Chip[];
  frame?: string;
  frameOpacity?: number;
  glow?: number;
  opacity?: number;
}) {
  const x = slotX(index);
  let cursor = x + 14;
  return (
    <g opacity={opacity}>
      <rect
        x={x - 5}
        y={y + 55}
        width={258}
        height={120}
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
      {frame ? (
        <rect
          x={x}
          y={y + 60}
          width={248}
          height={110}
          rx={16}
          fill="none"
          stroke={frame}
          strokeWidth={5}
          opacity={frameOpacity}
        />
      ) : null}
      <Mono x={x + 20} y={y + 90} size={26} fill={mute}>
        {name}
      </Mono>
      {chips.map((chip) => {
        const width = chipWidth(chip.text);
        const left = cursor;
        cursor += width + 8;
        return (
          <g key={chip.text} opacity={chip.opacity ?? 1}>
            <rect x={left} y={y + 114} width={width} height={44} rx={10} fill={chip.color} />
            <text
              x={left + width / 2}
              y={y + 137}
              fontSize={26}
              fontWeight={700}
              fill={white}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {chip.text}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** 元の予定の棚の中身 (青)。 */
export const baseChips: Record<(typeof genres)[number], string[]> = {
  picture: ["うみ"],
  novel: ["雨の本"],
  guide: ["地図"],
};
