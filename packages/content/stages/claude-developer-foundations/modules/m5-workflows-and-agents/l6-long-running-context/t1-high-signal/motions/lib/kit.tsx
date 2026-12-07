import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";

export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
  mute: "#8A8A94",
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

/** 文 i が始まってからの秒数 (短い音声でも文末までに動きを終えるよう伸ばす)。 */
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

/** 絵を決める時刻 (秒)。コードの枠の強調や下線に渡す。 */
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

export type Point = { x: number; y: number };
/** 両端では静止し、中央で高くなる弧。 */
export function flight(from: Point, to: Point, amount: number, height = 120) {
  const p = amount * amount * (3 - 2 * amount);
  return {
    x: from.x + (to.x - from.x) * p,
    y: from.y + (to.y - from.y) * p - Math.sin(Math.PI * p) * height,
  };
}

const advance = (char: string) => (/^[\x20-\x7e]$/u.test(char) ? 0.6 : 1);
export const widthOf = (text: string, font: number) =>
  Array.from(text).reduce((sum, char) => sum + advance(char), 0) * font;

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
      x={x - 5}
      y={y - 5}
      width={width + 10}
      height={height + 10}
      rx={radius}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

/** 札。x,y は左上。lines は中央ぞろえ。 */
export function Blk({
  x,
  y,
  w,
  h,
  lines,
  fill = colors.gray,
  ink = colors.ink,
  font = 28,
  mono = false,
  amount = 1,
  opacity = 1,
  focus = 0,
  stroke,
  dashed = false,
  radius = 14,
  align = "middle",
  weight = 600,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lines: readonly string[];
  fill?: string;
  ink?: string;
  font?: number;
  mono?: boolean;
  amount?: number;
  opacity?: number;
  focus?: number;
  stroke?: string;
  dashed?: boolean;
  radius?: number;
  align?: "middle" | "start";
  weight?: number;
}) {
  const step = font * 1.35;
  const top = h / 2 - ((lines.length - 1) * step) / 2 + font * 0.35;
  return (
    <Appear x={x + w / 2} y={y + h / 2} amount={amount} opacity={opacity}>
      <g transform={`translate(${-w / 2} ${-h / 2})`}>
        <rect
          width={w}
          height={h}
          rx={radius}
          fill={fill}
          stroke={stroke ?? "none"}
          strokeWidth={stroke ? 4 : 0}
          strokeDasharray={dashed ? "12 8" : undefined}
        />
        {lines.map((line, row) => (
          <text
            key={line}
            x={align === "middle" ? w / 2 : 22}
            y={top + row * step}
            textAnchor={align}
            fontSize={font}
            fontWeight={weight}
            fontFamily={mono ? MONO : undefined}
            fill={ink}
          >
            {line}
          </text>
        ))}
        <Focus x={0} y={0} width={w} height={h} amount={focus} radius={radius + 4} />
      </g>
    </Appear>
  );
}

/** 枠 (コンテキストウィンドウなど)。上に題を置く。 */
export function Win({
  x,
  y,
  w,
  h,
  title,
  amount = 1,
  stroke = colors.gray,
  titleColor = colors.ink,
  titleMono = false,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title?: string;
  amount?: number;
  stroke?: string;
  titleColor?: string;
  titleMono?: boolean;
  children?: ReactNode;
}) {
  return (
    <g opacity={amount}>
      {title ? (
        <text
          x={x + w / 2}
          y={y - 18}
          textAnchor="middle"
          fontSize={30}
          fontWeight={600}
          fontFamily={titleMono ? MONO : undefined}
          fill={titleColor}
        >
          {title}
        </text>
      ) : null}
      <rect x={x} y={y} width={w} height={h} rx={26} fill="white" stroke={stroke} strokeWidth={6} />
      {children}
    </g>
  );
}

export function Mark({
  kind,
  x,
  y,
  amount,
  size = 22,
}: {
  kind: "ok" | "ng";
  x: number;
  y: number;
  amount: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {kind === "ok" ? (
        <circle r={size} fill="none" stroke={colors.green} strokeWidth={6} />
      ) : (
        <path
          d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`}
          fill="none"
          stroke={colors.red}
          strokeWidth={7}
          strokeLinecap="round"
        />
      )}
    </Appear>
  );
}

export function QMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={28} fill="white" stroke={colors.accent} strokeWidth={5} />
      <text y={12} textAnchor="middle" fontSize={38} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

/** 矢印。from → to を amount で伸ばす。 */
export function Arrow({
  from,
  to,
  amount,
  color = colors.ink,
  width = 6,
  dashed = false,
}: {
  from: Point;
  to: Point;
  amount: number;
  color?: string;
  width?: number;
  dashed?: boolean;
}) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const end = { x: from.x + dx * amount, y: from.y + dy * amount };
  const head = 22;
  const lineEnd = { x: end.x - ux * head * 0.6, y: end.y - uy * head * 0.6 };
  return (
    <g opacity={Math.min(1, amount * 3)}>
      <line
        x1={from.x}
        y1={from.y}
        x2={lineEnd.x}
        y2={lineEnd.y}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? "14 10" : undefined}
      />
      <polygon
        points={`${end.x},${end.y} ${end.x - ux * head - uy * head * 0.55},${end.y - uy * head + ux * head * 0.55} ${end.x - ux * head + uy * head * 0.55},${end.y - uy * head - ux * head * 0.55}`}
        fill={color}
      />
    </g>
  );
}

/** 場面の説明の札 (質問・状況)。x,y は左上。 */
export function Note({
  x,
  y,
  w,
  title,
  lines,
  amount = 1,
  opacity = 1,
  focus = 0,
  fill = colors.soft,
  font = 30,
  mono = false,
}: {
  x: number;
  y: number;
  w: number;
  title?: string;
  lines: readonly string[];
  amount?: number;
  opacity?: number;
  focus?: number;
  fill?: string;
  font?: number;
  mono?: boolean;
}) {
  const step = font * 1.45;
  const head = title ? 54 : 0;
  const h = 40 + head + lines.length * step;
  return (
    <Appear x={x + w / 2} y={y + h / 2} amount={amount} opacity={opacity}>
      <g transform={`translate(${-w / 2} ${-h / 2})`}>
        <rect width={w} height={h} rx={18} fill={fill} />
        {title ? (
          <text x={26} y={52} fontSize={font - 2} fontWeight={700} fill={colors.mute}>
            {title}
          </text>
        ) : null}
        {lines.map((line, row) => (
          <text
            key={line}
            x={26}
            y={28 + head + step * (row + 0.8)}
            fontSize={font}
            fontFamily={mono ? MONO : undefined}
            fill={colors.ink}
          >
            {line}
          </text>
        ))}
        <Focus x={0} y={0} width={w} height={h} amount={focus} radius={22} />
      </g>
    </Appear>
  );
}
export const noteHeight = (lines: number, title = false, font = 30) =>
  40 + (title ? 54 : 0) + lines * font * 1.45;

/** 試験と同じ形の選択肢。x=930..1850。 */
export const CHOICE_X = 930;
export const CHOICE_W = 920;
export function Choices({
  options,
  amounts = [1, 1, 1],
  answer = 0,
  rejects = [0, 0, 0],
  correct = 1,
}: {
  options: readonly { id: string; lines: readonly string[] }[];
  amounts?: readonly number[];
  answer?: number;
  rejects?: readonly number[];
  correct?: number;
}) {
  const gap = 215;
  return (
    <g>
      {options.map((opt, i) => {
        const isAnswer = i === correct;
        const dim = isAnswer ? 0 : (rejects[i] ?? 0) * 0.4;
        return (
          <Appear
            key={opt.id}
            x={CHOICE_X + CHOICE_W / 2}
            y={250 + i * gap}
            amount={amounts[i] ?? 1}
          >
            <g opacity={1 - dim}>
              <rect
                x={-CHOICE_W / 2}
                y={-90}
                width={CHOICE_W}
                height={180}
                rx={18}
                fill={colors.gray}
              />
              <circle cx={-CHOICE_W / 2 + 50} r={26} fill={colors.violet} />
              <text
                x={-CHOICE_W / 2 + 50}
                y={10}
                textAnchor="middle"
                fontSize={30}
                fontWeight={700}
                fill="white"
              >
                {opt.id}
              </text>
              {opt.lines.map((line, row) => (
                <text
                  key={line}
                  x={-CHOICE_W / 2 + 100}
                  y={10 + (row - (opt.lines.length - 1) / 2) * 42}
                  fontSize={28}
                  fill={colors.ink}
                >
                  {line}
                </text>
              ))}
            </g>
            {isAnswer ? (
              <Mark kind="ok" x={CHOICE_W / 2 - 50} y={0} amount={answer} />
            ) : (
              <Mark kind="ng" x={CHOICE_W / 2 - 50} y={0} amount={rejects[i] ?? 0} />
            )}
          </Appear>
        );
      })}
    </g>
  );
}
