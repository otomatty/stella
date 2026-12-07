import type { ReactNode } from "react";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 色は 3 色まで (青・紫・橙)。強調の枠だけピンク。
export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  amber: "#D97706",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  muted: "#5C5C66",
  faint: "#BDBDC6",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export function textWidth(text: string, font: number) {
  return (
    Array.from(text).reduce((sum, char) => sum + (/[\x20-\x7e]/u.test(char) ? 0.6 : 1), 0) * font
  );
}

/** 文字を載せた角丸の札。中心が (x, y)。 */
export function Pill({
  x,
  y,
  text,
  font = 28,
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
  const width = textWidth(text, font) + 40;
  const height = font + 24;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect x={-width / 2} y={-height / 2} width={width} height={height} rx={14} fill={fill} />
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
        rx={17}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

export function Arrow({
  x1,
  x2,
  y,
  amount = 1,
  color = colors.muted,
}: {
  x1: number;
  x2: number;
  y: number;
  amount?: number;
  color?: string;
}) {
  const tip = x1 + (x2 - x1) * amount;
  const dir = x2 >= x1 ? 1 : -1;
  return (
    <g opacity={Math.min(1, amount * 3)}>
      <path d={`M ${x1} ${y} H ${tip}`} stroke={color} strokeWidth={5} strokeLinecap="round" />
      <path
        d={`M ${tip - 16 * dir} ${y - 13} L ${tip} ${y} L ${tip - 16 * dir} ${y + 13}`}
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={amount > 0.8 ? 1 : 0}
      />
    </g>
  );
}

export function Cross({
  x,
  y,
  amount = 1,
  size = 16,
}: {
  x: number;
  y: number;
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`}
        fill="none"
        stroke={RED}
        strokeWidth={6}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Check({ x, y, amount = 1 }: { x: number; y: number; amount?: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={22} fill={GREEN} />
      <path
        d="M -10 0 L -3 8 L 11 -8"
        fill="none"
        stroke="white"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Appear>
  );
}

/** 問い合わせ 1 通の札。中心が原点。左端の細い帯が色の目印。 */
export function Ticket({
  label,
  color = colors.muted,
  width = 170,
  height = 70,
  font = 26,
}: {
  label: string;
  color?: string;
  width?: number;
  height?: number;
  font?: number;
}) {
  return (
    <g>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={12}
        fill={colors.gray}
      />
      <rect x={-width / 2} y={-height / 2} width={12} height={height} rx={6} fill={color} />
      <text
        x={6}
        y={font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fontFamily={MONO}
        fill={colors.ink}
      >
        {label}
      </text>
    </g>
  );
}

export function Caption({
  x,
  y,
  children,
  size = 28,
  color = colors.ink,
  weight = 600,
  anchor = "middle",
  mono = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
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
    >
      {children}
    </text>
  );
}
