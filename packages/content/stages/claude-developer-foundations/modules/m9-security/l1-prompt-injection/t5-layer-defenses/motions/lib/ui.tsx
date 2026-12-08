import type { ReactNode } from "react";
import { Img } from "remotion";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

// 同じ名前は同じ色: アプリの指示 (user) = 青、Claude = 紫、外の文章 = 琥珀、強調 = ピンク。
export const colors = {
  app: "#2563EB",
  claude: "#8330C7",
  outside: "#F59E0B",
  outsideFill: "#FEF3C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  red: RED,
  green: GREEN,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';

/** 文字の幅の見積り (半角 0.6・全角 1)。 */
export function tw(text: string, font: number) {
  return Array.from(text).reduce((s, c) => s + (/[\x20-\x7e]/u.test(c) ? 0.6 : 1), 0) * font;
}

const ART = 1024;
/** 原点は机の天板中央・上面。k は大きさの倍率。 */
export function ClaudeDesk({ k = 0.62, breath = 0 }: { k?: number; breath?: number }) {
  const size = ART * k;
  return (
    <g>
      <foreignObject x={-size / 2} y={-785 * k + breath} width={size} height={size}>
        <Img src={robot} alt="" style={{ display: "block", width: size, height: size }} />
      </foreignObject>
      <rect x={-330} y={14} width={660} height={86} rx={14} fill={colors.gray} />
      <rect x={-350} width={700} height={22} rx={11} fill={colors.gray} />
      <text y={72} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.claude}>
        Claude
      </text>
    </g>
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
  const w = tw(text, font) + 44;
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

/** 文字を載せた帯。kind: app = 青の塗り、outside = 琥珀の薄い塗りと枠。 */
export function Strip({
  x,
  y,
  w,
  text,
  kind,
  font = 28,
  amount = 1,
  opacity = 1,
}: {
  x: number;
  y: number;
  w: number;
  text: string;
  kind: "app" | "outside";
  font?: number;
  amount?: number;
  opacity?: number;
}) {
  const app = kind === "app";
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-font * 1.0}
        width={w}
        height={font * 2}
        rx={12}
        fill={app ? colors.app : colors.outsideFill}
        stroke={app ? colors.app : colors.outside}
        strokeWidth={3}
      />
      <text
        y={font * 0.36}
        textAnchor="middle"
        fontSize={font}
        fontWeight={600}
        fill={app ? "white" : colors.ink}
      >
        {text}
      </text>
    </Appear>
  );
}

/** ラベル付きの枠。ラベルは枠の上端の外に置く。 */
export function Box({
  x,
  y,
  w,
  h,
  label,
  color = colors.ink,
  amount = 1,
  opacity = 1,
  dash = false,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  color?: string;
  amount?: number;
  opacity?: number;
  dash?: boolean;
  children?: ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      {label ? (
        <text
          x={-w / 2 + 6}
          y={-h / 2 - 18}
          fontFamily={MONO}
          fontSize={30}
          fontWeight={600}
          fill={color}
        >
          {label}
        </text>
      ) : null}
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={18}
        fill="white"
        stroke={color}
        strokeWidth={5}
        strokeDasharray={dash ? "10 8" : undefined}
      />
      {children}
    </Appear>
  );
}

export function Frame({
  x,
  y,
  w,
  h,
  amount,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount: number;
}) {
  return (
    <rect
      x={x - w / 2}
      y={y - h / 2}
      width={w}
      height={h}
      rx={14}
      fill="none"
      stroke={colors.accent}
      strokeWidth={4}
      opacity={amount}
    />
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
        stroke={RED}
        strokeWidth={7}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Check({
  x,
  y,
  amount,
  size = 22,
}: {
  x: number;
  y: number;
  amount: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={size} fill="none" stroke={GREEN} strokeWidth={6} />
    </Appear>
  );
}

/** 上から下 (または横) へ引く矢印。draw は 0〜1。 */
export function Arrow({
  from,
  to,
  color = colors.ink,
  draw = 1,
  width = 7,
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
  const head = 24;
  return (
    <g
      opacity={draw > 0 ? 1 : 0}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${from.x} ${from.y} L ${end.x - ux * 4} ${end.y - uy * 4}`} />
      {draw > 0.85 ? (
        <path
          d={`M ${to.x - ux * head - uy * head * 0.6} ${to.y - uy * head + ux * head * 0.6} L ${to.x} ${to.y} L ${to.x - ux * head + uy * head * 0.6} ${to.y - uy * head - ux * head * 0.6}`}
        />
      ) : null}
    </g>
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

export type Choice = { id: string; lines: string[] };

/** 選択肢 3 つ。箱は x=1000..1880 (中心 1440)、○・✕ は箱の右端の内側 x=1840。 */
export function Choices({
  items,
  amounts = [1, 1, 1],
  correct = -1,
  answer = 0,
  rejects = [0, 0, 0],
  dims = [0, 0, 0],
}: {
  items: readonly Choice[];
  amounts?: readonly number[];
  correct?: number;
  answer?: number;
  rejects?: readonly number[];
  dims?: readonly number[];
}) {
  return (
    <g>
      {items.map((choice, i) => (
        <Appear key={choice.id} x={1440} y={330 + i * 215} amount={amounts[i]}>
          <g opacity={1 - dims[i] * 0.6}>
            <rect x={-440} y={-85} width={880} height={170} rx={18} fill={colors.gray} />
            <circle cx={-390} r={26} fill={colors.claude} />
            <text x={-390} y={10} textAnchor="middle" fontSize={30} fontWeight={600} fill="white">
              {choice.id}
            </text>
            {choice.lines.map((line, row) => (
              <text
                key={line}
                x={-340}
                y={10 + (row - (choice.lines.length - 1) / 2) * 46}
                fontSize={30}
                fill={colors.ink}
              >
                {line}
              </text>
            ))}
          </g>
          {i === correct ? (
            <Check x={400} y={0} amount={answer} />
          ) : (
            <Cross x={400} y={0} amount={rejects[i]} />
          )}
        </Appear>
      ))}
    </g>
  );
}

export function Question({ lines, amount = 1 }: { lines: readonly string[]; amount?: number }) {
  return (
    <Appear x={80} y={170} amount={amount}>
      {lines.map((line, i) => (
        <text key={line} y={i * 58} fontSize={44} fontWeight={700} fill={colors.ink}>
          {line}
        </text>
      ))}
    </Appear>
  );
}
