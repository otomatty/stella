import { Card, Chip, Mark, colors } from "./kit";

export const CX = 1400;

/** 届いた応答。cut = 途中で切れた本文。normal と cut は同じ位置で重なる。 */
export function ResponseCard({
  y = 250,
  amount = 1,
  cut = 1,
  reason = 1,
  frame = 0,
  reasonFrame = 0,
}: {
  y?: number;
  amount?: number;
  cut?: number;
  reason?: number;
  frame?: number;
  reasonFrame?: number;
}) {
  const rows = (text: string, color: string, rowReason: number) => [
    { text: 'stop_reason: "max_tokens"', mono: true, color: colors.assistant, opacity: rowReason },
    { text, mono: true, color, size: 28 },
  ];
  return (
    <g>
      <Card
        x={CX}
        y={y}
        w={760}
        h={170}
        title="届いた応答"
        border={colors.user}
        amount={amount}
        opacity={1 - cut}
        rows={[
          { text: 'stop_reason: "end_turn"', mono: true, color: colors.assistant },
          { text: 'text: {"order_id":"A-1042",…}', mono: true, color: colors.user, size: 28 },
        ]}
      />
      <Card
        x={CX}
        y={y}
        w={760}
        h={170}
        border={cut > 0.5 ? colors.error : colors.user}
        amount={amount}
        opacity={cut}
        frame={frame}
        rows={rows('text: {"order_id":"A-10', colors.user, reason)}
      />
      <rect
        x={CX - 366}
        y={y - 52}
        width={732}
        height={60}
        rx={10}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={reasonFrame}
      />
    </g>
  );
}

export function ParseBox({
  y,
  amount = 1,
  fail = 0,
  frame = 0,
}: {
  y: number;
  amount?: number;
  fail?: number;
  frame?: number;
}) {
  return (
    <g>
      <Card
        x={CX}
        y={y}
        w={560}
        h={110}
        amount={amount}
        border={fail > 0.5 ? colors.error : colors.ink}
        rows={[{ text: "JSON.parse(text)", mono: true }]}
        center
        frame={frame}
      />
      <Chip
        x={CX + 270}
        y={y - 62}
        text="例外"
        color={colors.error}
        solid
        font={26}
        amount={fail}
      />
    </g>
  );
}

export function StaffBox({ y, amount = 1, dim = 0 }: { y: number; amount?: number; dim?: number }) {
  return (
    <g>
      <Card
        x={CX}
        y={y}
        w={560}
        h={110}
        amount={amount}
        opacity={1 - dim * 0.6}
        rows={[{ text: "担当の画面", weight: 600 }]}
        center
      />
      <Mark x={CX + 340} y={y} kind="ng" amount={dim} />
    </g>
  );
}
