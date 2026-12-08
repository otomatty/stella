// 場面 2〜4 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,200,976,368] (fontSize 26、1 行 39px、8 行)。右の図は x 1044〜1876 に値や型の札を縦に並べる。
// 札 [1044,y,832,190]。札の中の枠は x = 1068 + 400 × 番号 (0〜1)、幅 380、y+60 から高さ 110。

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
export const white = "#FFFFFF";
const mono = "'JetBrains Mono', 'Noto Sans JP'";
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

/** 場面 2〜4 で同じに見せるコード。場面 3・4 は前の場面の終わりの状態から始める。 */
export const baseLines = [
  "type LoanCard = { title: string; days: number };",
  'const loan: LoanCard = { title: "森の本", days: 14 };',
  "function renew(card: LoanCard): LoanCard {",
  "  card.days = 21;",
  "  return card;",
  "}",
  "renew(loan);",
  "console.log(loan.days); // => 21",
];

export const readonlyHead = "function renew(card: Readonly<LoanCard>): LoanCard {";
export const spreadLine = "  return { ...card, days: 21 };";

export function LoanCode({
  lines,
  time,
  lit,
  underlines,
  swaps,
}: {
  lines: readonly string[];
  time: number;
  lit: { at: number; lines: number[] }[];
  underlines?: { line: number; text: string; color: string; from: number; to?: number }[];
  swaps?: { line: number; to: string; at: number }[];
}) {
  return (
    <CodePane
      x={24}
      y={200}
      width={976}
      fontSize={26}
      lines={lines}
      time={time}
      lit={lit}
      underlines={underlines}
      swaps={swaps}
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
      fontFamily={mono}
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

export const slotX = (index: number) => 1068 + 400 * index;
export const slotNames = ["title", "days"] as const;

/** 札の枠と題。題は mono の名前と、任意の続きの文字。 */
export function CardFrame({
  y,
  color,
  name,
  tail,
  opacity = 1,
  glow = 0,
  dashed = false,
}: {
  y: number;
  color: string;
  name: string;
  tail?: string;
  opacity?: number;
  glow?: number;
  dashed?: boolean;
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
        strokeDasharray={dashed ? "12 8" : undefined}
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
}: {
  index: number;
  y: number;
  name: string;
  value?: string;
  valueColor?: string;
  opacity?: number;
  dashed?: boolean;
}) {
  const x = slotX(index);
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y + 60}
        width={380}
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
    </g>
  );
}

/** 錠の札。枠の右上に付く。 */
export function Lock({ index, y, progress }: { index: number; y: number; progress: number }) {
  const cx = slotX(index) + 380 - 30;
  const cy = y + 60 + 30;
  return (
    <g opacity={progress} transform={`translate(${cx} ${cy}) scale(${0.9 + 0.1 * progress})`}>
      <circle r={22} fill={pink} />
      <rect x={-9} y={-2} width={18} height={13} rx={3} fill={white} />
      <path
        d="M-5 -2 V-6 a5 5 0 0 1 10 0 V-2"
        fill="none"
        stroke={white}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </g>
  );
}

/** カードに付ける名前の札 (変数名)。 */
export function Chip({
  x,
  y,
  color,
  text,
  opacity = 1,
  ring = 0,
}: {
  x: number;
  y: number;
  color: string;
  text: string;
  opacity?: number;
  ring?: number;
}) {
  const width = text.length * 20 + 48;
  return (
    <g opacity={opacity}>
      <rect
        x={x - 6}
        y={y - 6}
        width={width + 12}
        height={64}
        rx={32}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={ring}
      />
      <rect x={x} y={y} width={width} height={52} rx={26} fill={color} />
      <Mono x={x + width / 2} y={y + 26} size={28} fill={white} anchor="middle">
        {text}
      </Mono>
      <path d={`M${x + width / 2} ${y + 52} v 14`} stroke={color} strokeWidth={5} />
    </g>
  );
}

/** 札の下の帯。 */
export function Pill({
  y,
  text,
  color,
  opacity,
}: {
  y: number;
  text: string;
  color: string;
  opacity: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={1044} y={y} width={832} height={64} rx={32} fill={color} />
      <text
        x={1460}
        y={y + 32}
        fontSize={30}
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
