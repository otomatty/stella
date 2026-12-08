// 4 つの場面の共通部品。文と動きの対応は各場面の先頭を参照。
// 色: 渡す値 = 青、型変数 T (と、T に決まった型) = 紫、強調 = ピンク。ほかは灰色・黒。
// 右の図は x=1056 から 1876 まで。コードの枠は x=24、幅 1000 (fontSize 24、1 行 36px)。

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
export const paleGrey = "#E4E4EA";
export const mono = "'JetBrains Mono', 'Noto Sans JP'";
export const monoStyle = { fontVariantLigatures: "none" } as const;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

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
      {children}
    </svg>
  );
}

/** 図書室の背景 (1920×960。下 120px は字幕の領域)。 */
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

type Tone = "blue" | "violet" | "grey";

/** 札。blue = 渡す値、violet = 型変数 T に決まった型、grey = number など。`sub` は 2 行目。 */
export function Tile({
  x,
  y,
  width,
  height = 80,
  label,
  sub,
  tone,
  opacity = 1,
  frame = 0,
  dashed = false,
  jp = false,
  fontSize = 38,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  label: string;
  sub?: string;
  tone: Tone;
  opacity?: number;
  frame?: number;
  dashed?: boolean;
  jp?: boolean;
  fontSize?: number;
}) {
  const filled = tone !== "grey" && !dashed;
  const fill = tone === "blue" ? blue : tone === "violet" ? violet : paleGrey;
  const textFill = filled ? "#fff" : ink;
  const family = jp ? "Noto Sans JP" : mono;
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={16}
        fill={dashed ? "#fff" : fill}
        stroke={dashed ? grey : "none"}
        strokeWidth={4}
        strokeDasharray={dashed ? "12 10" : undefined}
      />
      <text
        x={x + width / 2}
        y={y + (sub ? height * 0.36 : height / 2)}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={family}
        fontWeight={700}
        fontSize={fontSize}
        fill={textFill}
        style={monoStyle}
      >
        {label}
      </text>
      {sub ? (
        <text
          x={x + width / 2}
          y={y + height * 0.76}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily={mono}
          fontWeight={500}
          fontSize={26}
          fill={textFill}
          style={monoStyle}
        >
          {sub}
        </text>
      ) : null}
      <rect
        x={x - 10}
        y={y - 10}
        width={width + 20}
        height={height + 20}
        rx={22}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frame}
      />
    </g>
  );
}

/** 札を入れる枠。`title` は枠の見出し (等幅)。 */
export function Card({
  x,
  y,
  width,
  height,
  title,
  note,
  opacity = 1,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  note?: string;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={24}
        fill="#fff"
        stroke={grey}
        strokeWidth={4}
      />
      <text
        x={x + 24}
        y={y + 40}
        dominantBaseline="central"
        fontFamily={mono}
        fontWeight={700}
        fontSize={30}
        style={monoStyle}
      >
        {title}
      </text>
      {note ? (
        <text
          x={x + 24}
          y={y + height - 30}
          dominantBaseline="central"
          fontWeight={700}
          fontSize={28}
          fill={grey}
        >
          {note}
        </text>
      ) : null}
    </g>
  );
}

/** 縦の矢印。`draw` は 0 〜 1。 */
export function VArrow({
  x,
  y1,
  y2,
  draw,
  color,
}: {
  x: number;
  y1: number;
  y2: number;
  draw: number;
  color: string;
}) {
  const end = y1 + (y2 - y1) * draw;
  return (
    <g
      opacity={Math.min(1, draw * 3)}
      stroke={color}
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d={`M${x} ${y1} V${end}`} />
      <path d={`M${x - 18} ${end - 22} L${x} ${end} L${x + 18} ${end - 22}`} />
    </g>
  );
}

/** 横の矢印。`draw` は 0 〜 1。 */
export function HArrow({
  x1,
  x2,
  y,
  draw,
  color,
}: {
  x1: number;
  x2: number;
  y: number;
  draw: number;
  color: string;
}) {
  const end = x1 + (x2 - x1) * draw;
  return (
    <g
      opacity={Math.min(1, draw * 3)}
      stroke={color}
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d={`M${x1} ${y} H${end}`} />
      <path d={`M${end - 22} ${y - 18} L${end} ${y} L${end - 22} ${y + 18}`} />
    </g>
  );
}

/** 文字だけの記号 (＋ や ＝)。 */
export function Sign({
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
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={mono}
      fontWeight={700}
      fontSize={48}
      opacity={opacity}
    >
      {label}
    </text>
  );
}
