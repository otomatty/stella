import { Appear, colors, MONO } from "./kit";

/** 黒い角丸のモデルの札。中心 x=1470。`frame` が 1 のとき、ピンクの枠で囲む。 */
export function Model({
  y,
  name,
  amount,
  frame,
}: {
  y: number;
  name: string;
  amount: number;
  frame: number;
}) {
  return (
    <Appear x={1470} y={y} amount={amount}>
      <rect x={-300} y={-65} width={600} height={130} rx={22} fill={colors.ink} />
      <text
        y={14}
        textAnchor="middle"
        fontSize={44}
        fontWeight={700}
        fill="white"
        fontFamily={MONO}
      >
        {name}
      </text>
      <rect
        x={-308}
        y={-73}
        width={616}
        height={146}
        rx={28}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}
