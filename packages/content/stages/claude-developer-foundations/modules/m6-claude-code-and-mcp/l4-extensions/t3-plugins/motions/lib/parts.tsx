import { Img } from "remotion";
import { Appear } from "./shared";

// 同じ名前は同じ色。強調の枠だけピンク、✕ は赤、○ は緑。
export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  amber: "#F59E0B",
  accent: "#E62F9A",
  red: "#E5342B",
  green: "#16A34A",
  gray: "#DDDDE2",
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
  font = 28,
  fill = colors.gray,
  color = colors.ink,
  stroke,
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
  stroke?: string;
  mono?: boolean;
  frame?: number;
  amount?: number;
  opacity?: number;
}) {
  const width = textWidth(text, font) + 40;
  const height = font + 26;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={14}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? 4 : 0}
      />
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
        x={-width / 2 - 6}
        y={-height / 2 - 6}
        width={width + 12}
        height={height + 12}
        rx={18}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** 直線の矢印。`draw` が 0 から 1 で伸びる。 */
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
  const end = { x: from.x + dx * draw, y: from.y + dy * draw };
  const head = 26;
  const p1 = { x: end.x - ux * head - uy * head * 0.55, y: end.y - uy * head + ux * head * 0.55 };
  const p2 = { x: end.x - ux * head + uy * head * 0.55, y: end.y - uy * head - ux * head * 0.55 };
  return (
    <g
      opacity={Math.min(1, draw * 5)}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${from.x} ${from.y} L ${end.x} ${end.y}`} />
      <path
        d={`M ${p1.x} ${p1.y} L ${end.x} ${end.y} L ${p2.x} ${p2.y}`}
        opacity={draw > 0.95 ? 1 : 0}
      />
    </g>
  );
}

export function XMark({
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
        stroke={colors.red}
        strokeWidth={9}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function CheckMark({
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
      <circle r={size} fill="none" stroke={colors.green} strokeWidth={7} />
    </Appear>
  );
}

export function QuestionMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text textAnchor="middle" fontSize={170} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

/** Claude のロボット。(x, y) は画像の中心。 */
export function Robot({
  src,
  x,
  y,
  size = 520,
  amount = 1,
  tilt = 0,
}: {
  src: string;
  x: number;
  y: number;
  size?: number;
  amount?: number;
  tilt?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <g transform={`rotate(${tilt})`}>
        <foreignObject x={-size / 2} y={-size / 2} width={size} height={size}>
          <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
        </foreignObject>
      </g>
    </Appear>
  );
}

/** 紙の札。中心が (x, y)。線は文の代わり。 */
export function Sheet({
  x,
  y,
  w = 200,
  h = 250,
  color = colors.blue,
  rows = 4,
  amount = 1,
  opacity = 1,
  frame = 0,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  color?: string;
  rows?: number;
  amount?: number;
  opacity?: number;
  frame?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={14}
        fill="white"
        stroke={color}
        strokeWidth={5}
      />
      <rect x={-w / 2} y={-h / 2} width={w} height={34} rx={14} fill={color} />
      {Array.from({ length: rows }, (_, i) => (
        <rect
          // biome-ignore lint/suspicious/noArrayIndexKey: 行の位置が識別子
          key={i}
          x={-w / 2 + 24}
          y={-h / 2 + 62 + i * ((h - 90) / rows)}
          width={(w - 48) * (i === rows - 1 ? 0.6 : 1)}
          height={10}
          rx={5}
          fill={colors.gray}
        />
      ))}
      <rect
        x={-w / 2 - 8}
        y={-h / 2 - 8}
        width={w + 16}
        height={h + 16}
        rx={20}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}
