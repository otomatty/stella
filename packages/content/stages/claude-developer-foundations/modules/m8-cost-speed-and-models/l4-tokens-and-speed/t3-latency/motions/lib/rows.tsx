import { Appear, colors, widthOf } from "./kit";

export const ROW_X = 1100;

/**
 * 待ち時間の棒。青 = 送ってから最初のトークンまで、紫 = そのあと出力が終わるまで。
 * mark は「画面に出始める」位置 (棒の左端からの px)。
 */
export function Row({
  y,
  label,
  first,
  end,
  amount = 1,
  opacity = 1,
  mark,
  markAmount = 0,
}: {
  y: number;
  label: string;
  first: number;
  end: number;
  amount?: number;
  opacity?: number;
  mark?: number;
  markAmount?: number;
}) {
  const h = 60;
  return (
    <Appear x={0} y={0} amount={amount} opacity={opacity}>
      <text x={ROW_X} y={y - 16} fontSize={28} fontWeight={600} fill={colors.ink}>
        {label}
      </text>
      <rect x={ROW_X} y={y} width={first} height={h} rx={10} fill={colors.first} />
      <rect
        x={ROW_X + first}
        y={y}
        width={Math.max(0, end - first)}
        height={h}
        rx={10}
        fill={colors.rest}
      />
      {mark === undefined ? null : (
        <g opacity={markAmount}>
          <path d={`M ${ROW_X + mark} ${y + h + 10} l -14 24 h 28 z`} fill={colors.accent} />
        </g>
      )}
    </Appear>
  );
}

export function Legend({ amount = 1 }: { amount?: number }) {
  const items = [
    { color: colors.first, text: "最初のトークンまで", x: ROW_X },
    { color: colors.rest, text: "出力が終わるまで", x: ROW_X + 290 },
  ];
  return (
    <Appear amount={amount}>
      {items.map((it) => (
        <g key={it.text}>
          <rect x={it.x} y={168} width={28} height={28} rx={6} fill={it.color} />
          <text x={it.x + 40} y={192} fontSize={26} fill={colors.ink}>
            {it.text}
          </text>
        </g>
      ))}
      <path d={`M ${ROW_X + 580} 170 l -13 22 h 26 z`} fill={colors.accent} />
      <text x={ROW_X + 602} y={192} fontSize={26} fill={colors.ink}>
        表示が始まる
      </text>
    </Appear>
  );
}

export const labelWidth = widthOf;
