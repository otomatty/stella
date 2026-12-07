import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import robot from "../../assets/art/robot.png";

export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  amber: "#D97706",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  muted: "#5C5C66",
  faint: "#BDBDC6",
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

/** コードの枠 (CodePane) に渡す、場面の頭からの秒数。 */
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

/** 文字列の幅の見積り (半角 0.6・全角 1)。 */
export function textWidth(text: string, font: number) {
  return Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;
}

export function Chip({
  x,
  y,
  text,
  color,
  solid = false,
  mono = false,
  font = 28,
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  solid?: boolean;
  mono?: boolean;
  font?: number;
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
    </Appear>
  );
}

/** 鍵の絵 (環の部分が左、軸が右)。原点は環の中心。 */
export function KeyIcon({ color, size = 40 }: { color: string; size?: number }) {
  const r = size * 0.3;
  return (
    <g fill="none" stroke={color} strokeWidth={size * 0.12} strokeLinecap="round">
      <circle r={r} />
      <path
        d={`M ${r} 0 H ${size * 1.05} M ${size * 0.8} 0 V ${size * 0.3} M ${size * 1.05} 0 V ${size * 0.22}`}
      />
    </g>
  );
}

/** 鍵の札の幅。 */
export function keyTagWidth(font: number, text = "sk-ant-...") {
  return font * 1.9 + textWidth(text, font) * 1.05 + 44;
}

/** 鍵の絵と、伏せた値の札。原点は札の中心。 */
export function KeyTag({
  x,
  y,
  color,
  text = "sk-ant-...",
  font = 26,
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  color: string;
  text?: string;
  font?: number;
  amount?: number;
  opacity?: number;
}) {
  const icon = font * 1.9;
  const w = keyTagWidth(font, text);
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-font * 1.1}
        width={w}
        height={font * 2.2}
        rx={14}
        fill="white"
        stroke={color}
        strokeWidth={4}
      />
      <g transform={`translate(${-w / 2 + 20 + font * 0.5} 0)`}>
        <KeyIcon color={color} size={font * 1.1} />
      </g>
      <text
        x={-w / 2 + 20 + icon}
        y={font * 0.35}
        fontFamily={MONO}
        fontSize={font}
        fontWeight={600}
        fill={color}
      >
        {text}
      </text>
    </Appear>
  );
}

/** 窓。原点は中心。ブラウザーは青、ほかは灰色。子は中心からの座標。 */
export function Win({
  x,
  y,
  w,
  h,
  title,
  color,
  amount = 1,
  opacity = 1,
  titleFont = 26,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  color: string;
  amount?: number;
  opacity?: number;
  titleFont?: number;
  children?: ReactNode;
}) {
  const bar = 52;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={16}
        fill="white"
        stroke={color}
        strokeWidth={5}
      />
      <path
        d={`M ${-w / 2} ${-h / 2 + 16} a 16 16 0 0 1 16 -16 h ${w - 32} a 16 16 0 0 1 16 16 V ${-h / 2 + bar} h ${-w} Z`}
        fill={color}
      />
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={-w / 2 + 28 + i * 24}
          cy={-h / 2 + bar / 2}
          r={7}
          fill="white"
          opacity={0.85}
        />
      ))}
      <text
        x={-w / 2 + 110}
        y={-h / 2 + bar / 2 + titleFont * 0.35}
        fontSize={titleFont}
        fontWeight={600}
        fill="white"
      >
        {title}
      </text>
      <g transform={`translate(0 ${bar / 2})`}>{children}</g>
    </Appear>
  );
}

/** サーバーの箱。原点は中心。 */
export function Box({
  x,
  y,
  w,
  h,
  title,
  color = colors.muted,
  amount = 1,
  opacity = 1,
  dashed = false,
  titleFont = 28,
  titleBottom = false,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  titleBottom?: boolean;
  color?: string;
  amount?: number;
  opacity?: number;
  dashed?: boolean;
  titleFont?: number;
  children?: ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={18}
        fill="white"
        stroke={color}
        strokeWidth={5}
        strokeDasharray={dashed ? "14 10" : undefined}
      />
      <text
        y={titleBottom ? h / 2 - 22 : -h / 2 + titleFont + 14}
        textAnchor="middle"
        fontSize={titleFont}
        fontWeight={700}
        fill={color}
      >
        {title}
      </text>
      {children}
    </Appear>
  );
}

/** Claude (ロボット)。原点は札の中心。 */
export function ClaudeBox({
  x,
  y,
  amount = 1,
  size = 240,
  opacity = 1,
}: {
  x: number;
  y: number;
  amount?: number;
  size?: number;
  opacity?: number;
}) {
  const art = size * 1.1;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <foreignObject x={-art / 2} y={-size * 0.62} width={art} height={art}>
        <Img src={robot} alt="" style={{ display: "block", width: art, height: art }} />
      </foreignObject>
      <text
        y={size * 0.5 + 30}
        textAnchor="middle"
        fontSize={32}
        fontWeight={700}
        fill={colors.violet}
      >
        Claude
      </text>
    </Appear>
  );
}

/** 矢印 (始点から amount ぶん伸びる)。 */
export function Arr({
  x1,
  y1,
  x2,
  y2,
  color = colors.muted,
  amount = 1,
  width = 6,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  amount?: number;
  width?: number;
  dashed?: boolean;
}) {
  const tx = x1 + (x2 - x1) * amount;
  const ty = y1 + (y2 - y1) * amount;
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = 20;
  const p = (d: number) => `${tx - Math.cos(a + d) * head} ${ty - Math.sin(a + d) * head}`;
  return (
    <g
      opacity={Math.min(1, amount * 3)}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${x1} ${y1} L ${tx} ${ty}`} strokeDasharray={dashed ? "14 12" : undefined} />
      <path d={`M ${p(-0.5)} L ${tx} ${ty} L ${p(0.5)}`} opacity={amount > 0.8 ? 1 : 0} />
    </g>
  );
}

/** ピンクの強調の枠。 */
export function Ring({
  x,
  y,
  w,
  h,
  amount = 1,
  r = 14,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount?: number;
  r?: number;
}) {
  return (
    <rect
      x={x - w / 2}
      y={y - h / 2}
      width={w}
      height={h}
      rx={r}
      fill="none"
      stroke={colors.accent}
      strokeWidth={5}
      opacity={amount}
    />
  );
}

export function Cross({
  x,
  y,
  s = 1,
  amount = 1,
}: {
  x: number;
  y: number;
  s?: number;
  amount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d={`M ${-18 * s} ${-18 * s} L ${18 * s} ${18 * s} M ${18 * s} ${-18 * s} L ${-18 * s} ${18 * s}`}
        fill="none"
        stroke={RED}
        strokeWidth={7 * s}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Check({
  x,
  y,
  s = 1,
  amount = 1,
}: {
  x: number;
  y: number;
  s?: number;
  amount?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={24 * s} fill={GREEN} />
      <path
        d={`M ${-11 * s} 0 L ${-3 * s} ${9 * s} L ${12 * s} ${-9 * s}`}
        fill="none"
        stroke="white"
        strokeWidth={5.5 * s}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Appear>
  );
}

export function QuestionMark({
  x,
  y,
  amount,
  size = 160,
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

export function Label({
  x,
  y,
  text,
  font = 28,
  color = colors.ink,
  weight = 600,
  amount = 1,
  opacity = 1,
  anchor = "middle",
  mono = false,
}: {
  x: number;
  y: number;
  text: string;
  font?: number;
  color?: string;
  weight?: number;
  amount?: number;
  opacity?: number;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <text
        textAnchor={anchor}
        fontSize={font}
        fontWeight={weight}
        fill={color}
        fontFamily={mono ? MONO : undefined}
        xmlSpace="preserve"
      >
        {text}
      </text>
    </Appear>
  );
}

/* ---------- 問題と答え (どの動画も同じ形) ---------- */

export type QuizData = {
  situationLabel: string;
  situation: readonly string[];
  codeLabel?: string;
  code?: readonly string[];
  codeFont?: number;
  choices: readonly { id: string; lines: readonly [string, string] }[];
  /** 正解の選択肢の番号 (0 始まり)。 */
  answer: number;
  /** 答えの場面で枠で囲むコードの行 (code が無ければ状況の枠を囲む)。 */
  frameLine?: number;
};

const SIT_FONT = 32;
const sitHeight = (n: number) => 36 + n * 50;

/** 左半分。状況の枠と、あればコード。 */
export function QuizLeft({
  quiz,
  time,
  sit = 1,
  code = 1,
  frame = 0,
  lit,
  second = 1,
}: {
  quiz: QuizData;
  time: number;
  second?: number;
  sit?: number;
  code?: number;
  frame?: number;
  lit?: { at: number; lines: number[] }[];
}) {
  const h = sitHeight(quiz.situation.length);
  const codeY = 250 + h + 90;
  const font = quiz.codeFont ?? 28;
  const lineH = Math.ceil(font * 1.5);
  return (
    <g>
      <Appear x={100} y={0} amount={sit}>
        <text y={210} fontSize={26} fill={colors.ink}>
          {quiz.situationLabel}
        </text>
        <rect x={0} y={232} width={900} height={h} rx={22} fill={colors.blue} />
        {quiz.situation.map((line, i) => (
          <text
            key={line}
            opacity={i === 0 ? 1 : second}
            x={450}
            y={232 + 18 + 50 * i + 38}
            textAnchor="middle"
            fontSize={SIT_FONT}
            fontWeight={600}
            fill="white"
          >
            {line}
          </text>
        ))}
        <g opacity={quiz.code ? 0 : frame}>
          <rect
            x={-10}
            y={222}
            width={920}
            height={h + 20}
            rx={26}
            fill="none"
            stroke={colors.accent}
            strokeWidth={5}
          />
        </g>
      </Appear>
      {quiz.code ? (
        <Appear x={100} y={0} amount={code}>
          <text y={codeY - 30} fontSize={26} fill={colors.ink}>
            {quiz.codeLabel}
          </text>
          <CodePane
            lines={quiz.code}
            x={0}
            y={codeY}
            width={900}
            time={time}
            fontSize={font}
            lit={lit}
          />
          {quiz.frameLine === undefined ? null : (
            <rect
              x={14}
              y={codeY + 28 + quiz.frameLine * lineH - 2}
              width={872}
              height={lineH + 4}
              rx={10}
              fill="none"
              stroke={colors.accent}
              strokeWidth={4}
              opacity={frame}
            />
          )}
        </Appear>
      ) : null}
    </g>
  );
}

/** 右半分。選択肢 A・B・C。 */
export function QuizChoices({
  quiz,
  amounts = [1, 1, 1],
  answer = 0,
  reject = [0, 0, 0],
}: {
  quiz: QuizData;
  amounts?: readonly number[];
  answer?: number;
  reject?: readonly number[];
}) {
  return (
    <g>
      {quiz.choices.map((choice, i) => {
        const correct = i === quiz.answer;
        return (
          <Appear key={choice.id} x={1500} y={330 + i * 215} amount={amounts[i]}>
            <g opacity={correct ? 1 : 1 - reject[i] * 0.45}>
              <rect x={-320} y={-85} width={640} height={170} rx={18} fill={colors.gray} />
              <circle cx={-272} r={25} fill={colors.muted} />
              <text x={-272} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
                {choice.id}
              </text>
              {choice.lines.map((line, row) => (
                <text key={line} x={-228} y={10 + (row - 0.5) * 46} fontSize={28} fill={colors.ink}>
                  {line}
                </text>
              ))}
            </g>
            {correct ? (
              <Appear x={370} y={0} amount={answer}>
                <circle r={22} fill="none" stroke={GREEN} strokeWidth={6} />
              </Appear>
            ) : (
              <Appear x={370} y={0} amount={reject[i]}>
                <path
                  d="M -14 -14 L 14 14 M 14 -14 L -14 14"
                  fill="none"
                  stroke={RED}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              </Appear>
            )}
          </Appear>
        );
      })}
    </g>
  );
}
