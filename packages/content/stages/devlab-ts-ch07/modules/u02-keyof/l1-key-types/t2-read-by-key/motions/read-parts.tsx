// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// コード [24,180,976,…] (fontSize 26、1 行 39px。行 n の中心は y = 227.5 + 39n)。
// 右の図は x 1044〜1876 に札を縦に 3 枚 [1044,y,832,190]。Book の札 y=140、key の札 y=400、戻り値の札 y=660。
// 札の中の枠は x = 1060 + 202 × 番号 (0〜3)、幅 190、y+60 から高さ 110。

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

export const cardY = { book: 140, key: 400, result: 660 } as const;
export const fieldNames = ["id", "title", "author", "pages"] as const;
export const fieldTypes = ["number", "string", "string", "number"] as const;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.35) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export function ReadCode({
  time,
  lines,
  lit,
  underlines,
  swaps,
}: {
  time: number;
  lines: string[];
  lit: { at: number; lines: number[] }[];
  underlines?: { line: number; text: string; color: string; from: number; to?: number }[];
  swaps?: { line: number; to: string; at: number }[];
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

export const slotX = (index: number) => 1060 + 202 * index;

/** 札の枠と題。tail は題の続き (mono の同じ並びに足す)。 */
export function CardFrame({
  y,
  color,
  name,
  tail,
  tailOpacity = 1,
  nameWidth,
  opacity = 1,
  glow = 0,
}: {
  y: number;
  color: string;
  name: string;
  tail?: string;
  tailOpacity?: number;
  nameWidth?: number;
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
        <Mono
          x={1068 + (nameWidth ?? name.length * 18)}
          y={y + 32}
          fill={ink}
          opacity={tailOpacity}
        >
          {tail}
        </Mono>
      ) : null}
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
        width={202}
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
        width={190}
        height={110}
        rx={16}
        fill={paper}
        stroke={grey}
        strokeWidth={2}
      />
      {name ? (
        <>
          <Mono x={x + 16} y={y + 94} size={26} fill={mute}>
            {name}
          </Mono>
          <Mono x={x + 16} y={y + 140} size={30} fill={valueColor}>
            {value}
          </Mono>
        </>
      ) : (
        <Mono x={x + 95} y={y + 115} size={30} fill={valueColor} anchor="middle">
          {value}
        </Mono>
      )}
    </g>
  );
}

/** 札と札の間の、上向きの矢印 (下の札から上の札の項目を読む)。 */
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
  const x = slotX(index) + 95;
  return (
    <g opacity={opacity} stroke={color} strokeWidth={6} fill={color} strokeLinecap="round">
      <line x1={x} y1={fromY} x2={x} y2={toY + 14} />
      <polygon points={`${x - 14},${toY + 18} ${x + 14},${toY + 18} ${x},${toY}`} stroke="none" />
    </g>
  );
}

/** 戻り値の札の、まとめた 2 つの型 (string | number)。 */
export function UnionChips({
  y,
  opacity,
  glow = 0,
}: {
  y: number;
  opacity: number;
  glow?: number;
}) {
  const w = 388;
  const xs = [1060, 1468] as const;
  return (
    <g opacity={opacity}>
      {["string", "number"].map((type, i) => (
        <g key={type}>
          <rect
            x={xs[i] - 4}
            y={y + 56}
            width={w + 8}
            height={118}
            rx={20}
            fill="none"
            stroke={pink}
            strokeWidth={5}
            opacity={glow}
          />
          <rect
            x={xs[i]}
            y={y + 60}
            width={w}
            height={110}
            rx={16}
            fill={paper}
            stroke={grey}
            strokeWidth={2}
          />
          <Mono x={xs[i] + w / 2} y={y + 115} size={40} fill={blue} anchor="middle">
            {type}
          </Mono>
        </g>
      ))}
      <Mono x={1458} y={y + 115} size={44} fill={ink} anchor="middle">
        |
      </Mono>
    </g>
  );
}
