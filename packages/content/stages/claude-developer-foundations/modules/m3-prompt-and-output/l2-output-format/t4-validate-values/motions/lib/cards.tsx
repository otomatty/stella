import { Card, Mark, colors } from "./kit";

export const JSONS = [
  '{"order_id":"A-1042","quantity":1}',
  '{"order_id":"A-1042","quantity":5}',
  '{"order_id":"Z-9999","quantity":1}',
];

/** 取り出した JSON の札。reason は止めた理由 (空なら出さない)。 */
export function JsonCard({
  x,
  y,
  w = 800,
  index,
  amount = 1,
  verdict = 0,
  ok = false,
  reason = "",
  frame = 0,
  dim = 0,
}: {
  x: number;
  y: number;
  w?: number;
  index: number;
  amount?: number;
  verdict?: number;
  ok?: boolean;
  reason?: string;
  frame?: number;
  dim?: number;
}) {
  const rows = [{ text: JSONS[index], mono: true, size: 28, color: colors.user }];
  if (reason)
    rows.push({ text: reason, mono: false, size: 26, color: ok ? colors.ok : colors.error });
  return (
    <g>
      <Card
        x={x}
        y={y}
        w={w}
        h={reason ? 140 : 120}
        amount={amount}
        opacity={1 - dim * 0.6}
        border={verdict > 0.5 ? (ok ? colors.ok : colors.error) : colors.gray}
        rows={reason && verdict < 0.5 ? rows.slice(0, 1) : rows}
        frame={frame}
      />
      <Mark x={x + w / 2 - 50} y={y} kind={ok ? "ok" : "ng"} amount={verdict} />
    </g>
  );
}
