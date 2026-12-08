import { colors, MONO } from "./parts";
import { Appear } from "./shared";

/** コンテキストの量を示す横棒。原点は左上。fill は 0..1。 */
export function ContextBar({
  x,
  y,
  width = 600,
  fill = 0,
  amount = 1,
  color = colors.claude,
  title = "Claude が読む量",
}: {
  x: number;
  y: number;
  width?: number;
  fill?: number;
  amount?: number;
  color?: string;
  title?: string;
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text y={-18} fontSize={28} fontWeight={600} fill={colors.ink}>
        {title}
      </text>
      <rect
        width={width}
        height={56}
        rx={14}
        fill={colors.soft}
        stroke={colors.gray}
        strokeWidth={4}
      />
      <rect width={Math.max(0, width * fill)} height={56} rx={14} fill={color} />
    </Appear>
  );
}

/** 注文の 1 件ぶんの札。keep は残す行の数 (先頭から)、fade は消す行の薄さ 0..1。 */
export const orderRows = [
  "order_id    A-1042",
  "status      shipped",
  "delivery    12/10",
  "warehouse   W-07",
  "cost        1280",
  "history     41 件",
];

export function OrderSlip({
  x,
  y,
  width = 560,
  amount = 1,
  keepGlow = 0,
  fade = 0,
  frame = 0,
}: {
  x: number;
  y: number;
  width?: number;
  amount?: number;
  keepGlow?: number;
  fade?: number;
  frame?: number;
}) {
  const fontSize = 28;
  const rowH = fontSize * 1.55;
  const height = orderRows.length * rowH + 36;
  return (
    <Appear x={x} y={y} amount={amount}>
      <text y={-14} textAnchor="middle" fontSize={28} fontWeight={600} fill={colors.ink}>
        注文 1 件の結果
      </text>
      <rect
        x={-width / 2}
        width={width}
        height={height}
        rx={18}
        fill="white"
        stroke={colors.app}
        strokeWidth={5}
      />
      {orderRows.map((row, i) => {
        const keep = i < 3;
        return (
          <text
            key={row}
            x={-width / 2 + 28}
            y={36 + i * rowH + fontSize * 0.2}
            fontFamily={MONO}
            fontSize={fontSize}
            fontWeight={keep && keepGlow > 0.5 ? 700 : 400}
            fill={keep && keepGlow > 0.5 ? colors.accent : colors.ink}
            opacity={keep ? 1 : 1 - fade * 0.8}
          >
            {row}
          </text>
        );
      })}
      <rect
        x={-width / 2 - 10}
        y={-10}
        width={width + 20}
        height={height + 20}
        rx={24}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}
