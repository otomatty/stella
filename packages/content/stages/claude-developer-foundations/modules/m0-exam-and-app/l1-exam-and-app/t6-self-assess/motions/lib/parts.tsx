import type { ReactNode } from "react";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 同じ名前は同じ色: 青 = 場面・いまの状態、紫 = 対応・選択肢、ピンク = 強調。
export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F1F1F4",
  ink: "#0E0E10",
  mute: "#5C5C66",
  ok: GREEN,
  ng: RED,
};

/** 全角は font、半角は 0.6 font として、文字列の幅を見積もる。 */
export function tw(text: string, font: number) {
  return Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;
}

export function Txt({
  x = 0,
  y = 0,
  size = 34,
  color = colors.ink,
  weight = 600,
  anchor = "middle",
  children,
}: {
  x?: number;
  y?: number;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color}>
      {children}
    </text>
  );
}

/** 中央揃えの複数行。原点 (x, y) は全体の中心。 */
export function Lines({
  lines,
  x = 0,
  y = 0,
  size = 34,
  gap = 1.45,
  color = colors.ink,
  weight = 600,
}: {
  lines: readonly string[];
  x?: number;
  y?: number;
  size?: number;
  gap?: number;
  color?: string;
  weight?: number;
}) {
  return (
    <g>
      {lines.map((line, i) => (
        <text
          key={line}
          x={x}
          y={y + (i - (lines.length - 1) / 2) * size * gap + size * 0.35}
          textAnchor="middle"
          fontSize={size}
          fontWeight={weight}
          fill={color}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** 原点は中心の角丸の札。 */
export function Card({
  x,
  y,
  w,
  h,
  amount = 1,
  opacity = 1,
  color = colors.gray,
  fill = "white",
  border = 4,
  dash = false,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount?: number;
  opacity?: number;
  color?: string;
  fill?: string;
  border?: number;
  dash?: boolean;
  children?: ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={22}
        fill={fill}
        stroke={color}
        strokeWidth={border}
        strokeDasharray={dash ? "10 8" : undefined}
      />
      {children}
    </Appear>
  );
}

/** 強調の枠 (ピンク)。amount で出し入れする。 */
export function Ring({
  x,
  y,
  w,
  h,
  amount,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount: number;
}) {
  return (
    <g opacity={amount}>
      <rect
        x={x - w / 2 - 8}
        y={y - h / 2 - 8}
        width={w + 16}
        height={h + 16}
        rx={28}
        fill="none"
        stroke={colors.accent}
        strokeWidth={6}
      />
    </g>
  );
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
  const w = tw(text, font) + 44;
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

export function QuestionMark({
  x,
  y,
  amount,
  size = 170,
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

/** ○ (正) と ✕ (誤)。原点は中心。 */
export function Verdict({
  x,
  y,
  ok,
  amount,
}: {
  x: number;
  y: number;
  ok: boolean;
  amount: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {ok ? (
        <circle r={22} fill="none" stroke={colors.ok} strokeWidth={6} />
      ) : (
        <path
          d="M -18 -18 L 18 18 M 18 -18 L -18 18"
          fill="none"
          stroke={colors.ng}
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}
    </Appear>
  );
}

/** 担当者の簡単な人影。原点は足元の中央。 */
export function Person({
  x,
  y,
  color = colors.violet,
  scale = 1,
  amount = 1,
}: {
  x: number;
  y: number;
  color?: string;
  scale?: number;
  amount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <g transform={`scale(${scale})`}>
        <circle cx={0} cy={-150} r={34} fill="#F2C9A5" />
        <path d="M -34 -168 Q 0 -206 34 -168 L 34 -150 Q 0 -178 -34 -150 Z" fill={colors.ink} />
        <path d="M -62 0 L -62 -70 Q -62 -112 0 -112 Q 62 -112 62 -70 L 62 0 Z" fill={color} />
      </g>
    </Appear>
  );
}

export function Arrow({
  from,
  to,
  color = colors.ink,
  draw = 1,
  width = 6,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color?: string;
  draw?: number;
  width?: number;
}) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const tip = { x: from.x + dx * draw, y: from.y + dy * draw };
  const wing = (s: number) => `${tip.x - ux * 24 - uy * 14 * s} ${tip.y - uy * 24 + ux * 14 * s}`;
  return (
    <g
      opacity={Math.min(1, draw * 3)}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${from.x} ${from.y} L ${tip.x} ${tip.y}`} />
      <path d={`M ${wing(1)} L ${tip.x} ${tip.y} L ${wing(-1)}`} />
    </g>
  );
}

export type Option = { id: string; lines: readonly string[] };

/**
 * 選択肢の一覧。中心 (x, y)、幅 w、1 行 rowH の高さで縦に並べる。
 * verdict[i]: 0 = 何も無し、正の値で ○ または ✕ を出す。
 */
export function OptionList({
  x,
  y,
  w,
  rowH,
  items,
  amounts,
  right = [],
  wrong = [],
  dim = [],
  size = 34,
}: {
  x: number;
  y: number;
  w: number;
  rowH: number;
  items: readonly Option[];
  amounts: readonly number[];
  right?: readonly number[];
  wrong?: readonly number[];
  dim?: readonly number[];
  size?: number;
}) {
  const top = y - ((items.length - 1) * rowH) / 2;
  return (
    <g>
      {items.map((item, i) => (
        <Appear key={item.id} x={x} y={top + i * rowH} amount={amounts[i] ?? 1}>
          <g opacity={1 - (dim[i] ?? 0) * 0.6}>
            <rect
              x={-w / 2}
              y={-(rowH - 24) / 2}
              width={w}
              height={rowH - 24}
              rx={18}
              fill={colors.soft}
            />
            <circle cx={-w / 2 + 48} r={26} fill={colors.violet} />
            <text
              x={-w / 2 + 48}
              y={11}
              textAnchor="middle"
              fontSize={32}
              fontWeight={700}
              fill="white"
            >
              {item.id}
            </text>
            {item.lines.map((line, row) => (
              <text
                key={line}
                x={-w / 2 + 96}
                y={size * 0.35 + (row - (item.lines.length - 1) / 2) * size * 1.4}
                fontSize={size}
                fontWeight={600}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          <Verdict x={w / 2 - 44} y={0} ok amount={right[i] ?? 0} />
          <Verdict x={w / 2 - 44} y={0} ok={false} amount={wrong[i] ?? 0} />
        </Appear>
      ))}
    </g>
  );
}
