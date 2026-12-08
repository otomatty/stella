import { colors } from "./parts";
import { Appear } from "./shared";

/** 請求の枠。中心が (x, y)、幅 560、高さ 440。値が null の行は「?」にする。 */
export function Invoice({
  x,
  y,
  title,
  color,
  input,
  output,
  total,
  amount = 1,
  rows = [1, 1],
  totalAmount = 1,
  frame = 0,
  dashed = false,
  fade = 1,
}: {
  x: number;
  y: number;
  title: string;
  color: string;
  input: string;
  output: string;
  total: string;
  amount?: number;
  /** 入力・出力の行が出る量 */
  rows?: readonly [number, number];
  totalAmount?: number;
  frame?: number;
  dashed?: boolean;
  fade?: number;
}) {
  const data = [
    ["入力", input],
    ["出力", output],
  ] as const;
  return (
    <Appear x={x} y={y} amount={amount} opacity={fade}>
      <rect
        x={-280}
        y={-220}
        width={560}
        height={440}
        rx={22}
        fill="white"
        stroke={dashed ? colors.accent : colors.gray}
        strokeWidth={dashed ? 4 : 6}
        strokeDasharray={dashed ? "12 10" : undefined}
      />
      <path
        d="M -280 -140 V -198 Q -280 -220 -258 -220 H 258 Q 280 -220 280 -198 V -140 Z"
        fill={color}
      />
      <text y={-165} textAnchor="middle" fontSize={36} fontWeight={700} fill="white">
        {title}
      </text>
      {data.map(([label, value], i) => (
        <g key={label} opacity={rows[i]}>
          <text x={-230} y={-50 + i * 90} fontSize={38} fill={colors.ink}>
            {label}
          </text>
          <text
            x={230}
            y={-50 + i * 90}
            textAnchor="end"
            fontSize={44}
            fontWeight={700}
            fill={value === "?" ? colors.accent : colors.ink}
          >
            {value}
          </text>
        </g>
      ))}
      <rect x={-240} y={100} width={480} height={4} fill={colors.gray} />
      <g opacity={totalAmount}>
        <text x={-230} y={170} fontSize={38} fontWeight={700} fill={colors.ink}>
          合計
        </text>
        <text
          x={230}
          y={170}
          textAnchor="end"
          fontSize={52}
          fontWeight={700}
          fill={total === "?" ? colors.accent : colors.ink}
        >
          {total}
        </text>
      </g>
      <rect
        x={-290}
        y={-230}
        width={580}
        height={460}
        rx={28}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}
