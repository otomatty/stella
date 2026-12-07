import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../../remotion/motions";

export const colors = {
  blue: "#2563EB",
  violet: "#8330C7",
  amber: "#D97706",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  green: "#16A34A",
  red: "#E5342B",
};
export const MONO = "'JetBrains Mono', 'Noto Sans JP', monospace";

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

export function textWidth(text: string, font: number, mono = false) {
  return (
    Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? (mono ? 0.62 : 0.6) : 1), 0) *
    font
  );
}

/** 札。x, y は中心。 */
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
}) {
  const w = textWidth(text, font, mono) + 44;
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

/** PDF の紙。x, y は中心。 */
export function PdfSheet({
  x,
  y,
  scale = 1,
  amount = 1,
  opacity = 1,
  color = colors.violet,
  label,
}: {
  x: number;
  y: number;
  scale?: number;
  amount?: number;
  opacity?: number;
  color?: string;
  label?: string;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <g transform={`scale(${scale})`}>
        <rect
          x={-70}
          y={-90}
          width={140}
          height={180}
          rx={12}
          fill="white"
          stroke={color}
          strokeWidth={6}
        />
        <rect x={-70} y={-90} width={140} height={40} rx={12} fill={color} />
        <rect x={-70} y={-62} width={140} height={12} fill={color} />
        <text
          y={-60}
          textAnchor="middle"
          fontSize={26}
          fontWeight={700}
          fill="white"
          fontFamily={MONO}
        >
          PDF
        </text>
        {[-22, 4, 30, 56].map((ly, i) => (
          <rect
            key={ly}
            x={-46}
            y={ly}
            width={i === 3 ? 56 : 92}
            height={10}
            rx={5}
            fill={colors.gray}
          />
        ))}
        {label ? (
          <text y={128} textAnchor="middle" fontSize={26} fontWeight={600} fill={colors.ink}>
            {label}
          </text>
        ) : null}
      </g>
    </Appear>
  );
}

/** 写真の札。x, y は中心。傷は scratch で出す。 */
export function PhotoCard({
  x,
  y,
  scale = 1,
  amount = 1,
  opacity = 1,
  color = colors.blue,
  scratch = true,
  label,
}: {
  x: number;
  y: number;
  scale?: number;
  amount?: number;
  opacity?: number;
  color?: string;
  scratch?: boolean;
  label?: string;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <g transform={`scale(${scale})`}>
        <rect
          x={-100}
          y={-75}
          width={200}
          height={150}
          rx={14}
          fill="white"
          stroke={color}
          strokeWidth={6}
        />
        <rect x={-72} y={-48} width={144} height={96} rx={8} fill={colors.gray} />
        <path d="M -72 48 L -24 -4 L 10 30 L 36 6 L 72 48 Z" fill={color} opacity={0.85} />
        <circle cx={44} cy={-22} r={11} fill="white" />
        {scratch ? (
          <path d="M -8 -30 L 14 -4" stroke={colors.accent} strokeWidth={5} strokeLinecap="round" />
        ) : null}
        {label ? (
          <text y={118} textAnchor="middle" fontSize={26} fontWeight={600} fill={colors.ink}>
            {label}
          </text>
        ) : null}
      </g>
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
  const end = { x: from.x + dx * draw, y: from.y + dy * draw };
  const head = 22;
  return (
    <g opacity={draw > 0 ? 1 : 0}>
      <line
        x1={from.x}
        y1={from.y}
        x2={end.x - ux * head * 0.6 * (draw >= 1 ? 1 : 0)}
        y2={end.y - uy * head * 0.6 * (draw >= 1 ? 1 : 0)}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
      />
      {draw >= 1 ? (
        <path
          d={`M ${to.x} ${to.y} L ${to.x - ux * head - uy * head * 0.55} ${to.y - uy * head + ux * head * 0.55} L ${to.x - ux * head + uy * head * 0.55} ${to.y - uy * head - ux * head * 0.55} Z`}
          fill={color}
        />
      ) : null}
    </g>
  );
}

export function Cross({
  x,
  y = 0,
  amount,
  size = 20,
}: {
  x: number;
  y?: number;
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

export function Circle({
  x,
  y = 0,
  amount,
  r = 26,
}: {
  x: number;
  y?: number;
  amount: number;
  r?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={r} fill="none" stroke={colors.green} strokeWidth={6} />
    </Appear>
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

/** 画像の部品 (正方形)。 */
export function Art({
  src,
  x,
  y,
  size,
  opacity = 1,
}: {
  src: string;
  x: number;
  y: number;
  size: number;
  opacity?: number;
}) {
  return (
    <foreignObject x={x} y={y} width={size} height={size} opacity={opacity}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

export type Choice = { id: string; lines: string[] };

/** 右側の A・B・C。x=1240..1840、1 つの高さ 160。 */
export function Choices({
  items,
  amounts = [1, 1, 1],
  answer = 0,
  rejects = [0, 0, 0],
  answerIndex = 0,
  top = 330,
}: {
  items: readonly Choice[];
  amounts?: readonly number[];
  answer?: number;
  rejects?: readonly number[];
  answerIndex?: number;
  top?: number;
}) {
  return (
    <g>
      {items.map((choice, i) => (
        <Appear key={choice.id} x={1540} y={top + i * 205} amount={amounts[i] ?? 1}>
          <g opacity={i === answerIndex ? 1 : 1 - (rejects[i] ?? 0) * 0.6}>
            <rect x={-300} y={-80} width={600} height={160} rx={18} fill={colors.gray} />
            <circle cx={-252} r={25} fill={colors.violet} />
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
            <Circle x={270} amount={answer} r={20} />
          ) : (
            <Cross x={270} amount={rejects[i] ?? 0} size={16} />
          )}
        </Appear>
      ))}
    </g>
  );
}

/** 左側の「状況」の札。x=60..1100。 */
export function CaseCard({
  title,
  rows,
  amount = 1,
  y = 300,
}: {
  title: string;
  rows: readonly { text: string; color?: string; mono?: boolean }[];
  amount?: number;
  y?: number;
}) {
  return (
    <Appear x={580} y={y + 150} amount={amount}>
      <rect
        x={-520}
        y={-150}
        width={1040}
        height={300 + (rows.length > 3 ? 70 : 0)}
        rx={20}
        fill={colors.gray}
      />
      <text x={-480} y={-86} fontSize={34} fontWeight={700} fill={colors.ink}>
        {title}
      </text>
      {rows.map((r, i) => (
        <text
          key={r.text}
          x={-480}
          y={-20 + i * 62}
          fontSize={r.mono ? 32 : 34}
          fontWeight={600}
          fontFamily={r.mono ? MONO : undefined}
          fill={r.color ?? colors.ink}
        >
          {r.text}
        </text>
      ))}
    </Appear>
  );
}

/** 項目の表 (モデル ID・認証・廃止日)。cx は中央、cellW は 1 つの欄の幅。 */
export const itemRows = [
  {
    label: "モデル ID",
    g: ["claude-opus-5-5"],
    b: ["global.anthropic.", "claude-opus-5-5"],
    mono: true,
  },
  { label: "認証に使う情報", g: ["Google Cloud の認証情報"], b: ["AWS の認証情報"], mono: false },
  { label: "廃止日を決める運営元", g: ["Google"], b: ["AWS"], mono: false },
] as const;

export function ItemsTable({
  cx,
  cellW,
  head = 1,
  rows = [1, 1, 1],
  bedrock = [1, 1, 1],
  labels,
  dim = [0, 0, 0],
  top = 300,
  step = 190,
  font = 26,
}: {
  cx: number;
  cellW: number;
  head?: number;
  rows?: readonly number[];
  bedrock?: readonly number[];
  labels?: readonly number[];
  dim?: readonly number[];
  top?: number;
  step?: number;
  font?: number;
}) {
  const gx = cx - cellW / 2 - 15;
  const bx = cx + cellW / 2 + 15;
  return (
    <g>
      <Pill x={gx} y={top} text="Google Cloud" color={colors.green} solid font={30} amount={head} />
      <Pill
        x={bx}
        y={top}
        text="Amazon Bedrock"
        color={colors.violet}
        solid
        font={30}
        amount={head}
      />
      {itemRows.map((r, i) => {
        const y = top + 130 + i * step;
        const fs = r.mono ? font - 4 : font;
        return (
          <g key={r.label}>
            <Appear
              x={0}
              y={0}
              amount={labels?.[i] ?? rows[i] ?? 1}
              opacity={1 - (dim[i] ?? 0) * 0.55}
            >
              <text x={cx - cellW - 30} y={y - 62} fontSize={28} fontWeight={700} fill={colors.ink}>
                {r.label}
              </text>
            </Appear>
            <Appear x={0} y={0} amount={rows[i] ?? 1} opacity={1 - (dim[i] ?? 0) * 0.55}>
              <rect
                x={gx - cellW / 2}
                y={y - 48}
                width={cellW}
                height={100}
                rx={16}
                fill="white"
                stroke={colors.green}
                strokeWidth={5}
              />
              {r.g.map((t, k) => (
                <text
                  key={t}
                  x={gx}
                  y={y + 8 + (k - (r.g.length - 1) / 2) * 34}
                  textAnchor="middle"
                  fontSize={fs}
                  fontWeight={600}
                  fontFamily={r.mono ? MONO : undefined}
                  fill={colors.ink}
                >
                  {t}
                </text>
              ))}
            </Appear>
            <Appear x={0} y={0} amount={bedrock[i] ?? 1} opacity={1 - (dim[i] ?? 0) * 0.55}>
              <rect
                x={bx - cellW / 2}
                y={y - 48}
                width={cellW}
                height={100}
                rx={16}
                fill="white"
                stroke={colors.violet}
                strokeWidth={5}
              />
              {r.b.map((t, k) => (
                <text
                  key={t}
                  x={bx}
                  y={y + 8 + (k - (r.b.length - 1) / 2) * 34}
                  textAnchor="middle"
                  fontSize={fs}
                  fontWeight={600}
                  fontFamily={r.mono ? MONO : undefined}
                  fill={colors.ink}
                >
                  {t}
                </text>
              ))}
            </Appear>
          </g>
        );
      })}
    </g>
  );
}
