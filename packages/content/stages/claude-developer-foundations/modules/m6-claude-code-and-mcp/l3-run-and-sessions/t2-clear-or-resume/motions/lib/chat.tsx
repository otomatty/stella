import { Appear } from "./shared";
import { colors } from "./parts";

/** 会話 (セッション) を表す枠。原点は左上。バブルは履歴を表す。 */
export function Chat({
  x,
  y,
  w = 380,
  h = 320,
  title,
  color,
  amount = 1,
  opacity = 1,
  dashed = false,
  bubbles = 3,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
  color: string;
  amount?: number;
  opacity?: number;
  dashed?: boolean;
  bubbles?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        width={w}
        height={h}
        rx={20}
        fill="white"
        stroke={color}
        strokeWidth={6}
        strokeDasharray={dashed ? "12 9" : undefined}
      />
      <text x={w / 2} y={62} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.ink}>
        {title}
      </text>
      {Array.from({ length: bubbles }, (_, i) => (
        <rect
          // biome-ignore lint/suspicious/noArrayIndexKey: 位置が識別子
          key={i}
          x={i % 2 === 0 ? 32 : 72}
          y={110 + i * 62}
          width={i % 2 === 0 ? w - 112 : w - 104}
          height={32}
          rx={16}
          fill={color}
          opacity={0.28}
        />
      ))}
    </Appear>
  );
}
