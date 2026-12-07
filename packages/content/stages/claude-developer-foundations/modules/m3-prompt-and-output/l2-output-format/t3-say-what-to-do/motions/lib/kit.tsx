import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";

// 同じ名前は同じ色: 問い合わせ・JSON の本文 = 青、Claude・stop_reason = 紫、強調 = ピンク、失敗 = 赤。
export const colors = {
  user: "#2563EB",
  assistant: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  error: RED,
  ok: GREEN,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export function progress(time: number, delay = 0, duration = 0.6) {
  return interpolate(time, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** 文が始まってからの秒数。音声が短くても文末までに動きを終えるよう、seconds (見込みの長さ) で伸ばす。 */
export function useBeats(beats: MotionProps["beats"], seconds: number | readonly number[] = 3) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  return (index: number) => {
    const beat = beats[index];
    const want = typeof seconds === "number" ? seconds : (seconds[index] ?? 3);
    const scale = beat ? Math.max(1, want / Math.max(0.001, beat.end - beat.start)) : 1;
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

export type Point = { x: number; y: number };

export function T({
  x = 0,
  y = 0,
  size = 32,
  weight = 400,
  fill = colors.ink,
  anchor = "start",
  mono = false,
  opacity = 1,
  children,
}: {
  x?: number;
  y?: number;
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
  opacity?: number;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      textAnchor={anchor}
      dominantBaseline="central"
      opacity={opacity}
      fontFamily={mono ? MONO : undefined}
      style={{ whiteSpace: "pre" }}
    >
      {children}
    </text>
  );
}

export type Row = {
  text: string;
  color?: string;
  mono?: boolean;
  size?: number;
  weight?: number;
  opacity?: number;
};

/** 中心が (x, y) の札。title は札の上、rows は札の中。 */
export function Card({
  x,
  y,
  w,
  h,
  title,
  titleColor = colors.ink,
  rows = [],
  border = colors.gray,
  fill = "white",
  dashed = false,
  center = false,
  amount = 1,
  opacity = 1,
  frame = 0,
  borderWidth = 5,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  titleColor?: string;
  rows?: Row[];
  border?: string;
  fill?: string;
  dashed?: boolean;
  center?: boolean;
  amount?: number;
  opacity?: number;
  frame?: number;
  borderWidth?: number;
}) {
  const heights = rows.map((r) => (r.size ?? 30) * 1.55);
  const total = heights.reduce((s, v) => s + v, 0);
  let cursor = -total / 2;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      {title ? (
        <T y={-h / 2 - 30} size={30} anchor="middle" fill={titleColor}>
          {title}
        </T>
      ) : null}
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={18}
        fill={fill}
        stroke={border}
        strokeWidth={borderWidth}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      {rows.map((r, i) => {
        const cy = cursor + heights[i] / 2;
        cursor += heights[i];
        return (
          <T
            // biome-ignore lint/suspicious/noArrayIndexKey: 行は固定で、同じ文字が並ぶことがある
            key={`${r.text}-${i}`}
            x={center ? 0 : -w / 2 + 28}
            y={cy}
            size={r.size ?? 30}
            weight={r.weight ?? 400}
            fill={r.color ?? colors.ink}
            anchor={center ? "middle" : "start"}
            mono={r.mono}
            opacity={r.opacity ?? 1}
          >
            {r.text}
          </T>
        );
      })}
      <rect
        x={-w / 2 - 10}
        y={-h / 2 - 10}
        width={w + 20}
        height={h + 20}
        rx={24}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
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
  const w =
    Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font + 44;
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
      <T size={font} weight={600} anchor="middle" fill={solid ? "white" : colors.ink} y={2}>
        {text}
      </T>
    </Appear>
  );
}

export function Arrow({
  from,
  to,
  color = colors.ink,
  draw = 1,
  width = 7,
}: {
  from: Point;
  to: Point;
  color?: string;
  draw?: number;
  width?: number;
}) {
  const x2 = from.x + (to.x - from.x) * draw;
  const y2 = from.y + (to.y - from.y) * draw;
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const head = (a: number) => `${x2 - Math.cos(angle + a) * 30} ${y2 - Math.sin(angle + a) * 30}`;
  return (
    <g
      opacity={draw > 0 ? 1 : 0}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${from.x} ${from.y} L ${x2} ${y2}`} />
      {draw > 0.3 ? <path d={`M ${head(-0.5)} L ${x2} ${y2} L ${head(0.5)}`} /> : null}
    </g>
  );
}

/** 緑の○ か 赤の✕。 */
export function Mark({
  x,
  y,
  kind,
  amount = 1,
  r = 22,
}: {
  x: number;
  y: number;
  kind: "ok" | "ng";
  amount?: number;
  r?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {kind === "ok" ? (
        <circle r={r} fill="none" stroke={colors.ok} strokeWidth={6} />
      ) : (
        <path
          d={`M ${-r * 0.75} ${-r * 0.75} L ${r * 0.75} ${r * 0.75} M ${r * 0.75} ${-r * 0.75} L ${-r * 0.75} ${r * 0.75}`}
          fill="none"
          stroke={colors.error}
          strokeWidth={6}
          strokeLinecap="round"
        />
      )}
    </Appear>
  );
}

export function QuestionMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <T size={190} weight={700} fill={colors.accent} anchor="middle">
        ?
      </T>
    </Appear>
  );
}

/** 確認の問題の選択肢。中心 x=960、幅 1500、高さ 130。 */
export type Choice = { id: string; lines: string[] };
export function ChoiceList({
  items,
  top,
  amounts = [1, 1, 1],
  marks = [0, 0, 0],
  answer = 0,
  tags = [],
  tagAmounts = [0, 0, 0],
  dim = [0, 0, 0],
}: {
  items: Choice[];
  top: number;
  amounts?: readonly number[];
  marks?: readonly number[];
  answer?: number;
  tags?: readonly string[];
  tagAmounts?: readonly number[];
  dim?: readonly number[];
}) {
  return (
    <g>
      {items.map((c, i) => (
        <Appear key={c.id} x={960} y={top + i * 150} amount={amounts[i] ?? 1}>
          <g opacity={1 - (dim[i] ?? 0) * 0.55}>
            <rect x={-750} y={-65} width={1500} height={130} rx={18} fill={colors.gray} />
            <circle cx={-700} r={26} fill={colors.assistant} />
            <T x={-700} size={30} weight={600} fill="white" anchor="middle">
              {c.id}
            </T>
            {c.lines.map((line, row) => (
              <T
                key={line}
                x={-650}
                y={(row - (c.lines.length - 1) / 2) * 42}
                size={32}
                fill={colors.ink}
              >
                {line}
              </T>
            ))}
          </g>
          {tags[i] ? (
            <Chip
              x={500}
              y={0}
              text={tags[i]}
              color={i === answer ? colors.ok : colors.error}
              font={26}
              amount={tagAmounts[i] ?? 0}
            />
          ) : null}
          <Mark x={690} y={0} kind={i === answer ? "ok" : "ng"} amount={marks[i] ?? 0} r={24} />
        </Appear>
      ))}
    </g>
  );
}

/** 問題の見出しと、状況の札 (行ごとに色を付けられる)。 */
export function QuizHead({
  question,
  rows,
  amount = 1,
  caseAmount = 1,
  caseH = 170,
}: {
  question: string;
  rows: Row[];
  amount?: number;
  caseAmount?: number;
  caseH?: number;
}) {
  return (
    <g>
      <Appear x={960} y={90} amount={amount}>
        <T size={42} weight={700} anchor="middle">
          {question}
        </T>
      </Appear>
      <Card x={960} y={150 + caseH / 2 + 20} w={1500} h={caseH} rows={rows} amount={caseAmount} />
    </g>
  );
}
