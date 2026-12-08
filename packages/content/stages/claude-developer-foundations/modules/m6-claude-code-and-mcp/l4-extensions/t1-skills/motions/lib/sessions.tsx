import type { ReactNode } from "react";
import { colors, MONO, Pill, Sheet, textWidth } from "./parts";
import { Appear } from "./shared";

export const CARD_X = 1470;
export const CARD_Y = [370, 590, 810] as const;
export const TITLES = ["在庫レポート", "配送先の修正", "返品の文面"] as const;
const W = 720;
const H = 170;

/** 1 つの作業 (セッション)。右の端に、読み込まれたものを載せる。 */
export function SessionCard({
  index,
  amount = 1,
  frame = 0,
  children,
}: {
  index: number;
  amount?: number;
  frame?: number;
  children?: ReactNode;
}) {
  return (
    <Appear x={CARD_X} y={CARD_Y[index]} amount={amount}>
      <rect
        x={-W / 2}
        y={-H / 2}
        width={W}
        height={H}
        rx={20}
        fill="white"
        stroke={colors.gray}
        strokeWidth={6}
      />
      <text x={-W / 2 + 36} y={-8} fontSize={38} fontWeight={700} fill={colors.ink}>
        {TITLES[index]}
      </text>
      <text x={-W / 2 + 36} y={38} fontSize={26} fill={colors.ink} opacity={0.6}>
        のセッション
      </text>
      {children}
      <rect
        x={-W / 2 - 8}
        y={-H / 2 - 8}
        width={W + 16}
        height={H + 16}
        rx={26}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

/** カードの右側に載る手順の紙。 */
export function CardSheet({
  color,
  amount,
  opacity = 1,
}: {
  color: string;
  amount: number;
  opacity?: number;
}) {
  return (
    <Sheet x={250} y={0} w={110} h={126} color={color} rows={3} amount={amount} opacity={opacity} />
  );
}

/** カードの右側に載る、説明だけの小さい札。 */
export function CardChip({ amount, dashed = false }: { amount: number; dashed?: boolean }) {
  const text = "説明";
  const w = textWidth(text, 26) + 36;
  return (
    <Appear x={250} y={0} amount={amount}>
      <rect
        x={-w / 2}
        y={-24}
        width={w}
        height={48}
        rx={12}
        fill={dashed ? "white" : colors.violet}
        stroke={colors.violet}
        strokeWidth={4}
        strokeDasharray={dashed ? "8 6" : undefined}
      />
      <text
        y={9}
        textAnchor="middle"
        fontSize={26}
        fontWeight={600}
        fill={dashed ? colors.violet : "white"}
      >
        {text}
      </text>
    </Appear>
  );
}

export function CommandChip({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Pill
      x={x}
      y={y}
      text="/stock-report"
      mono
      font={30}
      fill={colors.violet}
      color="white"
      amount={amount}
    />
  );
}

export { MONO };
