import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import robot from "../../assets/art/robot.png";

// 同じ名前は同じ色: ツール = 青、リソース = 紫、プロンプト = 橙。強調はピンクの枠だけ。
export const colors = {
  tool: "#2563EB",
  resource: "#8330C7",
  prompt: "#D9730D",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F4F4F6",
  ink: "#0E0E10",
  muted: "#5C5C66",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export function progress(time: number, delay = 0, duration = 0.6) {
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

/** ピンクの強調の枠。 */
export function Focus({
  x,
  y,
  w,
  h,
  amount,
  radius = 16,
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
      x={x - 6}
      y={y - 6}
      width={w + 12}
      height={h + 12}
      rx={radius}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

/** 色つきの札。原点は札の中心。 */
export function Tag({
  text,
  w,
  h = 74,
  fill,
  color = "white",
  font = 32,
  amount = 1,
  focus = 0,
  x = 0,
  y = 0,
  opacity = 1,
  mono = false,
}: {
  text: string;
  w: number;
  h?: number;
  fill: string;
  color?: string;
  font?: number;
  amount?: number;
  focus?: number;
  x?: number;
  y?: number;
  opacity?: number;
  mono?: boolean;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2.4} fill={fill} />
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
      <Focus x={-w / 2} y={-h / 2} w={w} h={h} amount={focus} radius={h / 2.4 + 6} />
    </Appear>
  );
}

/** 矢印。`amount` で線が伸び、先端に矢じりが付く。 */
export function Arrow({
  from,
  to,
  color,
  amount,
  width = 7,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color: string;
  amount: number;
  width?: number;
}) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const head = 26;
  const tip = { x: from.x + dx * amount, y: from.y + dy * amount };
  const base = { x: tip.x - ux * head, y: tip.y - uy * head };
  return (
    <g opacity={amount > 0 ? 1 : 0}>
      <line
        x1={from.x}
        y1={from.y}
        x2={base.x}
        y2={base.y}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
      />
      <path
        d={`M ${tip.x} ${tip.y} L ${base.x - uy * 14} ${base.y + ux * 14} L ${base.x + uy * 14} ${base.y - ux * 14} Z`}
        fill={color}
      />
    </g>
  );
}

/** ロボット (Claude)。原点は絵の中心。 */
export function Claude({ size = 200 }: { size?: number }) {
  return (
    <foreignObject x={-size / 2} y={-size / 2} width={size} height={size}>
      <Img src={robot} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

export function Question({
  text,
  amount,
  size = 44,
}: {
  text: string;
  amount: number;
  size?: number;
}) {
  return (
    <Appear x={960} y={170} amount={amount}>
      <text textAnchor="middle" fontSize={size} fontWeight={700} fill={colors.ink}>
        {text}
      </text>
    </Appear>
  );
}

/** 選択肢。x=1240..1840 に 3 つ。○・✕ は x=1790..1830。 */
export function Choices({
  items,
  amounts = [1, 1, 1],
  answer = 0,
  rejects = [0, 0, 0],
  right,
}: {
  items: readonly { id: string; lines: readonly string[] }[];
  amounts?: readonly number[];
  answer?: number;
  rejects?: readonly number[];
  right: number;
}) {
  return (
    <g>
      {items.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={350 + i * 205} amount={amounts[i]}>
          <g opacity={i === right ? 1 : 1 - (rejects[i] ?? 0) * 0.4}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.muted} />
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
          {i === right ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={GREEN} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={270} amount={rejects[i] ?? 0}>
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

/** 担当者。原点は胴の中心あたり。 */
export function Person({ amount, focus }: { amount: number; focus: number }) {
  return (
    <g opacity={amount}>
      <circle cy={-32} r={26} fill="#E8B796" />
      <path d="M -40 48 Q -40 6 0 6 Q 40 6 40 48 Z" fill={colors.muted} />
      <path d="M -26 -46 Q 0 -76 26 -46 Q 10 -54 -26 -46 Z" fill={colors.ink} />
      <rect
        x={-66}
        y={-84}
        width={132}
        height={148}
        rx={14}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={focus}
      />
    </g>
  );
}
