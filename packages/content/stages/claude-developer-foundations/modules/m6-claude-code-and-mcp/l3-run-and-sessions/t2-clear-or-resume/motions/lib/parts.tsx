import type { ReactNode } from "react";
import { Img } from "remotion";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 同じ名前は同じ色。強調 (枠・疑問) はピンク。
export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  amber: "#F59E0B",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  error: RED,
  ok: GREEN,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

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
  mono = false,
  dashed = false,
  left = false,
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  solid?: boolean;
  font?: number;
  mono?: boolean;
  dashed?: boolean;
  /** true なら x は札の左端 (右へ伸びる)。 */
  left?: boolean;
  amount?: number;
  opacity?: number;
}) {
  const w = textWidth(text, font) + 48;
  return (
    <Appear x={left ? x + w / 2 : x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-font * 0.95}
        width={w}
        height={font * 1.9}
        rx={14}
        fill={solid ? color : "white"}
        stroke={color}
        strokeWidth={4}
        strokeDasharray={dashed ? "9 7" : undefined}
      />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontFamily={mono ? MONO : undefined}
        fontSize={font}
        fontWeight={600}
        fill={solid ? "white" : colors.ink}
      >
        {text}
      </text>
    </Appear>
  );
}

export function Cross({
  x,
  y,
  amount = 1,
  size = 22,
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
        stroke={colors.error}
        strokeWidth={9}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Ring({
  x,
  y,
  amount = 1,
  size = 24,
}: {
  x: number;
  y: number;
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={size} fill="none" stroke={colors.ok} strokeWidth={8} />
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

/** まっすぐな矢印。draw=0..1 で伸びる。 */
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
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const ex = from.x + dx * draw;
  const ey = from.y + dy * draw;
  const head = 24;
  const hx = (a: number) => ex - ux * head * Math.cos(a) + uy * head * Math.sin(a);
  const hy = (a: number) => ey - uy * head * Math.cos(a) - ux * head * Math.sin(a);
  return (
    <g
      opacity={draw > 0 ? 1 : 0}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${from.x} ${from.y} L ${ex - ux * 4} ${ey - uy * 4}`} />
      <path
        d={`M ${hx(0.5)} ${hy(0.5)} L ${ex} ${ey} L ${hx(-0.5)} ${hy(-0.5)}`}
        opacity={draw > 0.85 ? 1 : 0}
      />
    </g>
  );
}

/** 点線の人の影。「その場にいない人」を表す。 */
export function Person({
  x,
  y,
  amount = 1,
  label,
  scale = 1,
}: {
  x: number;
  y: number;
  amount?: number;
  label?: string;
  scale?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <g transform={`scale(${scale})`}>
        <circle
          cy={-70}
          r={42}
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
          strokeDasharray="10 8"
        />
        <path
          d="M -84 70 C -84 0, 84 0, 84 70 Z"
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
          strokeDasharray="10 8"
          strokeLinejoin="round"
        />
        {label ? (
          <text y={122} textAnchor="middle" fontSize={30} fill={colors.ink}>
            {label}
          </text>
        ) : null}
      </g>
    </Appear>
  );
}

export function Art({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** 角丸の枠。見出しは枠の上に置く。原点は左上。 */
export function Panel({
  x,
  y,
  width,
  height,
  title,
  stroke = colors.gray,
  fill = "white",
  amount = 1,
  opacity = 1,
  dashed = false,
  titleSize = 30,
  children,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  title?: string;
  stroke?: string;
  fill?: string;
  amount?: number;
  opacity?: number;
  dashed?: boolean;
  titleSize?: number;
  children?: ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      {title ? (
        <text
          x={width / 2}
          y={-18}
          textAnchor="middle"
          fontSize={titleSize}
          fontWeight={600}
          fill={colors.ink}
        >
          {title}
        </text>
      ) : null}
      <rect
        width={width}
        height={height}
        rx={20}
        fill={fill}
        stroke={stroke}
        strokeWidth={5}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      {children}
    </Appear>
  );
}

/** 選択肢の札 3 つ。x=1180..1880 に置く。 */
export function Choices({
  items,
  amounts = [1, 1, 1],
  correct,
  answer = 0,
  rejects = [0, 0, 0],
  frameAt = -1,
  frame = 0,
}: {
  items: readonly { id: string; lines: readonly string[] }[];
  amounts?: readonly number[];
  correct: number;
  answer?: number;
  rejects?: readonly number[];
  frameAt?: number;
  frame?: number;
}) {
  return (
    <g>
      {items.map((item, i) => (
        <Appear key={item.id} x={1530} y={265 + i * 275} amount={amounts[i] ?? 1}>
          <g opacity={i === correct ? 1 : 1 - (rejects[i] ?? 0) * 0.6}>
            <rect x={-350} y={-120} width={700} height={240} rx={20} fill={colors.gray} />
            <circle cx={-300} cy={0} r={30} fill={colors.violet} />
            <text x={-300} y={11} textAnchor="middle" fontSize={34} fontWeight={600} fill="white">
              {item.id}
            </text>
            {item.lines.map((line, row) => (
              <text
                key={line}
                x={-252}
                y={12 + (row - (item.lines.length - 1) / 2) * 52}
                fontSize={34}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === frameAt ? (
            <rect
              x={-362}
              y={-132}
              width={724}
              height={264}
              rx={26}
              fill="none"
              stroke={colors.accent}
              strokeWidth={5}
              opacity={frame}
            />
          ) : null}
          {i === correct ? (
            <Ring x={310} y={-80} amount={answer} size={22} />
          ) : (
            <Cross x={310} y={-80} amount={rejects[i] ?? 0} size={18} />
          )}
        </Appear>
      ))}
    </g>
  );
}

/** 場面の札。左の状況の枠 (確認の問題用)。 */
export function CaseCard({
  x,
  y,
  width,
  title,
  rows,
  amounts,
}: {
  x: number;
  y: number;
  width: number;
  title: string;
  rows: readonly string[];
  amounts: readonly number[];
}) {
  const h = 160 + rows.length * 110;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={h}
        rx={22}
        fill="white"
        stroke={colors.gray}
        strokeWidth={5}
      />
      <text x={x + 44} y={y + 80} fontSize={44} fontWeight={700} fill={colors.ink}>
        {title}
      </text>
      {rows.map((row, i) => (
        <Appear key={row} x={x + 44} y={y + 170 + i * 110} amount={amounts[i] ?? 1}>
          <circle cx={12} cy={-12} r={11} fill={colors.violet} />
          <text x={46} fontSize={38} fill={colors.ink}>
            {row}
          </text>
        </Appear>
      ))}
    </g>
  );
}
