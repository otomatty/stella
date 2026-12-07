// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,180,976,446] (fontSize 26、1 行 39px)。右の図は x 1044〜1876 に札を縦に 3 枚。
// 札 [1044,y,832,190]。札の中の枠は x = 1068 + 200 × 番号 (0〜3)、幅 184、y+60 から高さ 110。
// SHOWN の札 y=150、book の札 y=380、row の札 y=610。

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

export const keyLines = [
  "type Book = { id: number; title: string;",
  "  author: string; pages: number };",
  'const book: Book = { id: 7, title: "月の本",',
  '  author: "山田", pages: 320 };',
  'const SHOWN: readonly (keyof Book)[] = ["title", "author"];',
  "const row = SHOWN.map((key) => book[key]);",
  'console.log(row); // => ["月の本", "山田"]',
];

export function KeyCode({
  time,
  lit,
  underlines,
}: {
  time: number;
  lit: { at: number; lines: number[] }[];
  underlines?: {
    line: number;
    text: string;
    color: string;
    from: number;
    to?: number;
    nth?: number;
  }[];
}) {
  return (
    <CodePane
      x={24}
      y={180}
      width={976}
      fontSize={26}
      lines={keyLines}
      time={time}
      lit={lit}
      underlines={underlines}
    />
  );
}

export function KeyCanvas({ children }: { children: ReactNode }) {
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

const isAscii = (text: string) => /^[\x20-\x7e]*$/.test(text);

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
  children: string;
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      fontFamily={isAscii(children) ? "JetBrains Mono" : "Noto Sans JP"}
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

export const slotX = (index: number) => 1068 + 200 * index;
export const slotCenter = (index: number) => slotX(index) + 92;
export const cardY = { shown: 150, book: 380, row: 610 } as const;

/** 札の枠と題。 */
export function CardFrame({
  y,
  color,
  name,
  tail,
  opacity = 1,
  glow = 0,
  tailOpacity = 1,
}: {
  y: number;
  color: string;
  name: string;
  tail?: string;
  opacity?: number;
  glow?: number;
  tailOpacity?: number;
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
        <Mono x={1068 + name.length * 18 + 6} y={y + 32} fill={ink} opacity={tailOpacity}>
          {tail}
        </Mono>
      ) : null}
    </g>
  );
}

/** 枠 1 つ (上に名前、下に値)。`ring` は枠を囲む色。 */
export function Slot({
  index,
  y,
  name,
  value,
  valueColor = ink,
  opacity = 1,
  dashed = false,
  ring,
  ringOpacity = 1,
  valueOpacity = 1,
}: {
  index: number;
  y: number;
  name: string;
  value?: string;
  valueColor?: string;
  opacity?: number;
  dashed?: boolean;
  ring?: string;
  ringOpacity?: number;
  valueOpacity?: number;
}) {
  const x = slotX(index);
  return (
    <g opacity={opacity}>
      {ring ? (
        <rect
          x={x - 6}
          y={y + 54}
          width={196}
          height={122}
          rx={20}
          fill="none"
          stroke={ring}
          strokeWidth={6}
          opacity={ringOpacity}
        />
      ) : null}
      <rect
        x={x}
        y={y + 60}
        width={184}
        height={110}
        rx={16}
        fill={dashed ? white : paper}
        stroke={dashed ? mute : grey}
        strokeWidth={dashed ? 3 : 2}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      <Mono x={x + 16} y={y + 90} size={26} fill={mute}>
        {name}
      </Mono>
      {value ? (
        <Mono x={x + 16} y={y + 134} size={32} fill={valueColor} opacity={valueOpacity}>
          {value}
        </Mono>
      ) : null}
    </g>
  );
}

/** 札の枠の間をつなぐ矢印。`progress` で伸びる。 */
export function Arrow({
  from,
  to,
  color,
  progress,
  faded = 1,
}: {
  from: [number, number];
  to: [number, number];
  color: string;
  progress: number;
  faded?: number;
}) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const x = x1 + (x2 - x1) * progress;
  const y = y1 + (y2 - y1) * progress;
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g opacity={progress > 0 ? faded : 0}>
      <line x1={x1} y1={y1} x2={x} y2={y} stroke={color} strokeWidth={6} strokeLinecap="round" />
      <g transform={`translate(${x} ${y}) rotate(${angle})`}>
        <path
          d="M-22 -14 L0 0 L-22 14"
          fill="none"
          stroke={color}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}
