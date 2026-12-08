// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,180,976,約 300] (fontSize 26、1 行 39px)。右の図は x 1044〜1876 に関数の札を縦に 3 枚。
// 札 [1044,y,832,190]。札の中の枠は x = 1068 + 268 × 番号 (0〜2)、幅 248、y+60 から高さ 110。
// lendBook の札 y=170、Lender の札 y=400、stub の札 y=630。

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

export const lendLines = [
  "function lendBook(bookId: number, days: number): string {",
  '  return bookId + "番 " + days + "日";',
  "}",
  "type Lender = typeof lendBook;",
  'const stub: Lender = (bookId, days) => "仮の控え";',
  "console.log(stub(7, 14)); // => 仮の控え",
];

export function LendCode({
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
      lines={lendLines}
      time={time}
      lit={lit}
      underlines={underlines}
    />
  );
}

export function LendCanvas({ children }: { children: ReactNode }) {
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

export const slotX = (index: number) => 1068 + 268 * index;
export const slotNames = ["bookId", "days", "戻り値"] as const;
export const slotTypes = ["number", "number", "string"] as const;

/** 札の枠と題。題は mono の名前と、任意の続きの文字。 */
export function CardFrame({
  y,
  color,
  name,
  tail,
  tailColor = ink,
  opacity = 1,
  glow = 0,
}: {
  y: number;
  color: string;
  name: string;
  tail?: string;
  tailColor?: string;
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
        <Mono x={1068 + name.length * 18} y={y + 32} fill={tailColor}>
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
  value,
  valueColor = ink,
  opacity = 1,
  lift = 0,
}: {
  index: number;
  y: number;
  value?: string;
  valueColor?: string;
  opacity?: number;
  /** 上の札から降りてくる動き。0 で定位置、正の値だけ上にずれる。 */
  lift?: number;
}) {
  const x = slotX(index);
  const name = slotNames[index];
  const jp = index === 2;
  return (
    <g opacity={opacity} transform={`translate(0 ${-lift})`}>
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
      {jp ? (
        <text
          x={x + 20}
          y={y + 94}
          fontSize={28}
          fontWeight={700}
          fill={mute}
          dominantBaseline="central"
        >
          {name}
        </text>
      ) : (
        <Mono x={x + 20} y={y + 94} size={28} fill={mute}>
          {name}
        </Mono>
      )}
      {value ? (
        jp && !/^[a-z]+$/.test(value) ? (
          <text
            x={x + 20}
            y={y + 140}
            fontSize={34}
            fontWeight={700}
            fill={valueColor}
            dominantBaseline="central"
          >
            {value}
          </text>
        ) : (
          <Mono x={x + 20} y={y + 140} size={36} fill={valueColor}>
            {value}
          </Mono>
        )
      ) : null}
    </g>
  );
}
