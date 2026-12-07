import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 名前と色の対応は動画 1 本で 3 色。指示 = 青、回答 = 紫、入力のタグ = 青緑。強調はピンクの枠だけ。
export const colors = {
  prompt: "#2563EB",
  answer: "#8330C7",
  tag: "#0F8B8D",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

/** 評価のセット 20 件。落ちた 3 件は S04・S09・S16。 */
export const FAILED = [3, 8, 15];
export const caseId = (index: number) => `S${String(index + 1).padStart(2, "0")}`;

export const CELL = { w: 150, h: 92, gap: 16, cols: 5 };
export const gridSize = {
  w: CELL.cols * CELL.w + (CELL.cols - 1) * CELL.gap,
  h: 4 * CELL.h + 3 * CELL.gap,
};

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

/**
 * 評価のセットの 20 マス。左上が (x, y)。
 * fixed: 0〜1 で S04 が赤から緑へ。frame: 0〜1 で前に通った 17 件の枠。ring: 0〜1 でその印のマスの枠。
 */
export function Grid({
  x,
  y,
  amount = 1,
  judged = 1,
  fixed = 0,
  frame = 0,
  ring = [],
  ringAmount = 0,
}: {
  x: number;
  y: number;
  amount?: number;
  judged?: number;
  fixed?: number;
  frame?: number;
  ring?: readonly number[];
  ringAmount?: number;
}) {
  return (
    <Appear amount={amount}>
      {Array.from({ length: 20 }, (_, i) => {
        const cx = x + (i % CELL.cols) * (CELL.w + CELL.gap);
        const cy = y + Math.floor(i / CELL.cols) * (CELL.h + CELL.gap);
        const failed = FAILED.includes(i);
        const isFixed = i === 3;
        const pass = !failed || (isFixed && fixed >= 0.5);
        const fill = judged < 0.5 ? colors.gray : pass ? GREEN : RED;
        return (
          <g key={caseId(i)}>
            <rect x={cx} y={cy} width={CELL.w} height={CELL.h} rx={14} fill={fill} />
            <text
              x={cx + CELL.w / 2}
              y={cy + CELL.h / 2 + 10}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={30}
              fontWeight={700}
              fill={judged < 0.5 ? colors.ink : "white"}
            >
              {caseId(i)}
            </text>
            {!failed ? (
              <rect
                x={cx - 5}
                y={cy - 5}
                width={CELL.w + 10}
                height={CELL.h + 10}
                rx={18}
                fill="none"
                stroke={colors.accent}
                strokeWidth={5}
                opacity={frame}
              />
            ) : null}
            {ring.includes(i) ? (
              <Focus x={cx} y={cy} width={CELL.w} height={CELL.h} amount={ringAmount} radius={18} />
            ) : null}
          </g>
        );
      })}
    </Appear>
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
