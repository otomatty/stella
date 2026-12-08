// 場面 2・3 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// 右の図は x 1044〜1876。型の札 [1044,y,832,190]。札の中の枠は x = 1066 + 200 × 番号 (0〜3)、幅 170。
// Book の札 y=170、LABELS の札 y=420 (確かめる場面では y=330)。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#DDDDE2";
export const paper = "#F4F4F7";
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

export const bookNames = ["id", "title", "author", "pages"] as const;
export const bookTypes = ["number", "string", "string", "number"] as const;
export const labelTexts = ["本の番号", "書名", "著者名", "ページ数"] as const;
export const slotX = (index: number) => 1066 + 200 * index;

export const recordLines = [
  "type Book = { id: number; title: string;",
  "  author: string; pages: number };",
  "const LABELS: Record<keyof Book, string> = {",
  '  id: "本の番号", title: "書名",',
  '  author: "著者名", pages: "ページ数",',
  "};",
  "console.log(LABELS.pages); // => ページ数",
];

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

/** 型の札の枠と題。 */
export function CardFrame({
  y,
  color,
  name,
  tail,
  tailOpacity = 1,
  opacity = 1,
  glow = 0,
}: {
  y: number;
  color: string;
  name: string;
  tail?: string;
  tailOpacity?: number;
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
        <Mono x={1068 + name.length * 18} y={y + 32} fill={ink} opacity={tailOpacity}>
          {tail}
        </Mono>
      ) : null}
    </g>
  );
}

/** Book の枠 1 つ (項目名とその型)。 */
export function BookSlot({
  index,
  y,
  opacity = 1,
}: {
  index: number;
  y: number;
  opacity?: number;
}) {
  const x = slotX(index);
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y + 60}
        width={170}
        height={110}
        rx={16}
        fill={paper}
        stroke={grey}
        strokeWidth={2}
      />
      <Mono x={x + 16} y={y + 94} size={26} fill={mute}>
        {bookNames[index]}
      </Mono>
      <Mono x={x + 16} y={y + 140} size={28} fill={ink}>
        {bookTypes[index]}
      </Mono>
    </g>
  );
}

/**
 * LABELS の枠 1 つ。項目名 (key) は常に出し、下に値の型 (type) か見出し (label) を出す。
 * type・label の opacity で出し入れする。
 */
export function LabelSlot({
  index,
  y,
  opacity = 1,
  typeOpacity = 0,
  labelOpacity = 0,
  ring = 0,
}: {
  index: number;
  y: number;
  opacity?: number;
  typeOpacity?: number;
  labelOpacity?: number;
  ring?: number;
}) {
  const x = slotX(index);
  return (
    <g opacity={opacity}>
      <rect
        x={x - 8}
        y={y + 52}
        width={186}
        height={126}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={ring}
      />
      <rect
        x={x}
        y={y + 60}
        width={170}
        height={110}
        rx={16}
        fill={white}
        stroke={violet}
        strokeWidth={3}
      />
      <Mono x={x + 16} y={y + 94} size={26} fill={mute}>
        {bookNames[index]}
      </Mono>
      <Mono x={x + 16} y={y + 140} size={28} fill={violet} opacity={typeOpacity}>
        string
      </Mono>
      <text
        x={x + 16}
        y={y + 140}
        fontSize={30}
        fontWeight={700}
        fill={violet}
        opacity={labelOpacity}
        dominantBaseline="central"
      >
        {labelTexts[index]}
      </text>
    </g>
  );
}
