import type { ReactNode } from "react";
import { Img } from "remotion";
import { RED } from "../../../../../../../../remotion/lib/kit";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";
import { Appear } from "./shared";

// 同じ名前は同じ色: user = 青、assistant (Claude) = 紫、強調 = ピンク。
export const colors = {
  user: "#2563EB",
  assistant: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
  error: RED,
};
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
export function Learner({ ask = 0, notice = 0 }: { ask?: number; notice?: number }) {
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
        <rect x={-96} y={-30} width={192} height={60} rx={14} fill={colors.user} />
        <rect x={-72} y={-16} width={144} height={8} rx={4} fill="white" />
        <rect x={-72} y={2} width={100} height={8} rx={4} fill="white" />
      </Appear>
      <Appear x={CX} y={SCREEN.y + 144} amount={notice}>
        <rect
          x={-86}
          y={-33}
          width={172}
          height={66}
          rx={14}
          fill="white"
          stroke={colors.accent}
          strokeWidth={3}
          strokeDasharray="8 6"
        />
        <text y={-4} textAnchor="middle" fontSize={16} fontWeight={600} fill={colors.ink}>
          この問い合わせには
        </text>
        <text y={19} textAnchor="middle" fontSize={16} fontWeight={600} fill={colors.ink}>
          お答えできません
        </text>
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
      <text x={x} y={94} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.assistant}>
        Claude
      </text>
    </g>
  );
}

/** 問い合わせ (青) と、中身の無い応答 (点線の空の札) を運ぶ封筒。 */
export function Envelope({ kind }: { kind: "ask" | "empty" }) {
  return (
    <g>
      <rect x={-110} y={-52} width={220} height={120} rx={16} fill={colors.gray} />
      {kind === "ask" ? (
        <rect x={-90} y={-62} width={180} height={80} rx={9} fill={colors.user} />
      ) : (
        <rect
          x={-90}
          y={-62}
          width={180}
          height={80}
          rx={9}
          fill="white"
          stroke={colors.assistant}
          strokeWidth={3}
          strokeDasharray="8 6"
        />
      )}
      <path d="M -102 62 L 0 4 L 102 62 L 98 66 L 0 14 L -98 66 Z" fill="white" />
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
      <text
        y={font * 0.35}
        textAnchor="middle"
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

export function Frame({ children }: { children: ReactNode }) {
  return <g>{children}</g>;
}
