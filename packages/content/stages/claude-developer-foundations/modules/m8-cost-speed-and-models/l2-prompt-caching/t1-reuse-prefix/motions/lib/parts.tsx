import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 名前と色の対応: 毎回同じ前半 = 青、毎回変わる後ろ = 紫。強調はピンクの枠だけ。
export const colors = {
  fixed: "#2563EB",
  varying: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
  muted: "#5C5C66",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

const advance = (char: string) => (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1);
export const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((sum, char) => sum + advance(char), 0) * font;

/** ピンクの強調枠。x, y は左上。 */
export function Focus({
  x,
  y,
  width,
  height,
  amount,
  radius = 14,
  dashed = false,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  amount: number;
  radius?: number;
  dashed?: boolean;
}) {
  return (
    <rect
      x={x - 6}
      y={y - 6}
      width={width + 12}
      height={height + 12}
      rx={radius}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      strokeDasharray={dashed ? "14 10" : undefined}
      opacity={amount}
    />
  );
}

/** 札。x, y は中心。文字は 1〜2 行。 */
export function Tile({
  x,
  y,
  w,
  h,
  fill,
  lines,
  font = 28,
  color = "white",
  amount = 1,
  opacity = 1,
  mono = false,
  focus = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  lines: readonly string[];
  font?: number;
  color?: string;
  amount?: number;
  opacity?: number;
  mono?: boolean;
  focus?: number;
}) {
  const step = font * 1.35;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={fill} />
      {lines.map((line, row) => (
        <text
          key={line}
          y={font * 0.35 + (row - (lines.length - 1) / 2) * step}
          textAnchor="middle"
          fontFamily={mono ? MONO : undefined}
          fontSize={font}
          fontWeight={600}
          fill={color}
        >
          {line}
        </text>
      ))}
      <Focus x={-w / 2} y={-h / 2} width={w} height={h} amount={focus} radius={20} />
    </Appear>
  );
}

/** 矢印。amount で根元から伸びる。 */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  amount,
  color = colors.ink,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  amount: number;
  color?: string;
}) {
  const ex = x1 + (x2 - x1) * amount;
  const ey = y1 + (y2 - y1) * amount;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = 22;
  const p = (a: number) => `${ex - Math.cos(angle + a) * head},${ey - Math.sin(angle + a) * head}`;
  return (
    <g opacity={amount > 0 ? 1 : 0}>
      <line
        x1={x1}
        y1={y1}
        x2={ex - Math.cos(angle) * 8}
        y2={ey - Math.sin(angle) * 8}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <polygon points={`${ex},${ey} ${p(0.45)} ${p(-0.45)}`} fill={color} />
    </g>
  );
}

export function Question({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={30} fill="white" stroke={colors.accent} strokeWidth={5} />
      <text y={13} textAnchor="middle" fontSize={40} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

export function Cross({
  x,
  y,
  amount,
  size = 18,
}: {
  x: number;
  y: number;
  amount: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`}
        fill="none"
        stroke={RED}
        strokeWidth={7}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export type ChoiceItem = { id: string; lines: readonly string[] };

// 選択肢は x=1240..1840。本文は x=1332 から。○・✕ は x=1790..1830。
export function Choices({
  items,
  correct,
  amounts = [1, 1, 1],
  answer = 0,
  rejects = [0, 0, 0],
}: {
  items: readonly ChoiceItem[];
  correct: number;
  amounts?: readonly number[];
  answer?: number;
  rejects?: readonly number[];
}) {
  return (
    <g>
      {items.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={i === correct ? 1 : 1 - rejects[i] * 0.4}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.varying} />
            <text x={-252} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-208}
                y={10 + (row - (choice.lines.length - 1) / 2) * 42}
                fontSize={28}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === correct ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={270} amount={rejects[i]}>
              <path
                d="M -16 -16 L 16 16 M 16 -16 L -16 16"
                fill="none"
                stroke={RED}
                strokeWidth={5}
                strokeLinecap="round"
              />
            </Appear>
          )}
        </Appear>
      ))}
    </g>
  );
}
