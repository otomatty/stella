// 場面 2〜4 (コードと図) の共通部品。文と動きの対応は各場面の先頭を参照。
// 右の図の矩形 [x, y, 幅, 高さ]
// 上のパネル [1044,200,832,200]、下のパネル [1044,470,832,200]、間の札 [1204,414,512,52]。
// 札の格子: 左の列 x=1068、列の間隔 266、幅 250、高さ 76。y はパネルの上端から 90。

import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const mute = "#6B6B75";
const white = "#FFFFFF";
const paper = "#F4F4F7";
const mono = "'JetBrains Mono', 'Noto Sans JP'";
const monoStyle = { fontVariantLigatures: "none" } as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const topY = 200;
export const bottomY = 470;
const panelX = 1044;
const panelWidth = 832;

export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.4) =>
    interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp);
  return { time, progress };
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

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

export function Panel({
  top,
  title,
  color,
  opacity = 1,
}: {
  top: number;
  title: string;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={panelX}
        y={top}
        width={panelWidth}
        height={200}
        rx={24}
        fill={white}
        stroke={color}
        strokeWidth={4}
      />
      <text
        x={panelX + 24}
        y={top + 38}
        fontFamily={mono}
        fontSize={28}
        fontWeight={700}
        fill={color}
        dominantBaseline="central"
        style={monoStyle}
      >
        {title}
      </text>
    </g>
  );
}

export type ChipKind = "type" | "value" | "nullish";
const kindColor: Record<ChipKind, string> = { type: violet, value: blue, nullish: mute };

/** 札。slot は左から 0〜2。hot はピンクの強調、ghost は抜けた跡 (破線)。 */
export function Chip({
  top,
  slot,
  label,
  kind,
  opacity = 1,
  hot = 0,
  ghost = 0,
}: {
  top: number;
  slot: number;
  label: string;
  kind: ChipKind;
  opacity?: number;
  hot?: number;
  ghost?: number;
}) {
  const x = 1068 + 266 * slot;
  const y = top + 90;
  const base = kindColor[kind];
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={250}
        height={76}
        rx={16}
        fill={ghost > 0.5 ? white : paper}
        stroke={ghost > 0.5 || hot > 0.5 ? pink : base}
        strokeWidth={hot > 0.5 || ghost > 0.5 ? 5 : 3}
        strokeDasharray={ghost > 0.5 ? "12 9" : undefined}
        opacity={ghost > 0.5 ? 0.9 : 1}
      />
      <text
        x={x + 125}
        y={y + 38}
        fontFamily={mono}
        fontSize={32}
        fontWeight={700}
        fill={ghost > 0.5 || hot > 0.5 ? pink : base}
        textAnchor="middle"
        dominantBaseline="central"
        opacity={ghost > 0.5 ? 0.55 : 1}
        style={monoStyle}
      >
        {label}
      </text>
    </g>
  );
}

/** パネルの間の札。 */
export function Banner({
  text,
  color,
  opacity = 1,
}: {
  text: string;
  color: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={1204}
        y={414}
        width={512}
        height={52}
        rx={14}
        fill={white}
        stroke={color}
        strokeWidth={3}
      />
      <text
        x={1460}
        y={440}
        fontFamily={mono}
        fontSize={26}
        fontWeight={700}
        fill={color}
        textAnchor="middle"
        dominantBaseline="central"
        style={monoStyle}
      >
        {text}
      </text>
    </g>
  );
}

export function Ring({
  x,
  y,
  w,
  h,
  opacity,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  opacity: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={20}
      fill="none"
      stroke={pink}
      strokeWidth={5}
      opacity={opacity}
    />
  );
}
