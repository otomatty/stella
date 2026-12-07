import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";

// 同じ名前は同じ色: 利用者 = 青、Claude = 紫、強調 = ピンク。
export const colors = {
  user: "#2563EB",
  assistant: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  muted: "#5C5C66",
  ink: "#0E0E10",
  ok: "#16A34A",
  error: "#E5342B",
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

export function progress(time: number, delay = 0, duration = 0.6) {
  return interpolate(time, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function useTime() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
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

export function Chip({
  x,
  y,
  text,
  color,
  solid = false,
  font = 28,
  mono = false,
  dashed = false,
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  solid?: boolean;
  font?: number;
  mono?: boolean;
  dashed?: boolean;
  amount?: number;
  opacity?: number;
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
        strokeDasharray={dashed ? "8 6" : undefined}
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

export function Mark({
  x,
  y,
  kind,
  amount = 1,
}: {
  x: number;
  y: number;
  kind: "ok" | "ng";
  amount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      {kind === "ok" ? (
        <>
          <circle r={22} fill={colors.ok} />
          <path
            d="M -10 0 L -3 8 L 11 -8"
            fill="none"
            stroke="white"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <circle r={22} fill={colors.error} />
          <path
            d="M -9 -9 L 9 9 M 9 -9 L -9 9"
            fill="none"
            stroke="white"
            strokeWidth={5}
            strokeLinecap="round"
          />
        </>
      )}
    </Appear>
  );
}

export function Arrow({
  from,
  to,
  color = colors.ink,
  draw = 1,
  width = 5,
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
  const head = 20;
  return (
    <g opacity={draw > 0 ? 1 : 0}>
      <line
        x1={from.x}
        y1={from.y}
        x2={end.x - ux * head * 0.6 * draw}
        y2={end.y - uy * head * 0.6 * draw}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
      />
      <path
        d={`M ${end.x} ${end.y} L ${end.x - ux * head - uy * head * 0.6} ${end.y - uy * head + ux * head * 0.6} L ${end.x - ux * head + uy * head * 0.6} ${end.y - uy * head - ux * head * 0.6} Z`}
        fill={color}
        opacity={draw >= 1 ? 1 : 0}
      />
    </g>
  );
}

export type SlipRow = { text: string; color?: string };

/** JSON の札。原点は札の中心。rows は等幅の文字。 */
export function Slip({
  x,
  y,
  width,
  title,
  rows,
  amount = 1,
  state = "none",
  font = 28,
  frameRow,
  frame = 0,
  rowOpacity,
}: {
  x: number;
  y: number;
  width: number;
  title?: string;
  rows: readonly SlipRow[];
  amount?: number;
  state?: "none" | "ok" | "bad" | "focus";
  font?: number;
  frameRow?: number;
  frame?: number;
  rowOpacity?: readonly number[];
}) {
  const lh = font * 1.5;
  const height = rows.length * lh + 36;
  const border = { none: colors.gray, ok: colors.ok, bad: colors.error, focus: colors.accent }[
    state
  ];
  return (
    <Appear x={x} y={y} amount={amount}>
      {title ? (
        <text
          y={-height / 2 - 18}
          textAnchor="middle"
          fontSize={30}
          fontWeight={600}
          fill={colors.ink}
        >
          {title}
        </text>
      ) : null}
      <rect
        x={-width / 2}
        y={-height / 2}
        width={width}
        height={height}
        rx={18}
        fill="white"
        stroke={border}
        strokeWidth={state === "none" ? 5 : 7}
      />
      {rows.map((row, i) => (
        <text
          key={row.text}
          x={-width / 2 + 26}
          y={-height / 2 + 18 + lh * i + font * 1.05}
          fontFamily={MONO}
          fontSize={font}
          fill={row.color ?? colors.ink}
          opacity={rowOpacity?.[i] ?? 1}
        >
          {row.text}
        </text>
      ))}
      {frameRow !== undefined ? (
        <rect
          x={-width / 2 + 10}
          y={-height / 2 + 18 + lh * frameRow}
          width={width - 20}
          height={lh}
          rx={8}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={frame}
        />
      ) : null}
    </Appear>
  );
}

const ART = 1024;
const SCALE = 1.04;
const customerX = 480 - ((164 + 859) / 2) * SCALE;
const customerY = 960 - 1023 * SCALE;

function Art({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** 利用者 (青いシャツ、スマホ)。中心 x=480、下端 y=960。画面の白い枠は x=490..640 付近 (y 480..960)。 */
export function Learner() {
  return <Art src={customer} x={customerX} y={customerY} size={ART * SCALE} />;
}

/** Claude の席。原点は天板中央・上面。ロボットは x+150 に座る。 */
export function ClaudeDesk({ time = 0 }: { time?: number }) {
  const scale = 0.9;
  const x = 150;
  const breath = Math.sin((time * Math.PI * 2) / 4) * 2.5;
  const size = ART * scale;
  return (
    <g>
      <g transform={`translate(${x} ${breath})`}>
        <Art src={robot} x={-size / 2} y={-785 * scale} size={size} />
      </g>
      <rect x={-476} y={20} width={952} height={122} rx={16} fill={colors.gray} />
      <rect x={-500} width={1000} height={30} rx={15} fill={colors.gray} />
      <text x={x} y={94} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.assistant}>
        Claude
      </text>
    </g>
  );
}

export type Choice = { id: string; lines: readonly string[] };

/** 選択肢 3 つ。x=1240..1840。正解は緑の丸、不正解は赤の ✕。 */
export function Choices({
  choices,
  amounts = [1, 1, 1],
  answer = 0,
  answerIndex = 0,
  reject = [0, 0, 0],
}: {
  choices: readonly Choice[];
  amounts?: readonly number[];
  answer?: number;
  answerIndex?: number;
  reject?: readonly number[];
}) {
  return (
    <g>
      {choices.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={330 + i * 215} amount={amounts[i]}>
          <g opacity={i === answerIndex ? 1 : 1 - reject[i] * 0.6}>
            <rect x={-300} y={-85} width={600} height={170} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.assistant} />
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
          {i === answerIndex ? (
            <Appear x={270} amount={answer}>
              <circle r={20} fill="none" stroke={colors.ok} strokeWidth={5} />
            </Appear>
          ) : (
            <Appear x={270} amount={reject[i]}>
              <path
                d="M -16 -16 L 16 16 M 16 -16 L -16 16"
                fill="none"
                stroke={colors.error}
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

/** 確認の問題の状況の札。x=100..1200。 */
export function CaseCard({
  lines,
  amount = 1,
  y = 300,
  font = 34,
}: {
  lines: readonly (string | { text: string; mono: true; color?: string })[];
  amount?: number;
  y?: number;
  font?: number;
}) {
  const lh = font * 1.55;
  const h = lines.length * lh + 56;
  return (
    <Appear x={650} y={y + h / 2} amount={amount}>
      <rect
        x={-550}
        y={-h / 2}
        width={1100}
        height={h}
        rx={22}
        fill="white"
        stroke={colors.gray}
        strokeWidth={6}
      />
      {lines.map((line, i) => {
        const text = typeof line === "string" ? line : line.text;
        const mono = typeof line === "string" ? false : line.mono;
        const color = typeof line === "string" ? colors.ink : (line.color ?? colors.ink);
        return (
          <text
            key={text}
            x={-510}
            y={-h / 2 + 28 + lh * i + font * 1.05}
            fontSize={mono ? font - 4 : font}
            fontFamily={mono ? MONO : undefined}
            fill={color}
          >
            {text}
          </text>
        );
      })}
    </Appear>
  );
}
