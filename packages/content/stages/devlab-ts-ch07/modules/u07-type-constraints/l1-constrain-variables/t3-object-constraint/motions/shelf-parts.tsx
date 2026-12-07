// 5 つの場面の共通部品。文と動きの対応は各場面の先頭を参照。
// 色: 渡す値 = 青、型変数 T = 紫、強調と警告 = ピンク。ほかは灰色・黒。
// 右の図 (場面 2・3・4) は x=1056 から 1876 まで。コードの枠は x=24、幅 1000。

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
export const lightGrey = "#C9C9D0";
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

/** 図書室の机の背景 (1920×960。下 120px は字幕の領域)。 */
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
        <title>図書室の机</title>
        {children}
      </svg>
    </div>
  );
}

/** 値の札 (青)。`frame` が 0 より大きいとピンクの枠で囲む。 */
export function ValueCard({
  x,
  y,
  width,
  height = 96,
  label,
  fontSize = 40,
  opacity = 1,
  frame = 0,
  family = mono,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  label: string;
  fontSize?: number;
  opacity?: number;
  frame?: number;
  family?: string;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={height} rx={18} fill={blue} />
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
      <rect
        x={x - 10}
        y={y - 10}
        width={width + 20}
        height={height + 20}
        rx={24}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frame}
      />
    </g>
  );
}

/** 型変数 T の箱 (紫の枠)。`title` は箱の見出し、`caption` は箱の中の説明。 */
export function TBox({
  x,
  y,
  width,
  height,
  caption,
  captionMono = false,
  captionOpacity = 1,
  opacity = 1,
  frame = 0,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  caption: string;
  captionMono?: boolean;
  captionOpacity?: number;
  opacity?: number;
  frame?: number;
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
        stroke={violet}
        strokeWidth={6}
      />
      <rect x={x + 24} y={y + 24} width={72} height={72} rx={16} fill={violet} />
      <text
        x={x + 60}
        y={y + 60}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        fontWeight={700}
        fontSize={48}
        fill="#fff"
        style={monoStyle}
      >
        T
      </text>
      <text
        x={x + 124}
        y={y + 60}
        dominantBaseline="central"
        fontFamily={captionMono ? mono : "Noto Sans JP"}
        fontWeight={700}
        fontSize={captionMono ? 36 : 38}
        opacity={captionOpacity}
        style={monoStyle}
      >
        {caption}
      </text>
      <rect
        x={x - 10}
        y={y - 10}
        width={width + 20}
        height={height + 20}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frame}
      />
    </g>
  );
}

/** 小さな札 (ピンクの塗り)。 */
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

/** コードの共通部分 (4 つの場面で同じコードを使う)。 */
export const shelfCode = [
  'const book = { title: "月の本" };',
  "function withShelf<T extends object>(",
  "  item: T,",
  "  shelf: string,",
  "): T & { shelf: string } {",
  "  return { ...item, shelf };",
  "}",
  'const tagged = withShelf(book, "B2");',
  "console.log(tagged.title, tagged.shelf);",
] as const;
export const codeX = 24;
export const codeY = 300;
export const codeWidth = 1000;
export const codeFont = 28;

/** 型の札。`tone` が violet なら T (紫の塗り)、grey なら足す項目の型 (灰色の枠)。 */
export function TypeCard({
  x,
  y,
  width,
  height = 76,
  label,
  tone,
  opacity = 1,
  frame = 0,
  fontSize = 32,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  label: string;
  tone: "violet" | "grey";
  opacity?: number;
  frame?: number;
  fontSize?: number;
}) {
  const filled = tone === "violet";
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={18}
        fill={filled ? violet : "#fff"}
        stroke={filled ? violet : grey}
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
        fill={filled ? "#fff" : ink}
        style={monoStyle}
      >
        {label}
      </text>
      <rect
        x={x - 9}
        y={y - 9}
        width={width + 18}
        height={height + 18}
        rx={24}
        fill="none"
        stroke={pink}
        strokeWidth={5}
        opacity={frame}
      />
    </g>
  );
}

/** 型の札どうしをつなぐ記号 (&)。 */
export function AndSign({
  x,
  y,
  opacity = 1,
  frame = 0,
}: {
  x: number;
  y: number;
  opacity?: number;
  frame?: number;
}) {
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={32} fill={frame > 0 ? pink : "#fff"} stroke={pink} strokeWidth={5} />
      <text
        x={x}
        y={y + 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        fontWeight={700}
        fontSize={40}
        fill={frame > 0 ? "#fff" : pink}
        style={monoStyle}
      >
        &amp;
      </text>
    </g>
  );
}
