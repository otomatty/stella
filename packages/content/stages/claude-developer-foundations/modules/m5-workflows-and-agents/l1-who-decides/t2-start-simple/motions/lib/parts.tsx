import type { ReactNode } from "react";
import { Img } from "remotion";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";
import { Appear, type Point } from "./shared";

// 同じ名前は同じ色: アプリ = 青、Claude = 紫、強調・呼び出し = ピンク。
export const colors = {
  app: "#2563EB",
  claude: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  soft: "#F1F1F4",
  ink: "#0E0E10",
  error: RED,
  ok: GREEN,
};
export const MONO = '"JetBrains Mono", "Noto Sans JP", monospace';
export const TABLE_Y = 780;

const ART = 1024;
const SCALE = 1.04;
const customerX = 480 - ((164 + 859) / 2) * SCALE;
const customerY = 960 - 1023 * SCALE;
/** 元画像の白い画面 (398,540)〜(625,964) を表示座標へ移したもの。 */
export const SCREEN = {
  x: customerX + 398 * SCALE,
  y: customerY + 540 * SCALE,
  width: (625 - 398) * SCALE,
  height: (964 - 540) * SCALE,
};
const CX = SCREEN.x + SCREEN.width / 2;

function Art({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

/** 利用者と、スマホの画面 (指に掛からない y=500〜640 だけを使う)。 */
export function Learner({
  ask = 0,
  askLines = [],
  notice = 0,
  noticeLines = [],
  noticeColor = colors.accent,
}: {
  ask?: number;
  askLines?: readonly string[];
  notice?: number;
  noticeLines?: readonly string[];
  noticeColor?: string;
}) {
  return (
    <g>
      <Art src={customer} x={customerX} y={customerY} size={ART * SCALE} />
      <text
        x={CX}
        y={SCREEN.y + 30}
        textAnchor="middle"
        fontSize={20}
        fontWeight={600}
        fill={colors.ink}
      >
        注文サポート
      </text>
      <Appear x={CX + 4} y={SCREEN.y + 84} amount={ask}>
        <rect x={-100} y={-38} width={200} height={76} rx={14} fill={colors.app} />
        {askLines.map((line, i) => (
          <text
            key={line}
            y={-4 + i * 28 - ((askLines.length - 1) * 28) / 2 + 8}
            textAnchor="middle"
            fontSize={19}
            fontWeight={600}
            fill="white"
          >
            {line}
          </text>
        ))}
      </Appear>
      <Appear x={CX} y={SCREEN.y + 160} amount={notice}>
        <rect
          x={-98}
          y={-38}
          width={196}
          height={76}
          rx={14}
          fill="white"
          stroke={noticeColor}
          strokeWidth={3}
          strokeDasharray="8 6"
        />
        {noticeLines.map((line, i) => (
          <text
            key={line}
            y={-4 + i * 26 - ((noticeLines.length - 1) * 26) / 2 + 8}
            textAnchor="middle"
            fontSize={17}
            fontWeight={600}
            fill={colors.ink}
          >
            {line}
          </text>
        ))}
      </Appear>
    </g>
  );
}

/** 原点は天板中央・上面。ロボットは x=+150。 */
export function ClaudeDesk({
  time = 0,
  reading = 0,
  label = "Claude",
}: {
  time?: number;
  reading?: number;
  label?: string;
}) {
  const scale = 0.9;
  const x = 150;
  const breath = Math.sin((time * Math.PI * 2) / 4) * 2.5 * (1 - reading);
  const tilt = reading * (-2 + Math.sin(time * 1.4) * 0.5);
  const size = ART * scale;
  return (
    <g>
      <g transform={`translate(${x} ${breath}) rotate(${tilt})`}>
        <Art src={robot} x={-size / 2} y={-785 * scale} size={size} />
      </g>
      <rect x={-476} y={20} width={952} height={122} rx={16} fill={colors.gray} />
      <rect x={-500} width={1000} height={30} rx={15} fill={colors.gray} />
      <text x={x} y={94} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.claude}>
        {label}
      </text>
    </g>
  );
}

/** アプリのノート PC。原点は底の中央。 */
export function Laptop({
  x,
  y,
  amount = 1,
  glow = 0,
  dim = 0,
  s = 1,
  label = "アプリ",
  children,
}: {
  x: number;
  y: number;
  amount?: number;
  glow?: number;
  dim?: number;
  s?: number;
  label?: string;
  children?: ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={1 - dim * 0.65}>
      <g transform={`scale(${s})`}>
        <rect x={-150} y={-190} width={300} height={176} rx={14} fill={colors.app} />
        <rect x={-136} y={-176} width={272} height={148} rx={8} fill="white" />
        <rect x={-190} y={-18} width={380} height={18} rx={9} fill={colors.gray} />
        <text y={-120} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.app}>
          {label}
        </text>
        {children}
        <rect
          x={-160}
          y={-200}
          width={320}
          height={196}
          rx={20}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          opacity={glow}
        />
      </g>
    </Appear>
  );
}

/** データの束 (注文のデータ)。原点は中央。 */
export function DataStack({
  x,
  y,
  amount = 1,
  label = "注文のデータ",
  color = colors.ink,
}: {
  x: number;
  y: number;
  amount?: number;
  label?: string;
  color?: string;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text y={-86} textAnchor="middle" fontSize={26} fill={color}>
        {label}
      </text>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={-70}
          y={-62 + i * 40}
          width={140}
          height={32}
          rx={10}
          fill={colors.gray}
          stroke="white"
          strokeWidth={3}
        />
      ))}
    </Appear>
  );
}

export type SlipRow = { text: string; color?: string; opacity?: number; weight?: number };

/** 札 (カード)。原点は中央上の見出しの位置。rows は等幅で並べる。 */
export function Slip({
  x,
  y,
  width,
  rows,
  title,
  titleColor = colors.ink,
  border = colors.gray,
  amount = 1,
  opacity = 1,
  frame = 0,
  dashed = false,
  fontSize = 30,
  fill = "white",
}: {
  x: number;
  y: number;
  width: number;
  rows: readonly SlipRow[];
  title?: string;
  titleColor?: string;
  border?: string;
  amount?: number;
  opacity?: number;
  frame?: number;
  dashed?: boolean;
  fontSize?: number;
  fill?: string;
}) {
  const rowH = fontSize * 1.55;
  const height = rows.length * rowH + 36;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      {title ? (
        <text y={-14} textAnchor="middle" fontSize={28} fontWeight={600} fill={titleColor}>
          {title}
        </text>
      ) : null}
      <rect
        x={-width / 2}
        y={0}
        width={width}
        height={height}
        rx={18}
        fill={fill}
        stroke={border}
        strokeWidth={5}
        strokeDasharray={dashed ? "10 8" : undefined}
      />
      {rows.map((row, i) => (
        <text
          key={row.text}
          x={-width / 2 + 28}
          y={36 + i * rowH + fontSize * 0.2}
          fontFamily={MONO}
          fontSize={fontSize}
          fontWeight={row.weight ?? 400}
          fill={row.color ?? colors.ink}
          opacity={row.opacity ?? 1}
        >
          {row.text}
        </text>
      ))}
      <rect
        x={-width / 2 - 10}
        y={-10}
        width={width + 20}
        height={height + 20}
        rx={24}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

export function slipHeight(rows: number, fontSize = 30) {
  return rows * fontSize * 1.55 + 36;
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

export function QuestionMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text textAnchor="middle" fontSize={190} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}

/** from → to の矢印。draw=0..1 で伸びる。 */
export function Arrow({
  from,
  to,
  color = colors.ink,
  draw = 1,
  width = 7,
  dashed = false,
}: {
  from: Point;
  to: Point;
  color?: string;
  draw?: number;
  width?: number;
  dashed?: boolean;
}) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const end = { x: from.x + dx * draw, y: from.y + dy * draw };
  const head = 22;
  const nx = -uy;
  const ny = ux;
  return (
    <g
      opacity={draw > 0 ? 1 : 0}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={`M ${from.x} ${from.y} L ${end.x - ux * 6} ${end.y - uy * 6}`}
        strokeDasharray={dashed ? "4 14" : undefined}
      />
      <g opacity={draw > 0.9 ? 1 : 0}>
        <path
          d={`M ${to.x - ux * head + nx * head * 0.7} ${to.y - uy * head + ny * head * 0.7} L ${to.x} ${to.y} L ${to.x - ux * head - nx * head * 0.7} ${to.y - uy * head - ny * head * 0.7}`}
        />
      </g>
    </g>
  );
}

export function Cross({
  x,
  y,
  amount = 1,
  size = 22,
  color = RED,
}: {
  x: number;
  y: number;
  amount?: number;
  size?: number;
  color?: string;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <path
        d={`M ${-size} ${-size} L ${size} ${size} M ${size} ${-size} L ${-size} ${size}`}
        fill="none"
        stroke={color}
        strokeWidth={size / 3.5}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export function Ring({
  x,
  y,
  amount = 1,
  size = 22,
}: {
  x: number;
  y: number;
  amount?: number;
  size?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={size} fill="none" stroke={GREEN} strokeWidth={size / 4} />
    </Appear>
  );
}
