import { colors, Frame, MONO } from "./parts";
import { Appear } from "./shared";

/** messages の 1 件を表す札。role の札と、中身の短い説明。x・y は左上。 */
export function MsgCard({
  x,
  y,
  who,
  text,
  amount = 1,
  frame = 0,
  width = 740,
}: {
  x: number;
  y: number;
  who: "user" | "assistant";
  text: string;
  amount?: number;
  frame?: number;
  width?: number;
}) {
  const color = who === "user" ? colors.user : colors.assistant;
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect width={width} height={88} rx={16} fill="white" stroke={colors.gray} strokeWidth={5} />
      <rect x={16} y={16} width={170} height={56} rx={12} fill={color} />
      <text
        x={101}
        y={54}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={28}
        fontWeight={600}
        fill="white"
      >
        {who}
      </text>
      <text x={210} y={56} fontSize={30} fontWeight={600} fill={colors.ink}>
        {text}
      </text>
      <Frame x={-8} y={-8} width={width + 16} height={104} amount={frame} rx={22} />
    </Appear>
  );
}
