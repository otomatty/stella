import type { ReactNode } from "react";
import { colors, MONO, widthOf } from "./shared";

export type Row = string | { t: string; c?: string; mono?: boolean; b?: boolean };

export const docHeight = (rows: number, rowH = 46) => 60 + 18 + rows * rowH + 14;

/** ファイルの札。左上が (x, y)。ファイル名を上の帯に出し、行を並べる。 */
export function Doc({
  x,
  y,
  w,
  name,
  rows,
  font = 28,
  rowH = 46,
  nameColor = colors.ink,
}: {
  x: number;
  y: number;
  w: number;
  name: string;
  rows: readonly Row[];
  font?: number;
  rowH?: number;
  nameColor?: string;
}) {
  const h = docHeight(rows.length, rowH);
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={16}
        fill="white"
        stroke={colors.gray}
        strokeWidth={5}
      />
      <path
        d={`M ${x} ${y + 60} V ${y + 16} a 16 16 0 0 1 16 -16 H ${x + w - 16} a 16 16 0 0 1 16 16 V ${y + 60} Z`}
        fill={colors.soft}
      />
      <text x={x + 26} y={y + 40} fontFamily={MONO} fontSize={26} fontWeight={700} fill={nameColor}>
        {name}
      </text>
      {rows.map((row, i) => {
        const r = typeof row === "string" ? { t: row } : row;
        return (
          <text
            key={r.t}
            x={x + 28}
            y={y + 60 + 18 + i * rowH + rowH * 0.68}
            fontFamily={r.mono ? MONO : undefined}
            fontSize={font}
            fontWeight={r.b ? 700 : 400}
            fill={r.c ?? colors.ink}
          >
            {r.t}
          </text>
        );
      })}
    </g>
  );
}

export const TREE_ROW = 50;

/** フォルダー図の 1 行。左上が (x, y)。fill があれば名前を色の札にする。 */
export function TreeRow({
  x,
  y,
  depth,
  name,
  dir = false,
  fill,
  font = 28,
  color = colors.ink,
}: {
  x: number;
  y: number;
  depth: number;
  name: string;
  dir?: boolean;
  fill?: string;
  font?: number;
  color?: string;
}) {
  const left = x + depth * 40;
  const textX = left + 44;
  const cy = y + TREE_ROW / 2;
  const w = widthOf(name, font);
  return (
    <g>
      {dir ? (
        <path d={`M ${left} ${cy - 11} h 12 l 5 6 h 15 v 22 h -32 Z`} fill={colors.gray} />
      ) : (
        <rect
          x={left + 4}
          y={cy - 14}
          width={22}
          height={28}
          rx={4}
          fill="white"
          stroke={colors.muted}
          strokeWidth={3}
        />
      )}
      {fill ? (
        <rect x={textX - 10} y={cy - 20} width={w + 20} height={40} rx={10} fill={fill} />
      ) : null}
      <text
        x={textX}
        y={cy + font * 0.35}
        fontFamily={MONO}
        fontSize={font}
        fontWeight={fill ? 700 : 400}
        fill={fill ? "white" : color}
      >
        {name}
      </text>
    </g>
  );
}

/** 角丸の札。中心が (x, y)。 */
export function Chip({
  x,
  y,
  text,
  fill,
  color = "white",
  font = 26,
  mono = false,
  stroke,
}: {
  x: number;
  y: number;
  text: string;
  fill: string;
  color?: string;
  font?: number;
  mono?: boolean;
  stroke?: string;
}) {
  const w = widthOf(text, font) + 40;
  const h = font + 24;
  return (
    <g>
      <rect
        x={x - w / 2}
        y={y - h / 2}
        width={w}
        height={h}
        rx={h / 2}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? 4 : 0}
      />
      <text
        x={x}
        y={y + font * 0.35}
        textAnchor="middle"
        fontFamily={mono ? MONO : undefined}
        fontSize={font}
        fontWeight={600}
        fill={color}
      >
        {text}
      </text>
    </g>
  );
}

/** 吹き出し。左上が (x, y)。 */
export function Bubble({
  x,
  y,
  w,
  lines,
  fill,
  ink = "white",
  font = 28,
}: {
  x: number;
  y: number;
  w: number;
  lines: readonly string[];
  fill: string;
  ink?: string;
  font?: number;
}) {
  const step = font * 1.4;
  const h = lines.length * step + 36;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={18} fill={fill} />
      {lines.map((line, i) => (
        <text
          key={line}
          x={x + 24}
          y={y + 18 + step * i + font * 1.0}
          fontSize={font}
          fontWeight={600}
          fill={ink}
        >
          {line}
        </text>
      ))}
    </g>
  );
}
export const bubbleHeight = (lines: number, font = 28) => lines * font * 1.4 + 36;

export function Label({
  x,
  y,
  text,
  font = 28,
  color = colors.ink,
  anchor = "start",
  mono = false,
  weight = 600,
}: {
  x: number;
  y: number;
  text: string;
  font?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
  weight?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily={mono ? MONO : undefined}
      fontSize={font}
      fontWeight={weight}
      fill={color}
    >
      {text}
    </text>
  );
}

/** 矢印。線と矢じりは同じ色。 */
export function Arrow({
  from,
  to,
  color = colors.muted,
  width = 5,
}: {
  from: readonly [number, number];
  to: readonly [number, number];
  color?: string;
  width?: number;
}) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const size = 20;
  const bx = x2 - Math.cos(angle) * size;
  const by = y2 - Math.sin(angle) * size;
  const px = Math.cos(angle + Math.PI / 2) * (size * 0.55);
  const py = Math.sin(angle + Math.PI / 2) * (size * 0.55);
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={bx}
        y2={by}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
      />
      <path d={`M ${x2} ${y2} L ${bx + px} ${by + py} L ${bx - px} ${by - py} Z`} fill={color} />
    </g>
  );
}

export function Check({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill="none" stroke={colors.green} strokeWidth={5} />;
}
export function Cross({ x, y, s = 16 }: { x: number; y: number; s?: number }) {
  return (
    <path
      d={`M ${x - s} ${y - s} L ${x + s} ${y + s} M ${x + s} ${y - s} L ${x - s} ${y + s}`}
      stroke={colors.red}
      strokeWidth={5}
      strokeLinecap="round"
      fill="none"
    />
  );
}
export function Question({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={28} fill="white" stroke={colors.pink} strokeWidth={5} />
      <text x={x} y={y + 12} textAnchor="middle" fontSize={36} fontWeight={700} fill={colors.pink}>
        ?
      </text>
    </g>
  );
}

export function Group({ children }: { children: ReactNode }) {
  return <g>{children}</g>;
}
