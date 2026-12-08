// 場面 1・2 (イラスト) と場面 3・4 (コードと図) の共通部品。
// 色: 本・Book = 青、型変数 T = 紫、強調と疑問 = ピンク。見出し・string は濃い灰色。
// 部品の大きさ [幅,高さ]: 本 [100,150]、返却カート [520,250]、仕分け棚 [760,310]。

import type { CSSProperties, ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatClock } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const darkGrey = "#3A3A44";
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

export const bookSize = { width: 100, height: 150 };

/** 立てた本。背表紙の面にジャンルを重ねる。 */
export function BookItem({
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
    <div style={{ ...position({ x, y, ...bookSize }), opacity }}>
      <svg viewBox="0 0 100 150" width={100} height={150} role="img" aria-label="本">
        <rect x={0} y={0} width={100} height={150} rx={10} fill={blue} />
        <rect x={0} y={0} width={14} height={150} rx={7} fill="#1B4FC4" />
        <rect x={30} y={22} width={52} height={5} rx={2.5} fill="#fff" opacity={0.55} />
      </svg>
      <div
        style={{
          ...position({ x: 26, y: 50, width: 66, height: 70 }),
          ...center,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export const cart = { x: 100, y: 500, width: 520 };

/** 返却カート。本はこの上に立てる (天板の上端 y 500)。 */
export function Cart({ opacity = 1 }: { opacity?: number }) {
  return (
    <svg
      viewBox="0 0 800 330"
      style={{ ...position({ x: 60, y: 300, width: 800, height: 330 }), opacity }}
      role="img"
      aria-label="返却カート"
    >
      <rect
        x={40}
        y={200}
        width={520}
        height={44}
        rx={16}
        fill="#F1F1F4"
        stroke={midGrey}
        strokeWidth={6}
      />
      <rect x={40} y={226} width={520} height={18} rx={9} fill={grey} />
      <path
        d="M560 222 H620 V70"
        fill="none"
        stroke={midGrey}
        strokeWidth={14}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={120} cy={272} r={26} fill={darkGrey} />
      <circle cx={480} cy={272} r={26} fill={darkGrey} />
    </svg>
  );
}

/** 仕分け棚。見出しの板と、2 つの段。 */
export const shelf = { x: 1000, y: 330, width: 760, height: 310 };
export const slotA = { x: 1020, y: 410, width: 340, height: 210 };
export const slotB = { x: 1400, y: 410, width: 340, height: 210 };

export function ShelfBody({ show }: { show: number }) {
  return (
    <svg
      viewBox="0 0 760 310"
      style={{ ...position(shelf), opacity: show, overflow: "visible" }}
      role="img"
      aria-label="仕分け棚"
    >
      <rect
        x={3}
        y={3}
        width={754}
        height={304}
        rx={26}
        fill="#F1F1F4"
        stroke={midGrey}
        strokeWidth={6}
      />
      <rect x={20} y={80} width={340} height={210} rx={14} fill="#E4E4E9" />
      <rect x={400} y={80} width={340} height={210} rx={14} fill="#E4E4E9" />
    </svg>
  );
}

/** 段の見出しの板。 */
export function Heading({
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
        borderRadius: 14,
        background: darkGrey,
        color: "#fff",
        fontFamily: japanese,
        fontSize: 36,
        fontWeight: 700,
        opacity,
      }}
    >
      {label}
    </div>
  );
}

/** 棚の上に掛ける札。「並べる物」と、いま並べている物の欄 (青の「本」)。 */
export function KindTag({ rect, show }: { rect: Rect; show: number }) {
  return (
    <div
      style={{
        ...position(rect),
        boxSizing: "border-box",
        background: "#fff",
        border: `5px solid ${violet}`,
        borderRadius: 22,
        boxShadow: "0 8px 20px rgba(14,14,16,0.18)",
        opacity: show,
        transform: `scale(${0.94 + 0.06 * show})`,
      }}
    >
      <div
        style={{
          ...position({ x: 18, y: 16, width: 150, height: 64 }),
          ...center,
          justifyItems: "start",
          fontFamily: japanese,
          fontSize: 32,
          fontWeight: 700,
          color: ink,
        }}
      >
        並べる物
      </div>
      <div
        style={{
          ...position({ x: 178, y: 16, width: 110, height: 64 }),
          ...center,
          borderRadius: 16,
          background: blue,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 36,
          fontWeight: 700,
        }}
      >
        本
      </div>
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

/** SVG の中の欄 (角丸の塗り + 文字)。 */
export function SvgChip({
  x,
  y,
  width,
  height = 64,
  label,
  color,
  opacity = 1,
  fontSize = 36,
  jp = false,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  label: string;
  color: string;
  opacity?: number;
  fontSize?: number;
  jp?: boolean;
}) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={width} height={height} rx={16} fill={color} />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={jp ? japanese : mono}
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

/** SVG の中の文字。 */
export function Label({
  x,
  y,
  children,
  size = 40,
  opacity = 1,
  anchor = "start",
  jp = false,
  fill = ink,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  opacity?: number;
  anchor?: "start" | "middle";
  jp?: boolean;
  fill?: string;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontFamily={jp ? japanese : mono}
      fontWeight={700}
      fontSize={size}
      fill={fill}
      opacity={opacity}
      style={monoStyle}
    >
      {children}
    </text>
  );
}

export function Frame({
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
