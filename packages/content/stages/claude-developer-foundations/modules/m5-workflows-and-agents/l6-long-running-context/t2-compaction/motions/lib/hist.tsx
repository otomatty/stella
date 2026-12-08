import { Blk, colors } from "./kit";

// 会話の履歴の札。名前と色: 履歴のやり取り = 灰色、圧縮の要約 = 紫、最初に決めた条件 = 青。
export const TURN_LABELS = ["質問 1", "答え 1", "質問 2", "答え 2"] as const;

export function Turn({
  index,
  x,
  y,
  w,
  amount = 1,
  opacity = 1,
  focus = 0,
  label,
}: {
  index: number;
  label?: string;
  x: number;
  y: number;
  w: number;
  amount?: number;
  opacity?: number;
  focus?: number;
}) {
  return (
    <Blk
      x={x}
      y={y}
      w={w}
      h={80}
      lines={[label ?? TURN_LABELS[index] ?? `やり取り ${index + 1}`]}
      font={26}
      amount={amount}
      opacity={opacity}
      focus={focus}
    />
  );
}

export function Summary({
  x,
  y,
  w,
  h,
  amount = 1,
  opacity = 1,
  focus = 0,
  lines = ["compaction"],
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  amount?: number;
  opacity?: number;
  focus?: number;
  lines?: readonly string[];
}) {
  return (
    <Blk
      x={x}
      y={y}
      w={w}
      h={h}
      lines={lines}
      fill={colors.violet}
      ink="white"
      mono
      amount={amount}
      opacity={opacity}
      focus={focus}
    />
  );
}
