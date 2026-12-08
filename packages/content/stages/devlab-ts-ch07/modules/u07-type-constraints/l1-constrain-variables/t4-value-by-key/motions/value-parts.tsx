// 4 つの場面の共通部品。文と動きの対応は各場面の先頭を参照。
// 色: 渡す値 = 青、型変数 (K・T[K]) = 紫、強調と警告 = ピンク。ほかは灰色・黒。
// 右の図 (場面 2・3・4) は x=1044 から 1876 まで。コードの枠は x=24、幅 976。

import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#6B6B76";
export const mono = "'JetBrains Mono', 'Noto Sans JP'";
export const monoStyle = { fontVariantLigatures: "none" } as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const easeOut = (progress: number) => 1 - (1 - progress) ** 3;
export const lerp = (a: number, b: number, progress: number) => a + (b - a) * progress;

/** 文ごとの進み具合 (0 〜 1)。`from`・`to` は文の開始からの秒。 */
export function useMotionTime(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const at = beatClock(beats, seconds);
  const progress = (beat: number, from = 0, to = 0.4) =>
    easeOut(interpolate(time, [at(beat, from), at(beat, to)], [0, 1], clamp));
  return { time, progress };
}

export function Canvas({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily="Noto Sans JP"
      fill={ink}
      style={{ backgroundColor: "#fff" }}
    >
      <title>型の札</title>
      {children}
    </svg>
  );
}

/** 図書室の受付の背景 (1920×960。下 120px は字幕の領域)。 */
export function Stage({ children }: { children: ReactNode }) {
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img
        src={desk}
        alt=""
        style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 960 }}
      />
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        fontFamily="Noto Sans JP"
        fill={ink}
        style={{ position: "absolute", left: 0, top: 0 }}
      >
        <title>図書室の受付</title>
        {children}
      </svg>
    </div>
  );
}

/** 型の札 (枠だけ。色は型の種類)。 */
export function TypeChip({
  x,
  y,
  width,
  height = 72,
  label,
  color,
  opacity = 1,
  fontSize = 32,
  frame = 0,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  label: string;
  color: string;
  opacity?: number;
  fontSize?: number;
  frame?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={16}
        fill="#fff"
        stroke={color}
        strokeWidth={5}
      />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        fontWeight={700}
        fontSize={fontSize}
        fill={ink}
        style={monoStyle}
      >
        {label}
      </text>
      <rect
        x={x - 9}
        y={y - 9}
        width={width + 18}
        height={height + 18}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frame}
      />
    </g>
  );
}

/** 値の札 (青の塗り)。`hot` が 1 に近いほどピンクになる。 */
export function ValueChip({
  x,
  y,
  width,
  height = 72,
  label,
  opacity = 1,
  hot = 0,
  fontSize = 32,
  family = mono,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  label: string;
  opacity?: number;
  hot?: number;
  fontSize?: number;
  family?: string;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={height} rx={16} fill={blue} />
      <rect x={x} y={y} width={width} height={height} rx={16} fill={pink} opacity={hot} />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={family}
        fontWeight={700}
        fontSize={fontSize}
        fill="#fff"
        style={monoStyle}
      >
        {label}
      </text>
    </g>
  );
}

/** 引数名の見出し (灰色の等幅)。 */
export function RowLabel({
  x,
  y,
  label,
  opacity = 1,
}: {
  x: number;
  y: number;
  label: string;
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      dominantBaseline="central"
      fontFamily={mono}
      fontWeight={700}
      fontSize={30}
      fill={grey}
      opacity={opacity}
      style={monoStyle}
    >
      {label}
    </text>
  );
}

export function Arrow({
  x1,
  x2,
  y,
  opacity = 1,
}: {
  x1: number;
  x2: number;
  y: number;
  opacity?: number;
}) {
  return (
    <g opacity={opacity} stroke={ink} strokeWidth={5} strokeLinecap="round" fill="none">
      <line x1={x1} y1={y} x2={x2 - 6} y2={y} />
      <path d={`M${x2 - 22} ${y - 14} L${x2} ${y} L${x2 - 22} ${y + 14}`} />
    </g>
  );
}

/** ピンクの帯の札。 */
export function PinkTag({
  x,
  y,
  width,
  label,
  opacity = 1,
}: {
  x: number;
  y: number;
  width: number;
  label: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={52} rx={26} fill={pink} />
      <text
        x={x + width / 2}
        y={y + 26}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={28}
        fontWeight={700}
        fill="#fff"
      >
        {label}
      </text>
    </g>
  );
}

export function Cross({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return (
    <g opacity={opacity} stroke={pink} strokeWidth={9} strokeLinecap="round">
      <line x1={x - 18} y1={y - 18} x2={x + 18} y2={y + 18} />
      <line x1={x + 18} y1={y - 18} x2={x - 18} y2={y + 18} />
    </g>
  );
}

export function Check({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return (
    <circle cx={x} cy={y} r={20} fill="none" stroke={violet} strokeWidth={7} opacity={opacity} />
  );
}
