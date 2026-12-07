import type { ReactNode } from "react";
import { Img } from "remotion";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

// 同じ名前は同じ色: 回数 (maxTurns) = 青、費用 (maxBudgetUsd) = 紫、強調 = ピンク、止まった・エラー = 赤。
export const colors = {
  turns: "#2563EB",
  budget: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  error: RED,
  ok: GREEN,
  amber: "#F59E0B",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';
export const PANE = { x: 24, y: 300, width: 976, fontSize: 34 };

/** 全角 1 字 = 1、半角 1 字 = 0.6 として文字列の幅を数える。 */
export function textWidth(text: string, font: number) {
  return Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;
}

export function Robot({
  x,
  y,
  size = 760,
  amount = 1,
}: {
  x: number;
  y: number;
  size?: number;
  amount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <foreignObject x={0} y={0} width={size} height={size}>
        <Img src={robot} alt="" style={{ display: "block", width: size, height: size }} />
      </foreignObject>
    </Appear>
  );
}

export function Pill({
  x,
  y,
  text,
  color,
  solid = false,
  font = 28,
  mono = false,
  amount = 1,
  opacity = 1,
  frame = 0,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  solid?: boolean;
  font?: number;
  mono?: boolean;
  amount?: number;
  opacity?: number;
  frame?: number;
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
        fontFamily={mono ? MONO : undefined}
        fontSize={font}
        fontWeight={600}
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

export function Frame({
  x,
  y,
  width,
  height,
  amount = 1,
  rx = 14,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  amount?: number;
  rx?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={rx}
      fill="none"
      stroke={colors.accent}
      strokeWidth={4}
      opacity={amount}
    />
  );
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

/** 直線の矢印。draw は 0〜1 で伸びる。 */
export function Arrow({
  from,
  to,
  color,
  draw = 1,
  width = 6,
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
  const end = { x: from.x + dx * draw, y: from.y + dy * draw };
  const head = 22;
  const wing = 13;
  return (
    <g
      opacity={draw > 0 ? 1 : 0}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d={`M ${from.x} ${from.y} L ${end.x - ux * 6} ${end.y - uy * 6}`} />
      <path
        d={`M ${end.x - ux * head - uy * wing} ${end.y - uy * head + ux * wing} L ${end.x} ${end.y} L ${end.x - ux * head + uy * wing} ${end.y - uy * head - ux * wing}`}
        opacity={draw > 0.9 ? 1 : 0}
      />
    </g>
  );
}

export function Cross({
  x,
  y = 0,
  amount = 1,
  size = 16,
}: {
  x: number;
  y?: number;
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`}
        fill="none"
        stroke={RED}
        strokeWidth={6}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Ring({
  x,
  y = 0,
  amount = 1,
  r = 22,
}: {
  x: number;
  y?: number;
  amount?: number;
  r?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={r} fill="none" stroke={GREEN} strokeWidth={6} />
    </Appear>
  );
}

/** 文字の行を縦に積んだ札。rows の color は文字色。 */
export function Sheet({
  x,
  y,
  width,
  title,
  rows,
  amount = 1,
  font = 30,
  rowFrame = -1,
  frame = 0,
  dashedRows = [],
  children,
}: {
  x: number;
  y: number;
  width: number;
  title?: string;
  rows: { text: string; color?: string; amount?: number }[];
  amount?: number;
  font?: number;
  rowFrame?: number;
  frame?: number;
  dashedRows?: number[];
  children?: ReactNode;
}) {
  const step = font * 1.7;
  const height = rows.length * step + 36;
  return (
    <Appear x={x} y={y} amount={amount}>
      {title ? (
        <text y={-18} textAnchor="middle" x={width / 2} fontSize={30} fill={colors.ink}>
          {title}
        </text>
      ) : null}
      <rect
        width={width}
        height={height}
        rx={18}
        fill="white"
        stroke={colors.gray}
        strokeWidth={5}
      />
      {rows.map((row, i) => (
        <text
          key={row.text}
          x={26}
          y={18 + step * (i + 0.5) + font * 0.35}
          fontFamily={MONO}
          fontSize={font}
          fill={row.color ?? colors.ink}
          opacity={(dashedRows.includes(i) ? 0.55 : 1) * (row.amount ?? 1)}
        >
          {row.text}
        </text>
      ))}
      {dashedRows.map((i) => (
        <rect
          key={i}
          x={14}
          y={18 + step * i + 4}
          width={width - 28}
          height={step - 8}
          rx={10}
          fill="none"
          stroke={colors.gray}
          strokeWidth={4}
          strokeDasharray="10 8"
          opacity={rows[i]?.amount ?? 1}
        />
      ))}
      {rowFrame >= 0 ? (
        <rect
          x={12}
          y={18 + step * rowFrame + 2}
          width={width - 24}
          height={step - 4}
          rx={10}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={frame}
        />
      ) : null}
      {children}
    </Appear>
  );
}

const choiceX = 1540;
/** 選択肢の 3 枚。x=1240..1840、○・✕ は x=1790..1830。3 行まで (1 行は全角 15 字まで)。 */
export function Choices({
  items,
  amounts = [1, 1, 1],
  answer = 0,
  rejects = [0, 0, 0],
  correct = 0,
  top = 350,
}: {
  items: { id: string; lines: string[] }[];
  amounts?: readonly number[];
  answer?: number;
  rejects?: readonly number[];
  /** 正解の選択肢の位置 (0 始まり)。 */
  correct?: number;
  top?: number;
}) {
  return (
    <g>
      {items.map((choice, i) => (
        <Appear key={choice.id} x={choiceX} y={top + i * 205} amount={amounts[i]}>
          <g opacity={i === correct ? 1 : 1 - rejects[i] * 0.6}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.budget} />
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
            <Ring x={270} amount={answer} r={20} />
          ) : (
            <Cross x={270} amount={rejects[i]} size={16} />
          )}
        </Appear>
      ))}
    </g>
  );
}
