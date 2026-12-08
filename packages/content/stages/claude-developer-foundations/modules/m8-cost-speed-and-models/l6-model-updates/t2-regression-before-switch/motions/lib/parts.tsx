import type { ReactNode } from "react";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 名前と色の対応は動画 1 本で 2 色。現行のモデル = 青、候補のモデル = 紫。強調はピンクの枠だけ。
export const colors = {
  old: "#2563EB",
  next: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  mute: "#5C5C66",
  ink: "#0E0E10",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';
export const OLD_ID = "claude-opus-4-5-20251101";
export const NEW_ID = "claude-opus-5-5";

const advance = (char: string) => (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1);
export const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((sum, char) => sum + advance(char), 0) * font;

export function Focus({
  x,
  y,
  width,
  height,
  amount,
  radius = 14,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  amount: number;
  radius?: number;
}) {
  return (
    <rect
      x={x - 5}
      y={y - 5}
      width={width + 10}
      height={height + 10}
      rx={radius}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

export function Label({
  x,
  y,
  size = 30,
  weight = 400,
  fill = colors.ink,
  anchor = "start",
  mono = false,
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      textAnchor={anchor}
      fontFamily={mono ? MONO : undefined}
      opacity={opacity}
    >
      {children}
    </text>
  );
}

/** ID の札。原点は札の中心。dashed は「まだ決まっていない次のモデル」の枠。 */
export function IdChip({
  text,
  x,
  y,
  fill,
  font = 30,
  amount = 1,
  opacity = 1,
  mono = true,
  dashed = false,
}: {
  text: string;
  x: number;
  y: number;
  fill: string;
  font?: number;
  amount?: number;
  opacity?: number;
  mono?: boolean;
  dashed?: boolean;
}) {
  const width = widthOf(text, font) + 44;
  const height = font + 22;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={12}
        fill={dashed ? "white" : fill}
        stroke={dashed ? fill : "none"}
        strokeWidth={dashed ? 4 : 0}
        strokeDasharray={dashed ? "12 8" : undefined}
      />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontFamily={mono ? MONO : undefined}
        fontSize={font}
        fontWeight={600}
        fill={dashed ? fill : "white"}
      >
        {text}
      </text>
    </Appear>
  );
}

export function Card({
  x,
  y,
  w,
  h,
  amount = 1,
  opacity = 1,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount?: number;
  opacity?: number;
  children?: ReactNode;
}) {
  return (
    <Appear x={x + w / 2} y={y + h / 2} amount={amount} opacity={opacity}>
      <g transform={`translate(${-(x + w / 2)} ${-(y + h / 2)})`}>
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          rx={20}
          fill="white"
          stroke={colors.gray}
          strokeWidth={5}
        />
        {children}
      </g>
    </Appear>
  );
}

export function Cross({ x, y, amount = 1 }: { x: number; y: number; amount?: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d="M -18 -18 L 18 18 M 18 -18 L -18 18"
        fill="none"
        stroke={RED}
        strokeWidth={7}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Ring({ x, y, amount = 1 }: { x: number; y: number; amount?: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={22} fill="none" stroke={GREEN} strokeWidth={6} />
    </Appear>
  );
}

export function PhoneIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-26} y={-44} width={52} height={88} rx={12} fill="#1A1A1E" />
      <rect x={-20} y={-34} width={40} height={60} rx={6} fill="white" />
      <rect x={-8} y={32} width={16} height={5} rx={2.5} fill="#3A3A42" />
    </g>
  );
}

export function MoonIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={36} fill="#1A1A1E" />
      <circle cx={16} cy={-12} r={31} fill="white" />
      <circle cx={34} cy={-30} r={4} fill="#1A1A1E" />
    </g>
  );
}

export function MailIcon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-48}
        y={-34}
        width={96}
        height={68}
        rx={8}
        fill="white"
        stroke={colors.ink}
        strokeWidth={5}
      />
      <path
        d="M -48 -30 L 0 6 L 48 -30"
        fill="none"
        stroke={colors.ink}
        strokeWidth={5}
        strokeLinejoin="round"
      />
    </g>
  );
}

export function QuestionMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={28} fill="white" stroke={colors.accent} strokeWidth={5} />
      <text y={12} textAnchor="middle" fontSize={36} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

export function Pass({ x, y, amount = 1 }: { x: number; y: number; amount?: number }) {
  return <Ring x={x} y={y} amount={amount} />;
}

export function SlipIcon({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-64}
        y={-76}
        width={128}
        height={152}
        rx={10}
        fill="white"
        stroke={colors.ink}
        strokeWidth={5}
      />
      <path
        d="M -40 -44 H 40 M -40 -16 H 40 M -40 12 H 10"
        stroke={colors.gray}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path
        d="M -40 44 q 12 -22 24 0 t 24 0 t 24 0"
        fill="none"
        stroke={colors.mute}
        strokeWidth={5}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Arrow({
  x1,
  x2,
  y,
  amount,
}: {
  x1: number;
  x2: number;
  y: number;
  amount: number;
}) {
  return (
    <g opacity={amount}>
      <path d={`M ${x1} ${y} H ${x2}`} stroke={colors.mute} strokeWidth={6} strokeLinecap="round" />
      <path
        d={`M ${x2 - 18} ${y - 18} L ${x2} ${y} L ${x2 - 18} ${y + 18}`}
        fill="none"
        stroke={colors.mute}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
