import { Appear, colors, MONO } from "./kit";

/** モデルの名前の札。中心が (x, y)。`strong` なら強いモデルの紫、そうでなければ安いモデルの青。`dashed` で点線の枠。 */
export function ModelTag({
  x,
  y,
  name,
  strong = false,
  dashed = false,
  amount = 1,
  opacity = 1,
  frame = 0,
}: {
  x: number;
  y: number;
  name: string;
  strong?: boolean;
  dashed?: boolean;
  amount?: number;
  opacity?: number;
  frame?: number;
}) {
  const color = strong ? colors.power : colors.speed;
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-190}
        y={-40}
        width={380}
        height={80}
        rx={16}
        fill={dashed ? "white" : color}
        stroke={color}
        strokeWidth={4}
        strokeDasharray={dashed ? "12 9" : undefined}
      />
      <text
        y={11}
        textAnchor="middle"
        fontSize={30}
        fontWeight={700}
        fontFamily={MONO}
        fill={dashed ? color : "white"}
      >
        {name}
      </text>
      <rect
        x={-198}
        y={-48}
        width={396}
        height={96}
        rx={22}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}
