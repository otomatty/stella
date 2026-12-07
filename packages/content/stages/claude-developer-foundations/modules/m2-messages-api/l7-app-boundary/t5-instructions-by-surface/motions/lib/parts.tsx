import type { ReactNode } from "react";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 同じ名前は同じ色: system (運用者) = 紫、user (利用者) = 青、強調の枠 = ピンク。
export const colors = {
  user: "#2563EB",
  system: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  ok: GREEN,
  error: RED,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

/** 全角 1、半角 0.6 で字の幅を数える。 */
export function textWidth(text: string, font: number) {
  return Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;
}

export function Chip({
  x,
  y,
  text,
  color,
  solid = false,
  font = 28,
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  solid?: boolean;
  font?: number;
  amount?: number;
  opacity?: number;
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
      />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fill={solid ? "white" : colors.ink}
      >
        {text}
      </text>
    </Appear>
  );
}

/** 札。原点は中央。label は札の上に色つきで出す。lines は 1 行ずつ。 */
export function Card({
  x,
  y,
  w,
  color,
  lines,
  label,
  font = 28,
  mono = false,
  amount = 1,
  opacity = 1,
  frame = 0,
  dashed = false,
  fill = "white",
  textColor = colors.ink,
}: {
  x: number;
  y: number;
  w: number;
  color: string;
  lines: readonly string[];
  label?: string;
  font?: number;
  mono?: boolean;
  amount?: number;
  opacity?: number;
  frame?: number;
  dashed?: boolean;
  fill?: string;
  textColor?: string;
}) {
  const lh = font * 1.45;
  const h = lines.length * lh + 36;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      {label ? (
        <text x={-w / 2} y={-h / 2 - 16} fontSize={26} fontWeight={700} fill={color}>
          {label}
        </text>
      ) : null}
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={16}
        fill={fill}
        stroke={color}
        strokeWidth={5}
        strokeDasharray={dashed ? "8 6" : undefined}
      />
      {lines.map((line, i) => (
        <text
          key={line}
          x={-w / 2 + 24}
          y={-h / 2 + 18 + lh * i + font * 1.02}
          fontSize={font}
          fontFamily={mono ? MONO : undefined}
          fontWeight={mono ? 400 : 600}
          fill={textColor}
        >
          {line}
        </text>
      ))}
      <rect
        x={-w / 2 - 10}
        y={-h / 2 - 10}
        width={w + 20}
        height={h + 20}
        rx={22}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** 札の高さ (Card と同じ式)。 */
export function cardHeight(lines: number, font = 28) {
  return lines * font * 1.45 + 36;
}

export function QuestionMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text textAnchor="middle" fontSize={190} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

export function Mark({
  x,
  y = 0,
  ok,
  amount = 1,
  size = 22,
}: {
  x: number;
  y?: number;
  ok: boolean;
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {ok ? (
        <circle r={size} fill="none" stroke={colors.ok} strokeWidth={6} />
      ) : (
        <path
          d={`M ${-size * 0.75} ${-size * 0.75} L ${size * 0.75} ${size * 0.75} M ${size * 0.75} ${-size * 0.75} L ${-size * 0.75} ${size * 0.75}`}
          fill="none"
          stroke={colors.error}
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}
    </Appear>
  );
}

/** from から to へ下向きに伸びる矢印。draw は 0〜1 の不透明度。 */
export function Arrow({
  from,
  to,
  color,
  draw = 1,
  width = 7,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  draw?: number;
  width?: number;
}) {
  const bend = (from.y + to.y) / 2;
  const d = `M ${from.x} ${from.y} C ${from.x} ${bend}, ${to.x} ${bend}, ${to.x} ${to.y - 14}`;
  const tip = `M ${to.x - 16} ${to.y - 30} L ${to.x} ${to.y - 8} L ${to.x + 16} ${to.y - 30}`;
  return (
    <g
      opacity={draw}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      stroke={color}
      strokeWidth={width}
    >
      <path d={d} />
      <path d={tip} />
    </g>
  );
}

export function Frame({ children }: { children: ReactNode }) {
  return <g>{children}</g>;
}

/** ブラウザーの窓 (青)。原点は中央。中身は窓の中央を原点にして描く。 */
export function Browser({
  x,
  y,
  w,
  h,
  title,
  amount = 1,
  dashed = false,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  amount?: number;
  dashed?: boolean;
  children?: ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={20}
        fill="white"
        stroke={colors.user}
        strokeWidth={6}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      <path
        d={`M ${-w / 2} ${-h / 2 + 62} L ${-w / 2} ${-h / 2 + 20} Q ${-w / 2} ${-h / 2} ${-w / 2 + 20} ${-h / 2} L ${w / 2 - 20} ${-h / 2} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 20} L ${w / 2} ${-h / 2 + 62} Z`}
        fill={colors.user}
      />
      <text x={-w / 2 + 28} y={-h / 2 + 41} fontSize={28} fontWeight={700} fill="white">
        {title}
      </text>
      <g transform={`translate(0 ${31})`}>{children}</g>
    </Appear>
  );
}

/** コードエディターの窓 (紫・暗い画面)。原点は中央。 */
export function EditorWin({
  x,
  y,
  w,
  h,
  title,
  amount = 1,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  amount?: number;
  children?: ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={20}
        fill="#16161a"
        stroke={colors.system}
        strokeWidth={6}
      />
      <path
        d={`M ${-w / 2} ${-h / 2 + 62} L ${-w / 2} ${-h / 2 + 20} Q ${-w / 2} ${-h / 2} ${-w / 2 + 20} ${-h / 2} L ${w / 2 - 20} ${-h / 2} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 20} L ${w / 2} ${-h / 2 + 62} Z`}
        fill={colors.system}
      />
      <text x={-w / 2 + 28} y={-h / 2 + 41} fontSize={28} fontWeight={700} fill="white">
        {title}
      </text>
      <g transform="translate(0 31)">{children}</g>
    </Appear>
  );
}
