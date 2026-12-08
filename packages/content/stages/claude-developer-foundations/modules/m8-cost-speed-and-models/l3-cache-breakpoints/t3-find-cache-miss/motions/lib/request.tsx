import type { ReactNode } from "react";
import { Chip, colors, Fade, Focus } from "./kit";

export const CARD_W = 800;
export const CARD_H = 150;
const BASE = 150;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * リクエスト 1 回ぶんの札。先頭から 時刻・指示・区切り・質問 の順 (layout = 0)、
 * 時刻を区切りの後ろへ移した並び (layout = 1)。原点は札の左上。
 */
export function RequestCard({
  x,
  y,
  label,
  time,
  timeText,
  layout,
  amount = 1,
  flag = 1,
  focusTime = 0,
  children,
}: {
  x: number;
  y: number;
  label: string;
  /** 時刻のブロックの濃さ (0〜1)。 */
  time: number;
  timeText: string;
  /** 0: 時刻が指示の前。1: 時刻が区切りのあと。 */
  layout: number;
  amount?: number;
  flag?: number;
  focusTime?: number;
  children?: ReactNode;
}) {
  const top = y + 25;
  const h = 100;
  const guideX = x + BASE + lerp(220, 0, layout);
  const timeX = x + BASE + lerp(0, 218, layout);
  const flagX = x + BASE + lerp(424, 204, layout);
  return (
    <g>
      <Fade amount={amount}>
        <rect
          x={x}
          y={y}
          width={CARD_W}
          height={CARD_H}
          rx={20}
          fill="white"
          stroke={colors.gray}
          strokeWidth={4}
        />
      </Fade>
      <Chip x={x + 70} y={y + CARD_H / 2} text={label} font={26} pad={16} h={44} amount={amount} />
      <Fade amount={amount}>
        <rect x={guideX} y={top} width={200} height={h} rx={14} fill={colors.blue} />
        <text
          x={guideX + 100}
          y={top + h / 2 + 12}
          textAnchor="middle"
          fontSize={34}
          fontWeight={600}
          fill="white"
        >
          指示
        </text>
        <rect
          x={x + BASE + 438}
          y={top}
          width={170}
          height={h}
          rx={14}
          fill="white"
          stroke={colors.gray}
          strokeWidth={4}
        />
        <text
          x={x + BASE + 523}
          y={top + h / 2 + 12}
          textAnchor="middle"
          fontSize={34}
          fontWeight={600}
          fill={colors.ink}
        >
          質問
        </text>
      </Fade>
      <Fade amount={amount * time}>
        <rect x={timeX} y={top} width={210} height={h} rx={14} fill={colors.violet} />
        <text
          x={timeX + 105}
          y={top + h / 2 + 11}
          textAnchor="middle"
          fontSize={30}
          fontWeight={600}
          fill="white"
        >
          {timeText}
        </text>
        <Focus x={timeX} y={top} width={210} height={h} amount={focusTime} radius={18} />
      </Fade>
      <Fade amount={amount * flag}>
        <rect x={flagX - 4} y={y + 10} width={8} height={CARD_H - 20} rx={4} fill={colors.ink} />
      </Fade>
      {children}
    </g>
  );
}

/** 区切りの札。縦線の上に出す。 */
export function FlagLabel({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Chip
      x={x}
      y={y}
      text="区切り"
      font={22}
      pad={16}
      h={38}
      fill={colors.ink}
      color="white"
      amount={amount}
    />
  );
}

/** 区切りの縦線の x 座標。 */
export const flagX = (cardX: number, layout: number) => cardX + BASE + lerp(424, 204, layout);
