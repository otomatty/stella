// 場面 1・3・4・5 の共通部品。文と動きの対応は各場面の先頭を参照。
// 色: 本 (Book) = 青、袋の札 (T) = 紫、強調と疑問 = ピンク。会員証は濃い灰色。
// 部品の大きさ [幅,高さ]: 貸出袋 [320,360]、本 [180,240]、会員証 [260,170]、札 [300,100]。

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

export const bagRect: Rect = { x: 800, y: 285, width: 320, height: 360 };

/** 貸出袋。持ち手と、札を掛ける本体。 */
export function Bag({ rect = bagRect, opacity = 1 }: { rect?: Rect; opacity?: number }) {
  return (
    <svg
      viewBox="0 0 320 360"
      style={{ ...position(rect), opacity, overflow: "visible" }}
      role="img"
      aria-label="貸出袋"
    >
      <path
        d="M95 112 C95 14 225 14 225 112"
        fill="none"
        stroke={ink}
        strokeWidth={14}
        strokeLinecap="round"
      />
      <rect
        x={8}
        y={100}
        width={304}
        height={252}
        rx={30}
        fill="#F1F1F4"
        stroke={midGrey}
        strokeWidth={6}
      />
      <rect x={8} y={100} width={304} height={52} rx={26} fill={grey} />
    </svg>
  );
}

/** 本。表紙に題名を重ねる。 */
export function BookItem({ rect, opacity = 1 }: { rect: Rect; opacity?: number }) {
  const scale = rect.width / 180;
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
      <div
        style={{
          ...position({ x: 30 * scale, y: 70 * scale, width: 118 * scale, height: 80 * scale }),
          ...center,
          color: "#fff",
          fontFamily: japanese,
          fontSize: 34 * scale,
          fontWeight: 700,
        }}
      >
        星の庭
      </div>
    </div>
  );
}

/** 会員証。 */
export function MemberCard({ rect, opacity = 1 }: { rect: Rect; opacity?: number }) {
  const scale = rect.width / 260;
  return (
    <div style={{ ...position(rect), opacity }}>
      <svg
        viewBox="0 0 260 170"
        width={rect.width}
        height={rect.height}
        role="img"
        aria-label="会員証"
      >
        <rect x={0} y={0} width={260} height={170} rx={18} fill={darkGrey} />
        <circle cx={62} cy={104} r={32} fill="#fff" />
        <rect x={116} y={84} width={112} height={12} rx={6} fill="#fff" />
        <rect x={116} y={112} width={78} height={12} rx={6} fill="#fff" />
      </svg>
      <div
        style={{
          ...position({ x: 20 * scale, y: 14 * scale, width: 150 * scale, height: 36 * scale }),
          color: "#fff",
          fontFamily: japanese,
          fontSize: 26 * scale,
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        会員証
      </div>
    </div>
  );
}

/** 型の札の中の、型を入れる欄。 */
export function TypeChip({
  rect,
  label,
  color,
  opacity = 1,
  fontSize = 40,
  family = mono,
}: {
  rect: Rect;
  label: string;
  color: string;
  opacity?: number;
  fontSize?: number;
  family?: string;
}) {
  return (
    <div
      style={{
        ...position(rect),
        ...center,
        borderRadius: 16,
        background: color,
        color: "#fff",
        fontFamily: family,
        fontSize,
        fontWeight: 700,
        ...monoStyle,
        opacity,
      }}
    >
      {label}
    </div>
  );
}

/** 袋に付ける札。紫の枠の中に、いま入っているものの札 (青) が入る。空のときは空欄。 */
export function TagCard({
  rect,
  show,
  chipBook,
  chipMember,
}: {
  rect: Rect;
  show: number;
  chipBook: number;
  chipMember: number;
}) {
  const empty = 1 - Math.max(chipBook, chipMember);
  const chip: Rect = { x: 22, y: 11, width: 246, height: 64 };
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
          ...position(chip),
          boxSizing: "border-box",
          border: `4px dashed ${midGrey}`,
          borderRadius: 16,
          opacity: empty,
        }}
      />
      <TypeChip rect={chip} label="本" color={blue} opacity={chipBook} family={japanese} />
      <TypeChip
        rect={chip}
        label="会員証"
        color={blue}
        opacity={chipMember}
        fontSize={36}
        family={japanese}
      />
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
