import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";

// 同じ名前は同じ色。動画 1 本で 2〜3 色まで。強調はピンクの枠だけ。
export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
  green: GREEN,
  red: RED,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export function progress(time: number, delay = 0, duration = 0.6) {
  return interpolate(time, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** 文 index が始まってからの秒数。短い音声でも文末までに動きを終える。 */
export function useBeats(beats: MotionProps["beats"], seconds: readonly number[] = []) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const elapsed = beatElapsed(beats, frame, fps);
  return (index: number) => {
    const beat = beats[index];
    const scale = beat
      ? Math.max(1, (seconds[index] ?? 0) / Math.max(0.001, beat.end - beat.start))
      : 1;
    return elapsed(index) * scale;
  };
}

export function useSeconds() {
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

const advance = (char: string) => (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1);
export const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((sum, char) => sum + advance(char), 0) * font;

export function Focus({
  x,
  y,
  w,
  h,
  amount,
  radius = 14,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount: number;
  radius?: number;
}) {
  return (
    <rect
      x={x - 5}
      y={y - 5}
      width={w + 10}
      height={h + 10}
      rx={radius}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

/** 文字の札。x, y は左上。lines は行ごとの文字。 */
export function Box({
  x,
  y,
  w,
  h,
  lines,
  fill = "white",
  stroke = colors.gray,
  color = colors.ink,
  font = 28,
  mono = false,
  amount = 1,
  opacity = 1,
  focus = 0,
  weight = 600,
  align = "middle",
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: readonly string[];
  fill?: string;
  stroke?: string;
  color?: string;
  font?: number;
  mono?: boolean;
  amount?: number;
  opacity?: number;
  focus?: number;
  weight?: number;
  align?: "start" | "middle";
  dashed?: boolean;
}) {
  const step = font * 1.4;
  const top = (h - lines.length * step) / 2;
  return (
    <Appear x={x + w / 2} y={y + h / 2} amount={amount} opacity={opacity}>
      <g transform={`translate(${-w / 2} ${-h / 2})`}>
        <rect
          width={w}
          height={h}
          rx={16}
          fill={fill}
          stroke={stroke}
          strokeWidth={4}
          strokeDasharray={dashed ? "10 8" : undefined}
        />
        {lines.map((line, row) => (
          <text
            key={line}
            x={align === "middle" ? w / 2 : 24}
            y={top + step * row + font * 1.02}
            textAnchor={align}
            fontFamily={mono ? MONO : undefined}
            fontSize={font}
            fontWeight={weight}
            fill={color}
          >
            {line}
          </text>
        ))}
        <Focus x={0} y={0} w={w} h={h} amount={focus} />
      </g>
    </Appear>
  );
}

/** 丸い札。x, y は中心。 */
export function Pill({
  x,
  y,
  text,
  fill,
  color = "white",
  font = 28,
  mono = false,
  amount = 1,
  opacity = 1,
  focus = 0,
}: {
  x: number;
  y: number;
  text: string;
  fill: string;
  color?: string;
  font?: number;
  mono?: boolean;
  amount?: number;
  opacity?: number;
  focus?: number;
}) {
  const w = widthOf(text, font) + 48;
  const h = font + 24;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
      <text
        y={font * 0.36}
        textAnchor="middle"
        fontFamily={mono ? MONO : undefined}
        fontSize={font}
        fontWeight={600}
        fill={color}
      >
        {text}
      </text>
      <Focus x={-w / 2} y={-h / 2} w={w} h={h} radius={h / 2 + 5} amount={focus} />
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
        stroke={colors.red}
        strokeWidth={6}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Ring({
  x,
  y,
  amount,
  r = 22,
}: {
  x: number;
  y: number;
  amount: number;
  r?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={r} fill="none" stroke={colors.green} strokeWidth={6} />
    </Appear>
  );
}

export function Question({
  x,
  y,
  amount,
  size = 150,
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

/** 線と矢じり。座標は中心どうし。 */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = colors.ink,
  amount = 1,
  width = 6,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  amount?: number;
  width?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const ex = x1 + dx * amount;
  const ey = y1 + dy * amount;
  const head = 22;
  return (
    <g opacity={amount > 0 ? 1 : 0}>
      <path
        d={`M ${x1} ${y1} L ${ex - ux * head * 0.6} ${ey - uy * head * 0.6}`}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M ${ex} ${ey} L ${ex - ux * head - uy * head * 0.6} ${ey - uy * head + ux * head * 0.6} L ${ex - ux * head + uy * head * 0.6} ${ey - uy * head - ux * head * 0.6} Z`}
        fill={color}
      />
    </g>
  );
}

export type Row = {
  text: string;
  color?: string;
  focus?: number;
  dim?: number;
  amount?: number;
};

/** 記録の札 (等幅の行を縦に並べる)。x, y は左上。 */
export function Record({
  x,
  y,
  w,
  title,
  rows,
  font = 26,
  amount = 1,
  stroke = colors.gray,
}: {
  x: number;
  y: number;
  w: number;
  title?: string;
  rows: readonly Row[];
  font?: number;
  amount?: number;
  stroke?: string;
}) {
  const step = font * 1.7;
  const head = title ? 62 : 0;
  const h = head + 28 + rows.length * step;
  return (
    <Appear x={x + w / 2} y={y + h / 2} amount={amount}>
      <g transform={`translate(${-w / 2} ${-h / 2})`}>
        <rect width={w} height={h} rx={18} fill="white" stroke={stroke} strokeWidth={4} />
        {title ? (
          <text
            x={w / 2}
            y={44}
            textAnchor="middle"
            fontSize={26}
            fontWeight={600}
            fill={colors.ink}
          >
            {title}
          </text>
        ) : null}
        {rows.map((row, i) => {
          const top = head + 14 + i * step;
          const opacity = (row.amount ?? 1) * (1 - 0.6 * (row.dim ?? 0));
          return (
            <g key={row.text} opacity={opacity}>
              <text
                x={26}
                y={top + step * 0.68}
                fontFamily={MONO}
                fontSize={font}
                fontWeight={600}
                fill={row.color ?? colors.ink}
              >
                {row.text}
              </text>
              <Focus
                x={12}
                y={top + 2}
                w={w - 24}
                h={step - 4}
                amount={row.focus ?? 0}
                radius={10}
              />
            </g>
          );
        })}
      </g>
    </Appear>
  );
}

export function recordHeight(rows: number, font = 26, title = true) {
  return (title ? 62 : 0) + 28 + rows * font * 1.7;
}

/** 選択肢。x=1240..1840。○・✕ は x=1790..1830。 */
export function Choices({
  items,
  amounts = [1, 1, 1],
  answer,
  answerAmount = 0,
  rejects = [],
  accent = colors.violet,
}: {
  items: readonly { id: string; lines: readonly string[] }[];
  amounts?: readonly number[];
  answer: number;
  answerAmount?: number;
  rejects?: readonly number[];
  accent?: string;
}) {
  const gap = items.length === 4 ? 160 : 205;
  const top = items.length === 4 ? 250 : 350;
  const boxH = items.length === 4 ? 130 : 160;
  return (
    <g>
      {items.map((choice, i) => {
        const reject = rejects[i] ?? 0;
        return (
          <Appear key={choice.id} x={1540} y={top + i * gap} amount={amounts[i] ?? 1}>
            <g opacity={i === answer ? 1 : 1 - reject * 0.55}>
              <rect x={-300} y={-boxH / 2} width={600} height={boxH} rx={18} fill={colors.gray} />
              <circle cx={-252} r={25} fill={accent} />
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
            {i === answer ? (
              <Ring x={270} y={0} amount={answerAmount} />
            ) : (
              <Cross x={270} y={0} amount={reject} />
            )}
          </Appear>
        );
      })}
    </g>
  );
}

export function Art({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}
export { CodePane } from "../../../../../../../../remotion/lib/code-pane";
