import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 名前と色の対応は動画 1 本で 3 色。指示とコミット = 青、モデル = 紫、評価のセット = 灰色。強調はピンクの枠だけ。
export const colors = {
  prompt: "#2563EB",
  model: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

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
      x={x - 6}
      y={y - 6}
      width={width + 12}
      height={height + 12}
      rx={radius}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

/** 札。原点は左上。 */
export function Card({
  x,
  y,
  w,
  h,
  tag,
  tagColor,
  lines,
  font = 34,
  amount = 1,
  focus = 0,
  fill = colors.soft,
  ink = colors.ink,
  mono = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tag?: string;
  tagColor?: string;
  lines: readonly string[];
  font?: number;
  amount?: number;
  focus?: number;
  fill?: string;
  ink?: string;
  mono?: boolean;
}) {
  const step = font * 1.35;
  const top = y + (h - lines.length * step) / 2 + (tag ? 26 : 0);
  return (
    <Appear x={x + w / 2} y={y + h / 2} amount={amount}>
      <g transform={`translate(${-(x + w / 2)} ${-(y + h / 2)})`}>
        <rect x={x} y={y} width={w} height={h} rx={18} fill={fill} />
        {tag ? (
          <g>
            <rect
              x={x + 22}
              y={y + 12}
              width={tag.length * 26 + 36}
              height={44}
              rx={22}
              fill={tagColor}
            />
            <text
              x={x + 22 + (tag.length * 26 + 36) / 2}
              y={y + 43}
              textAnchor="middle"
              fontSize={26}
              fontWeight={600}
              fill="white"
            >
              {tag}
            </text>
          </g>
        ) : null}
        {lines.map((line, row) => (
          <text
            key={line}
            x={x + w / 2}
            y={top + step * row + font * 0.9}
            textAnchor="middle"
            fontFamily={mono ? MONO : undefined}
            fontSize={font}
            fontWeight={600}
            fill={ink}
          >
            {line}
          </text>
        ))}
        <Focus x={x} y={y} width={w} height={h} amount={focus} />
      </g>
    </Appear>
  );
}

export function Arrow({
  x,
  y1,
  y2,
  amount,
  color = colors.ink,
}: {
  x: number;
  y1: number;
  y2: number;
  amount: number;
  color?: string;
}) {
  const end = y1 + (y2 - y1) * amount;
  return (
    <g opacity={amount}>
      <path d={`M ${x} ${y1} V ${end - 14}`} stroke={color} strokeWidth={5} strokeLinecap="round" />
      <path
        d={`M ${x - 14} ${end - 24} L ${x} ${end - 6} L ${x + 14} ${end - 24}`}
        fill="none"
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function Cross({ x, y, amount }: { x: number; y: number; amount: number }) {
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

export function Check({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d="M -20 2 L -6 16 L 20 -16"
        fill="none"
        stroke={GREEN}
        strokeWidth={7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Appear>
  );
}

/** 小さな札。原点は左上。 */
export function Pill({
  x,
  y,
  w,
  text,
  fill,
  ink = "white",
  font = 28,
  mono = false,
  amount = 1,
  focus = 0,
  strike = 0,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  fill: string;
  ink?: string;
  font?: number;
  mono?: boolean;
  amount?: number;
  focus?: number;
  strike?: number;
}) {
  const h = font + 28;
  return (
    <Appear x={x + w / 2} y={y + h / 2} amount={amount}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
      <text
        y={font * 0.35}
        textAnchor="middle"
        fontFamily={mono ? MONO : undefined}
        fontSize={font}
        fontWeight={600}
        fill={ink}
      >
        {text}
      </text>
      <path
        d={`M ${-w / 2 + 20} 0 H ${w / 2 - 20}`}
        stroke={RED}
        strokeWidth={5}
        opacity={strike}
      />
      <Focus x={-w / 2} y={-h / 2} width={w} height={h} amount={focus} radius={h / 2 + 6} />
    </Appear>
  );
}
