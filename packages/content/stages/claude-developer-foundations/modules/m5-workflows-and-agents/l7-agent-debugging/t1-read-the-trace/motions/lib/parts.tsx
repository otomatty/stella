import type { ReactNode } from "react";
import { Img } from "remotion";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

// 同じ名前は同じ色: toolu_01 (在庫の照会) = 青、toolu_02 (価格の照会) = 紫、強調 = ピンク。
export const colors = {
  a: "#2563EB",
  b: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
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
export function Learner({ ask = 0 }: { ask?: number }) {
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
      <Appear x={CX + 6} y={SCREEN.y + 80} amount={ask}>
        <rect x={-96} y={-30} width={192} height={60} rx={14} fill={colors.a} />
        <rect x={-72} y={-16} width={144} height={8} rx={4} fill="white" />
        <rect x={-72} y={2} width={100} height={8} rx={4} fill="white" />
      </Appear>
    </g>
  );
}

/** 原点は天板中央・上面。 */
export function ClaudeDesk({ time = 0, reading = 0 }: { time?: number; reading?: number }) {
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
      <text x={x} y={94} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.b}>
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

export function Check({ x, y, amount = 1 }: { x: number; y: number; amount?: number }) {
  return (
    <g opacity={amount}>
      <circle cx={x} cy={y} r={20} fill={colors.ok} />
      <path
        d={`M ${x - 9} ${y} L ${x - 2} ${y + 8} L ${x + 10} ${y - 8}`}
        fill="none"
        stroke="white"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function Cross({
  x,
  y,
  amount = 1,
  size = 16,
}: {
  x: number;
  y: number;
  amount?: number;
  size?: number;
}) {
  return (
    <g opacity={amount} stroke={colors.error} strokeWidth={8} strokeLinecap="round">
      <path d={`M ${x - size} ${y - size} L ${x + size} ${y + size}`} />
      <path d={`M ${x + size} ${y - size} L ${x - size} ${y + size}`} />
    </g>
  );
}

export function Frame({
  x,
  y,
  width,
  height,
  amount = 1,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  amount?: number;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={14}
      fill="none"
      stroke={colors.accent}
      strokeWidth={4}
      opacity={amount}
    />
  );
}

export function Box({ children }: { children: ReactNode }) {
  return <g>{children}</g>;
}
