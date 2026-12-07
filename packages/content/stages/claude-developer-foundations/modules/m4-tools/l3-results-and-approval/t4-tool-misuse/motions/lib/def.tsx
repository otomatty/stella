import { colors, Slip } from "./parts";

export const defCode = [
  "{",
  '  name: "get_order_status",',
  '  description: "注文の状況を調べます。",',
  "  input_schema: {",
  '    type: "object",',
  '    properties: { order_id: { type: "string" } },',
  '    required: ["order_id"],',
  "  },",
  "  // strict の指定なし",
  "}",
];

/** 症状の札。2 行 (症状と見る場所)。 */
export function SymptomCard({
  x,
  y,
  symptom,
  place,
  amount = 1,
  frame = 0,
}: {
  x: number;
  y: number;
  symptom: string;
  place: string;
  amount?: number;
  frame?: number;
}) {
  return (
    <Slip
      x={x}
      y={y}
      width={680}
      rows={[{ text: symptom }, { text: `→ ${place}`, color: colors.app, weight: 600 }]}
      fontSize={30}
      border={colors.gray}
      amount={amount}
      frame={frame}
    />
  );
}
