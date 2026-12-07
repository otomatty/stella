// 場面 1・2・3 の共通部品。文と動きの対応は各場面の先頭を参照。
// 色: 本 (Book) = 青、型変数 T = 紫、強調と疑問 = ピンク。会員番号の number は濃い灰色、undefined は灰色。
// 部品の大きさ [幅,高さ]: 本 [150,200]、会員番号の札 [150,130]、取り出す箱 [320,270]。

import type { CSSProperties, ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const darkGrey = "#3A3A44";
export const unknownGrey = "#5B5B66";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#DDDDE2";
export const midGrey = "#C9C9D0";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";
export const monoStyle = { fontVariantLigatures: "none" } as const;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type Rect = { x: number; y: number; width: number; height: number };

export const easeOut = (progress: number) => 1 - (1 - progress) ** 3;
export const easeInOut = (progress: number) => progress ** 2 * (3 - 2 * progress);
export const lerp = (a: number, b: number, progress: number) => a + (b - a) * progress;

export function position({ x, y, width, height }: Rect): CSSProperties {
  return { position: "absolute", left: x, top: y, width, height };
}

export const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

/** 文内の時刻を、短い音声でも動きが終わるように縮めて進み具合 (0 〜 1) を返す。 */
export function useBeatProgress(beats: MotionProps["beats"], seconds: readonly number[]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatClock(beats, seconds);
  return (beat: number, start: number, duration: number) =>
    interpolate(frame / fps, [time(beat, start), time(beat, start + duration)], [0, 1], clamp);
}

export function useSeconds() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}

/** 受付の背景 (1920×960 を上端にそろえる。下 120px は字幕の領域)。 */
export function Stage({ children }: { children: ReactNode }) {
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      {children}
    </div>
  );
}

/** 本。題名は付けない。 */
export function BookItem({ rect, opacity = 1 }: { rect: Rect; opacity?: number }) {
  return (
    <div style={{ ...position(rect), opacity }}>
      <svg viewBox="0 0 180 240" width={rect.width} height={rect.height} role="img" aria-label="本">
        <rect
          x={16}
          y={10}
          width={156}
          height={220}
          rx={14}
          fill="#fff"
          stroke={midGrey}
          strokeWidth={5}
        />
        <rect x={0} y={0} width={158} height={226} rx={14} fill={blue} />
        <rect x={0} y={0} width={20} height={226} rx={10} fill="#1B4FC4" />
      </svg>
    </div>
  );
}

/** 会員番号の札。番号は文字で重ねる。 */
export function NumberCard({
  rect,
  label,
  opacity = 1,
}: {
  rect: Rect;
  label: string;
  opacity?: number;
}) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        borderRadius: 18,
        background: darkGrey,
        color: "#fff",
        fontFamily: mono,
        fontSize: 44,
        fontWeight: 700,
        ...monoStyle,
        opacity,
      }}
    >
      {label}
    </div>
  );
}

export function PinkFrame({
  rect,
  padding = 10,
  opacity,
  dashed = false,
}: {
  rect: Rect;
  padding?: number;
  opacity: number;
  dashed?: boolean;
}) {
  return (
    <div
      style={{
        ...position({
          x: rect.x - padding,
          y: rect.y - padding,
          width: rect.width + 2 * padding,
          height: rect.height + 2 * padding,
        }),
        border: `4px ${dashed ? "dashed" : "solid"} ${pink}`,
        borderRadius: 18,
        boxSizing: "border-box",
        opacity,
      }}
    />
  );
}

/** 図の場面 (コードと図) の SVG の台。 */
export function Diagram({ children }: { children: ReactNode }) {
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

export function appear(x: number, y: number, progress: number) {
  return `translate(${x} ${y}) scale(${0.94 + 0.06 * progress}) translate(${-x} ${-y})`;
}

/** SVG の中の型の欄 (角丸の塗り + 文字)。 */
export function SvgChip({
  x,
  y,
  width,
  height = 64,
  label,
  color,
  opacity = 1,
  fontSize = 40,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  label: string;
  color: string;
  opacity?: number;
  fontSize?: number;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={height} rx={16} fill={color} />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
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

/** 枠だけの札 (空欄は破線)。 */
export function SvgCard({
  x,
  y,
  width,
  height,
  stroke = midGrey,
  dashed = false,
  opacity = 1,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  stroke?: string;
  dashed?: boolean;
  opacity?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={22}
      fill="#fff"
      stroke={stroke}
      strokeWidth={dashed ? 4 : 6}
      strokeDasharray={dashed ? "10 8" : undefined}
      opacity={opacity}
    />
  );
}

export function SvgText({
  x,
  y,
  children,
  fontSize = 34,
  family = mono,
  color = ink,
  opacity = 1,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: ReactNode;
  fontSize?: number;
  family?: string;
  color?: string;
  opacity?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontFamily={family}
      fontWeight={700}
      fontSize={fontSize}
      fill={color}
      opacity={opacity}
      style={monoStyle}
    >
      {children}
    </text>
  );
}

/** 横向きの矢印。`draw` は 0 〜 1。 */
export function HArrow({
  x1,
  x2,
  y,
  draw,
  color = ink,
}: {
  x1: number;
  x2: number;
  y: number;
  draw: number;
  color?: string;
}) {
  const end = lerp(x1, x2, draw);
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

/** 縦向きの矢印 (上から下)。`draw` は 0 〜 1。 */
export function VArrow({
  x,
  y1,
  y2,
  draw,
  color = ink,
}: {
  x: number;
  y1: number;
  y2: number;
  draw: number;
  color?: string;
}) {
  const end = lerp(y1, y2, draw);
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

/** 枠の色 (ピンク) の囲み。SVG 用。 */
export function SvgFrame({
  x,
  y,
  width,
  height,
  opacity,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={18}
      fill="none"
      stroke={pink}
      strokeWidth={5}
      opacity={opacity}
    />
  );
}
