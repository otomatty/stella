// 場面 1・2 の共通部品。文と動きの対応は各場面の先頭を参照。
// 場面 1 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域) の文末の主な矩形 [x, y, 幅, 高さ]
// 左のトレー [300,560,480,100]、控え「R4」[330,470,120,150]、「R2」[480,470,120,150]、「R7」[630,470,120,150]。
// 青の付箋 slipCodes [320,384,280,68]。
// 場面 2 の図 (右半分、x 1030 以降)
// 青の札 slipCodes [1030,330,250,70]、配列の枠 [1310,300,560,130]、マス [1360 / 1520 / 1680, 320, 140, 90]。
// 紫の札 removed [1030,510,250,70]、配列の枠 [1310,480,560,130]。
// 紫の見出し「戻り値」[1030,705,250,70]、戻り値のマス [1310,670,290,140]。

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

// ---- 場面 1 (たとえ。HTML) ----

export const trayX = 300;
export const dishX = 1100;
export const slipY = 470;
export const slipSize = { width: 120, height: 150 };
export const slipXs = [330, 480, 630] as const;

export function Stage({ children }: { children: ReactNode }) {
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: white }}>
      <Img src={desk} alt="" style={position({ x: 0, y: 0, width: 1920, height: 960 })} />
      {children}
    </div>
  );
}

export function TrayBack({ x, p, dashed = false }: { x: number; p: number; dashed?: boolean }) {
  return (
    <div
      style={{
        ...position({ x, y: 560, width: 480, height: 100 }),
        ...pop(p),
        boxSizing: "border-box",
        borderRadius: 20,
        background: dashed ? "transparent" : grey,
        border: dashed ? "4px dashed #9A9AA4" : "4px solid #C3C3CB",
      }}
    />
  );
}

/** 控えの手前に重ねる、トレーの縁。 */
export function TrayLip({ x, p }: { x: number; p: number }) {
  return (
    <div
      style={{
        ...position({ x, y: 610, width: 480, height: 50 }),
        ...pop(p),
        boxSizing: "border-box",
        borderRadius: "0 0 20px 20px",
        background: grey,
        border: "4px solid #C3C3CB",
        borderTop: "none",
      }}
    />
  );
}

/** 白地に細い枠の縦長の札 (控え)。 */
export function Slip({
  x,
  y = slipY,
  label,
  p = 1,
}: {
  x: number;
  y?: number;
  label: string;
  p?: number;
}) {
  return (
    <div
      style={{
        ...position({ x, y, ...slipSize }),
        ...pop(p),
        boxSizing: "border-box",
        borderRadius: 12,
        background: white,
        border: "2px solid #9A9AA4",
      }}
    >
      <div
        style={{
          ...position({ x: 0, y: 24, width: slipSize.width - 4, height: 56 }),
          ...center,
          color: ink,
          fontFamily: mono,
          fontSize: 46,
          fontWeight: 700,
          ...monoStyle,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export function Note({
  name,
  color,
  x,
  y = 384,
  p,
  width,
}: {
  name: string;
  color: string;
  x: number;
  y?: number;
  p: number;
  width: number;
}) {
  return (
    <div
      style={{
        ...position({ x, y, width, height: 68 }),
        ...center,
        borderRadius: 6,
        background: color,
        color: white,
        fontFamily: mono,
        fontSize: 36,
        ...monoStyle,
        opacity: Math.min(1, p * 1.5),
        transform: `rotate(-3deg) scale(${0.94 + 0.06 * Math.min(1, p)})`,
      }}
    >
      {name}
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

// ---- 場面 2 (コードと図。SVG) ----

export const codeLines = [
  "class HoldSlipTray {",
  '  private readonly slipCodes = ["R4", "R2", "R7"];',
  "  takeSecond(): string | undefined {",
  "    const removed = this.slipCodes.splice(1, 1);",
  "    return removed[0];",
  "  }",
  "}",
];
export const codePane = { x: 24, y: 257, width: 976, fontSize: 30 };

export const blueBox: Rect = { x: 1310, y: 300, width: 560, height: 130 };
export const violetBox: Rect = { x: 1310, y: 480, width: 560, height: 130 };
export const returnBox: Rect = { x: 1310, y: 670, width: 290, height: 140 };
export const cellSize = { width: 140, height: 90 };
export const slotX = [1360, 1520, 1680] as const;
export const blueCellY = 320;
export const violetCellY = 500;
export const returnCell = { x: 1360, y: 695 };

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

/** 戻り値のマス。紫の細い縁。 */
export function ReturnFrame({ show }: { show: number }) {
  const { x, y, width, height } = returnBox;
  return (
    <g opacity={show} transform={appear(x + width / 2, y + height / 2, show)}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={22}
        fill={white}
        stroke={violet}
        strokeWidth={5}
      />
    </g>
  );
}

/** 要素のマス ("R2")。 */
export function Cell({
  x,
  y,
  opacity,
  label,
}: {
  x: number;
  y: number;
  opacity: number;
  label: string;
}) {
  return (
    <g
      opacity={opacity}
      transform={appear(x + cellSize.width / 2, y + cellSize.height / 2, opacity)}
    >
      <rect
        x={x}
        y={y}
        width={cellSize.width}
        height={cellSize.height}
        rx={14}
        fill="#F4F4F6"
        stroke={grey}
        strokeWidth={3}
      />
      <text
        x={x + cellSize.width / 2}
        y={y + cellSize.height / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily={mono}
        style={monoStyle}
        fontSize={44}
        fontWeight={700}
      >
        {`"${label}"`}
      </text>
    </g>
  );
}

/** 添字の小さな数字。 */
export function IndexLabel({
  slot,
  label,
  opacity,
  hot,
}: {
  slot: number;
  label: string;
  opacity: number;
  hot: number;
}) {
  return (
    <text
      x={slotX[slot] + cellSize.width / 2}
      y={262}
      opacity={opacity}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={mono}
      style={monoStyle}
      fontSize={34}
      fontWeight={700}
      fill={hot > 0.5 ? pink : "#6B6B76"}
    >
      {label}
    </text>
  );
}
