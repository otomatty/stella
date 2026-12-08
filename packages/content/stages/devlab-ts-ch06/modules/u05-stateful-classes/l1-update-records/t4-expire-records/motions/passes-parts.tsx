// 場面 1・2 の共通部品。文と動きの対応は各場面の先頭を参照。
// 場面 1 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域) の文末の主な矩形 [x, y, 幅, 高さ]
// 席の札「北」[330,495,360,150]、「南」[730,495,360,150]、破線の枠 [1130,495,360,150]、時計の札 [1330,400,300,80]。
// 場面 2 の図 (右半分、x 1030 以降)
// 青の札 passes [1030,330,250,70]、配列の枠 [1310,300,560,130]、マス [1360 / 1520, 320, 140, 90]。
// 札 now [1030,190,150,60]、値 [1200,190,120,60]。判定の枠 [1030,470,840,90]。
// 件数の札 [1030,640,170,70]、マス [1220,630,110,90]。紫の札 capacity [1420,640,250,70]、マス [1630,630,110,90]。
// 紫の見出し「戻り値」[1030,770,250,70]、戻り値のマス [1310,760,290,90]、式 [1620,760,250,90]。

import type { CSSProperties, ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";

export const blue = "#2563EB";
export const violet = "#8330C7";
export const pink = "#E62F9A";
export const ink = "#0E0E10";
export const grey = "#DDDDE2";
export const mono = "JetBrains Mono";
export const japanese = "Noto Sans JP";
const white = "#FFFFFF";
const monoStyle = { fontVariantLigatures: "none" } as const;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = (p: number) => 1 - (1 - p) ** 3;
export const easeInOut = (p: number) => p ** 2 * (3 - 2 * p);

export type Rect = { x: number; y: number; width: number; height: number };

export function position({ x, y, width, height }: Rect) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

export const center = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

/** 出る要素は 0.94 倍から等倍へのフェードイン。 */
export function pop(p: number): CSSProperties {
  return { opacity: Math.min(1, p * 1.5), transform: `scale(${0.94 + 0.06 * Math.min(1, p)})` };
}

export function useSeconds() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}

export function useBeatProgress(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  return (index: number, duration = 0.45, delay = 0) => {
    const beat = beats[index];
    const pace = beat ? Math.min(1, Math.max(0.1, beat.end - beat.start) / 1.2) : 1;
    return interpolate(elapsed(index), [delay * pace, (delay + duration) * pace], [0, 1], clamp);
  };
}

export function appear(x: number, y: number, progress: number) {
  return `translate(${x} ${y}) scale(${0.94 + 0.06 * progress}) translate(${-x} ${-y})`;
}

export function Diagram({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      fontFamily={japanese}
      fill={ink}
      style={{ backgroundColor: white }}
    >
      {children}
    </svg>
  );
}

/** 名前の札。青 = slipCodes、紫 = removed と戻り値。 */
export function NameTag({
  x,
  y,
  width,
  color,
  label,
  isMono,
  show,
}: {
  x: number;
  y: number;
  width: number;
  color: string;
  label: string;
  isMono: boolean;
  show: number;
}) {
  const cx = x + width / 2;
  const cy = y + 35;
  return (
    <g opacity={show} transform={appear(cx, cy, show)}>
      <rect x={x} y={y} width={width} height={70} rx={18} fill={color} />
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="central"
        fill={white}
        fontFamily={isMono ? mono : japanese}
        style={monoStyle}
        fontSize={isMono ? 34 : 36}
        fontWeight={isMono ? 400 : 700}
      >
        {label}
      </text>
    </g>
  );
}

/** 角かっこ付きの横長の枠 (配列)。focus はピンクの枠の濃さ。 */
export function ArrayFrame({ box, show, focus = 0 }: { box: Rect; show: number; focus?: number }) {
  const { x, y, width, height } = box;
  const bracket = { fill: "none", stroke: ink, strokeWidth: 6, strokeLinecap: "round" } as const;
  return (
    <g opacity={show} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x - 12}
        y={y - 12}
        width={width + 24}
        height={height + 24}
        rx={30}
        fill="none"
        stroke={pink}
        strokeWidth={6}
        opacity={focus}
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={22}
        fill={white}
        stroke={grey}
        strokeWidth={6}
      />
      <path
        d={`M ${x + 38} ${y + 18} H ${x + 20} V ${y + height - 18} H ${x + 38}`}
        strokeLinejoin="round"
        {...bracket}
      />
      <path
        d={`M ${x + width - 38} ${y + 18} H ${x + width - 20} V ${y + height - 18} H ${x + width - 38}`}
        strokeLinejoin="round"
        {...bracket}
      />
    </g>
  );
}

export const seatSize = { width: 360, height: 150 };
export const seatY = 495;

/** 白地に細い枠の横長の札 (席)。 */
export function SeatCard({
  x,
  name,
  deadline,
  p = 1,
  deadlineP = 0,
  fade = 0,
}: {
  x: number;
  name: string;
  deadline: string;
  p?: number;
  deadlineP?: number;
  fade?: number;
}) {
  return (
    <div
      style={{
        ...position({ x, y: seatY, ...seatSize }),
        ...pop(p),
        opacity: Math.min(1, p * 1.5),
        boxSizing: "border-box",
        borderRadius: 16,
        background: `rgb(${255 - 18 * fade}, ${255 - 18 * fade}, ${255 - 15 * fade})`,
        border: "3px solid #9A9AA4",
      }}
    >
      <div
        style={{
          ...position({ x: 0, y: 14, width: seatSize.width - 6, height: 70 }),
          ...center,
          color: ink,
          opacity: 1 - 0.6 * fade,
          fontFamily: japanese,
          fontSize: 60,
          fontWeight: 700,
        }}
      >
        {name}
      </div>
      <div
        style={{
          ...position({ x: 0, y: 92, width: seatSize.width - 6, height: 44 }),
          ...center,
          color: ink,
          fontFamily: japanese,
          fontSize: 34,
          opacity: Math.min(1, deadlineP * 1.5) * (1 - 0.6 * fade),
        }}
      >
        {deadline}
      </div>
    </div>
  );
}

export function EmptySeat({ x, p }: { x: number; p: number }) {
  return (
    <div
      style={{
        ...position({ x, y: seatY, ...seatSize }),
        ...pop(p),
        boxSizing: "border-box",
        borderRadius: 16,
        background: white,
        border: `4px dashed ${pink}`,
      }}
    />
  );
}

export function ClockCard({ x, y, p }: { x: number; y: number; p: number }) {
  return (
    <div
      style={{
        ...position({ x, y, width: 300, height: 80 }),
        ...pop(p),
        ...center,
        boxSizing: "border-box",
        borderRadius: 14,
        background: white,
        border: "3px solid #9A9AA4",
        color: ink,
        fontFamily: japanese,
        fontSize: 38,
        fontWeight: 700,
      }}
    >
      いま 30 分
    </div>
  );
}

export const codeLines = [
  "  acceptAt(now: number): boolean {",
  "    this.passes = this.passes.filter(",
  "      (pass) => pass.expiresAt > now,",
  "    );",
  "    return this.passes.length < this.capacity;",
  "  }",
];
export const codePane = { x: 24, y: 300, width: 976, fontSize: 30 };

export const blueBox: Rect = { x: 1310, y: 300, width: 560, height: 130 };
export const cellSize = { width: 140, height: 90 };
export const slotX = [1360, 1520] as const;
export const cellY = 320;

/** 値のマス。 */
export function ValueBox({
  x,
  y,
  width,
  height = 90,
  show,
  label,
  color = grey,
  size = 44,
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  show: number;
  label: string;
  color?: string;
  size?: number;
}) {
  return (
    <g opacity={show} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={18}
        fill={white}
        stroke={color}
        strokeWidth={5}
      />
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={size}
        fontWeight={700}
      >
        {label}
      </text>
    </g>
  );
}

/** 記録のマス ("北 30")。 */
export function PassCell({
  x,
  opacity,
  label,
  grey: dim = 0,
}: {
  x: number;
  opacity: number;
  label: string;
  grey?: number;
}) {
  const y = cellY;
  return (
    <g
      opacity={opacity * (1 - 0.65 * dim)}
      transform={appear(x + cellSize.width / 2, y + cellSize.height / 2, opacity)}
    >
      <rect
        x={x}
        y={y}
        width={cellSize.width}
        height={cellSize.height}
        rx={14}
        fill={dim > 0.5 ? grey : "#F4F4F6"}
        stroke={grey}
        strokeWidth={3}
      />
      <text
        x={x + cellSize.width / 2}
        y={y + cellSize.height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={japanese}
        fontSize={38}
        fontWeight={700}
      >
        {label}
      </text>
    </g>
  );
}

export function Stage({ children }: { children: ReactNode }) {
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: white }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      {children}
    </div>
  );
}

export function Frame({
  rect,
  opacity,
  color = pink,
  dashed = false,
}: {
  rect: Rect;
  opacity: number;
  color?: string;
  dashed?: boolean;
}) {
  return (
    <div
      style={{
        ...position(rect),
        border: `4px ${dashed ? "dashed" : "solid"} ${color}`,
        borderRadius: 14,
        boxSizing: "border-box",
        opacity,
      }}
    />
  );
}
