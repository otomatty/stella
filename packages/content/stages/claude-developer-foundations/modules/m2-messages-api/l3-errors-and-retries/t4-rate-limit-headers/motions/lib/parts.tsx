import type { ReactNode } from "react";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  red: "#E5342B",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  faint: "#C9C9D0",
  muted: "#5C5C66",
  ink: "#0E0E10",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

/** 半角を 0.6、全角を 1 として、文字の幅を見積もる。 */
export function textWidth(text: string, font: number) {
  return (
    Array.from(text).reduce((sum, char) => sum + (/[\x20-\x7e]/u.test(char) ? 0.6 : 1), 0) * font
  );
}

/** 文字を載せた角丸の札。中心が (x, y)。`frame` が 1 のとき、ピンクの枠で囲む。 */
export function Pill({
  x,
  y,
  text,
  font = 26,
  fill = colors.gray,
  color = colors.ink,
  mono = false,
  frame = 0,
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  text: string;
  font?: number;
  fill?: string;
  color?: string;
  mono?: boolean;
  frame?: number;
  amount?: number;
  opacity?: number;
}) {
  const width = textWidth(text, font) + 36;
  const height = font + 22;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={12} fill={fill} />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fontFamily={mono ? MONO : undefined}
        fill={color}
      >
        {text}
      </text>
      <rect
        x={-width / 2 - 5}
        y={-height / 2 - 5}
        width={width + 10}
        height={height + 10}
        rx={15}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** 緑の○ (ok) か赤の✕。中心が (x, y)。 */
export function Mark({
  x,
  y,
  kind,
  amount = 1,
  size = 26,
}: {
  x: number;
  y: number;
  kind: "ok" | "ng";
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {kind === "ok" ? (
        <circle r={size} fill="none" stroke={GREEN} strokeWidth={size / 4.5} />
      ) : (
        <path
          d={`M ${-size * 0.65} ${-size * 0.65} L ${size * 0.65} ${size * 0.65} M ${size * 0.65} ${-size * 0.65} L ${-size * 0.65} ${size * 0.65}`}
          fill="none"
          stroke={RED}
          strokeWidth={size / 4.5}
          strokeLinecap="round"
        />
      )}
    </Appear>
  );
}

/** 角丸の枠。中心が (x, y)。 */
export function Box({
  x,
  y,
  width,
  height,
  amount = 1,
  fill = "white",
  stroke = colors.gray,
  strokeWidth = 4,
  dash,
  frame = 0,
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  amount?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  dash?: string;
  frame?: number;
  opacity?: number;
  children?: ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={18}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={dash}
      />
      {children}
      <rect
        x={-width / 2 - 6}
        y={-height / 2 - 6}
        width={width + 12}
        height={height + 12}
        rx={22}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** 中央そろえの 1 行の文字。 */
export function Label({
  x = 0,
  y = 0,
  text,
  size = 30,
  color = colors.ink,
  weight = 600,
  mono = false,
  anchor = "middle",
  opacity = 1,
}: {
  x?: number;
  y?: number;
  text: string;
  size?: number;
  color?: string;
  weight?: number;
  mono?: boolean;
  anchor?: "start" | "middle" | "end";
  opacity?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fontFamily={mono ? MONO : undefined}
      fill={color}
      opacity={opacity}
    >
      {text}
    </text>
  );
}

/** 送り直しの矢印 (輪)。中心 (x, y)、`draw` が 0 から 1 で線が伸びる。 */
export function Loop({
  x,
  y,
  draw,
  color = colors.ink,
  r = 36,
}: {
  x: number;
  y: number;
  draw: number;
  color?: string;
  r?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={Math.min(1, draw * 5)}>
      <path
        d={`M ${-r} 0 A ${r} ${r} 0 1 1 ${r * 0.5} ${r * 0.87}`}
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1 - draw}
      />
      <path
        d={`M ${r * 0.5 + 14} ${r * 0.87 - 20} L ${r * 0.5} ${r * 0.87} L ${r * 0.5 + 24} ${r * 0.87 + 8}`}
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={draw > 0.95 ? 1 : 0}
      />
    </g>
  );
}

/** まっすぐな矢印。from から to。 */
export function Arrow({
  from,
  to,
  color = colors.ink,
  draw = 1,
  width = 6,
  dash,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color?: string;
  draw?: number;
  width?: number;
  dash?: string;
}) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const tipX = from.x + dx * draw;
  const tipY = from.y + dy * draw;
  return (
    <g opacity={Math.min(1, draw * 6)} stroke={color} strokeWidth={width} strokeLinecap="round">
      <path d={`M ${from.x} ${from.y} L ${tipX} ${tipY}`} fill="none" strokeDasharray={dash} />
      <path
        d={`M ${tipX - ux * 22 - uy * 13} ${tipY - uy * 22 + ux * 13} L ${tipX} ${tipY} L ${tipX - ux * 22 + uy * 13} ${tipY - uy * 22 - ux * 13}`}
        fill="none"
        strokeLinejoin="round"
        opacity={draw > 0.9 ? 1 : 0}
      />
    </g>
  );
}

/** 疑問の印 (ピンクの丸に ?)。 */
export function Question({
  x,
  y,
  amount,
  r = 44,
}: {
  x: number;
  y: number;
  amount: number;
  r?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={r} fill={colors.accent} />
      <text y={r * 0.4} textAnchor="middle" fontSize={r * 1.27} fontWeight={700} fill="white">
        ?
      </text>
    </Appear>
  );
}
