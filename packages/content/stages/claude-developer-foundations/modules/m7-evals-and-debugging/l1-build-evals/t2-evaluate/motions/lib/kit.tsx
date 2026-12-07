import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";

// 同じ名前は同じ色: 問い合わせ (input) = 青、Claude と返答 = 紫、強調と期待する語 = ピンク。
export const colors = {
  input: "#2563EB",
  claude: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  soft: "#5C5C66",
  ok: GREEN,
  ng: RED,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export function progress(time: number, delay = 0, duration = 0.5) {
  return interpolate(time, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function useBeats(beats: MotionProps["beats"], seconds: readonly number[] = []) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  // 短い音声でも文末までに動きを終え、続く term / think 中は完成した絵を保つ。
  return (index: number) => {
    const beat = beats[index];
    const scale = beat
      ? Math.max(1, (seconds[index] ?? 0) / Math.max(0.001, beat.end - beat.start))
      : 1;
    return elapsed(index) * scale;
  };
}

export function useTime() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
}

export function Stage({ children }: { children: ReactNode }) {
  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      aria-hidden="true"
      style={{ background: "white", fontFamily: '"Noto Sans JP", sans-serif' }}
    >
      {children}
    </svg>
  );
}

/** 入るときだけ 0.94 → 1。消えるときは opacity だけを変える。 */
export function Appear({
  x = 0,
  y = 0,
  amount = 1,
  opacity = 1,
  children,
}: {
  x?: number;
  y?: number;
  amount?: number;
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${0.94 + 0.06 * amount})`} opacity={amount * opacity}>
      {children}
    </g>
  );
}

export function textWidth(text: string, font: number) {
  return Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;
}

/** 中心が (x, y) の札。 */
export function Chip({
  x,
  y,
  text,
  color,
  solid = false,
  font = 30,
  amount = 1,
  opacity = 1,
  mono = false,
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
}) {
  const w = textWidth(text, font) + 48;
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
        fontFamily={mono ? MONO : undefined}
        fill={solid ? "white" : colors.ink}
      >
        {text}
      </text>
    </Appear>
  );
}

/** 左上が (x, y) の枠。 */
export function Panel({
  x,
  y,
  w,
  h,
  color = colors.gray,
  amount = 1,
  opacity = 1,
  fill = "white",
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color?: string;
  amount?: number;
  opacity?: number;
  fill?: string;
  children?: ReactNode;
}) {
  return (
    <Appear x={x + w / 2} y={y + h / 2} amount={amount} opacity={opacity}>
      <g transform={`translate(${-w / 2} ${-h / 2})`}>
        <rect width={w} height={h} rx={18} fill={fill} stroke={color} strokeWidth={5} />
        {children}
      </g>
    </Appear>
  );
}

export function Frame({
  x,
  y,
  w,
  h,
  amount,
  color = colors.accent,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount: number;
  color?: string;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={14}
      fill="none"
      stroke={color}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

export function Mark({
  x,
  y,
  kind,
  amount = 1,
  size = 22,
}: {
  x: number;
  y: number;
  kind: "ok" | "ng";
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {kind === "ok" ? (
        <circle r={size} fill="none" stroke={colors.ok} strokeWidth={6} />
      ) : (
        <path
          d={`M ${-size * 0.75} ${-size * 0.75} L ${size * 0.75} ${size * 0.75} M ${size * 0.75} ${-size * 0.75} L ${-size * 0.75} ${size * 0.75}`}
          fill="none"
          stroke={colors.ng}
          strokeWidth={6}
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

export function Picture({
  which,
  x,
  y,
  size,
  amount = 1,
}: {
  which: "customer" | "robot";
  x: number;
  y: number;
  size: number;
  amount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <foreignObject x={-size / 2} y={-size / 2} width={size} height={size}>
        <Img
          src={which === "customer" ? customer : robot}
          alt=""
          style={{ display: "block", width: size, height: size }}
        />
      </foreignObject>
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
  const head = 22;
  return (
    <g
      opacity={draw > 0 ? 1 : 0}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${from.x} ${from.y} L ${tip.x} ${tip.y}`} />
      <path
        d={`M ${tip.x - ux * head - uy * head * 0.6} ${tip.y - uy * head + ux * head * 0.6} L ${tip.x} ${tip.y} L ${tip.x - ux * head + uy * head * 0.6} ${tip.y - uy * head - ux * head * 0.6}`}
        opacity={draw >= 0.95 ? 1 : 0}
      />
    </g>
  );
}

export type Cell = {
  t?: string;
  mark?: "ok" | "ng";
  color?: string;
  mono?: boolean;
  /** 0〜1。省略は 1。 */
  a?: number;
  bold?: boolean;
};

/** 左上が (x, y) の表。見出しの行と、行ごとに出る量 (rowAmounts)。 */
export function Table({
  x,
  y,
  cols,
  rows,
  rowH = 78,
  head = 1,
  rowAmounts,
  font = 30,
  fills = [],
  frames = [],
}: {
  x: number;
  y: number;
  cols: { w: number; head: string; align?: "start" | "middle" }[];
  rows: Cell[][];
  rowH?: number;
  head?: number;
  rowAmounts?: readonly number[];
  font?: number;
  /** 行ごとの背景色 (薄い色)。 */
  fills?: readonly (string | undefined)[];
  /** 行を囲むピンクの枠 (行の番号と量)。 */
  frames?: readonly { row: number; amount: number }[];
}) {
  const total = cols.reduce((s, c) => s + c.w, 0);
  const colX = (i: number) => cols.slice(0, i).reduce((s, c) => s + c.w, 0);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={head}>
        <rect width={total} height={rowH} rx={14} fill={colors.gray} />
        {cols.map((c, i) => (
          <text
            key={c.head}
            x={colX(i) + (c.align === "middle" ? c.w / 2 : 22)}
            y={rowH / 2 + font * 0.35}
            textAnchor={c.align === "middle" ? "middle" : "start"}
            fontSize={font}
            fontWeight={700}
            fill={colors.ink}
          >
            {c.head}
          </text>
        ))}
      </g>
      {rows.map((row, r) => {
        const amount = rowAmounts ? rowAmounts[r] : 1;
        const top = (r + 1) * rowH + 8;
        const rowKey = row.map((c) => c.t ?? c.mark ?? "").join("|");
        return (
          <Appear key={`${rowKey}-${top}`} y={top} amount={amount}>
            <rect
              width={total}
              height={rowH}
              rx={10}
              fill={fills[r] ?? "white"}
              stroke={colors.gray}
              strokeWidth={3}
            />
            {row.map((cell, i) => {
              const cx = colX(i) + (cols[i].align === "middle" ? cols[i].w / 2 : 22);
              const o = cell.a ?? 1;
              if (cell.mark)
                return (
                  <Mark
                    key={cols[i].head}
                    x={cx}
                    y={rowH / 2}
                    kind={cell.mark}
                    amount={o}
                    size={20}
                  />
                );
              return (
                <text
                  key={cols[i].head}
                  x={cx}
                  y={rowH / 2 + font * 0.35}
                  textAnchor={cols[i].align === "middle" ? "middle" : "start"}
                  fontSize={font}
                  fontWeight={cell.bold ? 700 : 500}
                  fontFamily={cell.mono ? MONO : undefined}
                  fill={cell.color ?? colors.ink}
                  opacity={o}
                >
                  {cell.t}
                </text>
              );
            })}
          </Appear>
        );
      })}
      {frames.map((f) => (
        <Frame
          key={f.row}
          x={-8}
          y={(f.row + 1) * rowH + 8 - 8}
          w={total + 16}
          h={rowH + 16}
          amount={f.amount}
        />
      ))}
    </g>
  );
}

export type ChoiceItem = { id: string; lines: string[] };

/** 確認の問題の選択肢。中心 x=960、幅 1500。 */
export function Choices({
  items,
  amounts,
  answer = 0,
  rejects = [],
  dim = [],
  tags = [],
  top = 300,
  step = 230,
}: {
  items: readonly ChoiceItem[];
  amounts: readonly number[];
  /** 正解の選択肢に出す ○ の量。 */
  answer?: number;
  /** 選択肢ごとの ✕ の量。 */
  rejects?: readonly number[];
  dim?: readonly number[];
  /** 選択肢ごとの札 (文)。 */
  tags?: readonly { text: string; amount: number; color: string }[];
  top?: number;
  step?: number;
}) {
  return (
    <g>
      {items.map((item, i) => {
        const y = top + i * step;
        const tag = tags[i];
        return (
          <Appear
            key={item.id}
            x={960}
            y={y}
            amount={amounts[i] ?? 1}
            opacity={1 - (dim[i] ?? 0) * 0.55}
          >
            <rect x={-750} y={-90} width={1500} height={180} rx={20} fill={colors.gray} />
            <circle cx={-690} r={30} fill={colors.claude} />
            <text x={-690} y={11} textAnchor="middle" fontSize={34} fontWeight={600} fill="white">
              {item.id}
            </text>
            {item.lines.map((line, row) => (
              <text
                key={line}
                x={-630}
                y={11 + (row - (item.lines.length - 1) / 2) * 52}
                fontSize={36}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
            {tag ? (
              <g opacity={tag.amount}>
                <rect
                  x={640 - textWidth(tag.text, 28) - 40}
                  y={-25}
                  width={textWidth(tag.text, 28) + 40}
                  height={50}
                  rx={12}
                  fill="white"
                  stroke={tag.color}
                  strokeWidth={4}
                />
                <text
                  x={660 - textWidth(tag.text, 28) - 40}
                  y={9}
                  fontSize={28}
                  fontWeight={600}
                  fill={colors.ink}
                >
                  {tag.text}
                </text>
              </g>
            ) : null}
          </Appear>
        );
      })}
      {items.map((item, i) => {
        const y = top + i * step;
        if (i === answer) return null;
        return (
          <Mark
            key={`x-${item.id}`}
            x={960 + 705}
            y={y}
            kind="ng"
            amount={rejects[i] ?? 0}
            size={26}
          />
        );
      })}
    </g>
  );
}

/** 正解の ○。Choices の外で、答えの場面だけ重ねる。 */
export function AnswerMark({
  index,
  amount,
  top = 300,
  step = 230,
}: {
  index: number;
  amount: number;
  top?: number;
  step?: number;
}) {
  return <Mark x={960 + 705} y={top + index * step} kind="ok" amount={amount} size={26} />;
}
