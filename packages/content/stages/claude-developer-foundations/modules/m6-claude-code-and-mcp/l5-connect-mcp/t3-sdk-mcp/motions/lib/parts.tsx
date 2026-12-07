import type { ReactNode } from "react";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 同じ名前は同じ色: アプリ = 青、MCP サーバー = 紫、強調 = ピンク。
export const colors = {
  app: "#2563EB",
  server: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  error: RED,
  ok: GREEN,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export type Point = { x: number; y: number };

/** 半角を 0.6、全角を 1 として数えた文字列の幅。 */
export function textWidth(text: string, font: number) {
  return Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;
}

/** 中心を (x, y) に置く札。title は日本語、sub は等幅の識別子など。 */
export function Box({
  x,
  y,
  w,
  h,
  color,
  title,
  sub,
  amount = 1,
  opacity = 1,
  solid = false,
  dashed = false,
  font = 32,
  subFont = 26,
  frame = 0,
  mono = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  title: string;
  sub?: string;
  amount?: number;
  opacity?: number;
  solid?: boolean;
  dashed?: boolean;
  font?: number;
  subFont?: number;
  frame?: number;
  mono?: boolean;
}) {
  const ink = solid ? "white" : colors.ink;
  const titleY = sub ? -h * 0.1 : font * 0.35;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={18}
        fill={solid ? color : "white"}
        stroke={color}
        strokeWidth={5}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      <text
        y={titleY}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fontFamily={mono ? MONO : undefined}
        fill={ink}
      >
        {title}
      </text>
      {sub ? (
        <text
          y={h * 0.26}
          textAnchor="middle"
          fontSize={subFont}
          fontFamily={MONO}
          fill={solid ? "white" : color}
        >
          {sub}
        </text>
      ) : null}
      <rect
        x={-w / 2 - 10}
        y={-h / 2 - 10}
        width={w + 20}
        height={h + 20}
        rx={24}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** 小さな札。幅は文字数から決まる。 */
export function Chip({
  x,
  y,
  text,
  color,
  solid = false,
  font = 28,
  amount = 1,
  opacity = 1,
  mono = false,
  frame = 0,
  dashed = false,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  solid?: boolean;
  font?: number;
  amount?: number;
  opacity?: number;
  mono?: boolean;
  frame?: number;
  dashed?: boolean;
}) {
  const w = textWidth(text, font) + 44;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-font * 0.95}
        width={w}
        height={font * 1.9}
        rx={14}
        fill={solid ? color : "white"}
        stroke={color}
        strokeWidth={4}
        strokeDasharray={dashed ? "8 6" : undefined}
      />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fontFamily={mono ? MONO : undefined}
        fill={solid ? "white" : colors.ink}
      >
        {text}
      </text>
      <rect
        x={-w / 2 - 8}
        y={-font * 0.95 - 8}
        width={w + 16}
        height={font * 1.9 + 16}
        rx={20}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** 直線の矢印。draw は 0〜1。label は中点の上に出す。 */
export function Arrow({
  from,
  to,
  color = colors.ink,
  draw = 1,
  width = 6,
  dashed = false,
  label,
  labelFont = 26,
  labelMono = false,
  labelDx = 0,
  labelDy = -22,
  head = true,
}: {
  from: Point;
  to: Point;
  color?: string;
  draw?: number;
  width?: number;
  dashed?: boolean;
  label?: string;
  labelFont?: number;
  labelMono?: boolean;
  labelDx?: number;
  labelDy?: number;
  head?: boolean;
}) {
  const ex = from.x + (to.x - from.x) * draw;
  const ey = from.y + (to.y - from.y) * draw;
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const a = 0.5;
  const size = 22;
  const hx1 = ex - size * Math.cos(angle - a);
  const hy1 = ey - size * Math.sin(angle - a);
  const hx2 = ex - size * Math.cos(angle + a);
  const hy2 = ey - size * Math.sin(angle + a);
  const mx = (from.x + to.x) / 2 + labelDx;
  const my = (from.y + to.y) / 2 + labelDy;
  return (
    <g opacity={draw > 0 ? 1 : 0}>
      <g
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d={`M ${from.x} ${from.y} L ${ex} ${ey}`}
          strokeDasharray={dashed ? "12 10" : undefined}
        />
        {head ? <path d={`M ${hx1} ${hy1} L ${ex} ${ey} L ${hx2} ${hy2}`} opacity={draw} /> : null}
      </g>
      {label ? (
        <text
          x={mx}
          y={my}
          textAnchor="middle"
          fontSize={labelFont}
          fontWeight={600}
          fontFamily={labelMono ? MONO : undefined}
          fill={colors.ink}
          opacity={draw}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

/** ○ と ✕ の印。 */
export function Mark({
  x,
  y,
  kind,
  amount = 1,
  size = 24,
}: {
  x: number;
  y: number;
  kind: "check" | "cross";
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {kind === "check" ? (
        <circle r={size} fill="none" stroke={colors.ok} strokeWidth={6} />
      ) : (
        <path
          d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`}
          fill="none"
          stroke={colors.error}
          strokeWidth={7}
          strokeLinecap="round"
        />
      )}
    </Appear>
  );
}

export function QuestionMark({
  x,
  y,
  amount,
  size = 150,
}: {
  x: number;
  y: number;
  amount: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text textAnchor="middle" fontSize={size} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

export function Frame({ children }: { children: ReactNode }) {
  return <g>{children}</g>;
}

/** ツールの名前の札。mcp__ サーバー名 __ ツール名 の形で、サーバー名だけ紫にする。 */
export function ToolChip({
  x,
  y,
  parts,
  amount = 1,
  locked = 0,
  frame = 0,
  dashed = false,
  font = 28,
}: {
  x: number;
  y: number;
  parts: readonly { text: string; color?: string }[];
  amount?: number;
  /** 鍵の出方。 */
  locked?: number;
  frame?: number;
  dashed?: boolean;
  font?: number;
}) {
  const full = parts.map((p) => p.text).join("");
  const w = textWidth(full, font) + 56;
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-w / 2}
        y={-font * 1.1}
        width={w}
        height={font * 2.2}
        rx={16}
        fill="white"
        stroke={colors.server}
        strokeWidth={4}
        strokeDasharray={dashed ? "8 6" : undefined}
      />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fontFamily={MONO}
        fill={colors.ink}
      >
        {parts.map((p) => (
          <tspan key={p.text} fill={p.color ?? colors.ink}>
            {p.text}
          </tspan>
        ))}
      </text>
      <rect
        x={-w / 2 - 8}
        y={-font * 1.1 - 8}
        width={w + 16}
        height={font * 2.2 + 16}
        rx={22}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
      <g transform={`translate(${w / 2 + 44} 0)`} opacity={locked}>
        <path
          d="M -14 -6 L -14 -20 A 14 14 0 0 1 14 -20 L 14 -6"
          fill="none"
          stroke={colors.ink}
          strokeWidth={6}
        />
        <rect x={-22} y={-8} width={44} height={34} rx={7} fill={colors.ink} />
      </g>
    </Appear>
  );
}
