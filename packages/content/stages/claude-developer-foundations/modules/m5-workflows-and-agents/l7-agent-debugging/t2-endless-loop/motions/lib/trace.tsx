import { colors, MONO } from "./parts";
import { Appear } from "./shared";

/** トレースの 1 行 (中心 x, y・幅 w・高さ 112)。左に発言者の札、右に中身を置く。 */
export function TraceRow({
  x,
  y,
  w = 800,
  label,
  sub = "",
  amount = 1,
  opacity = 1,
  stroke = colors.gray,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  label: string;
  sub?: string;
  amount?: number;
  opacity?: number;
  stroke?: string;
  children?: React.ReactNode;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect
        x={-w / 2}
        y={-56}
        width={w}
        height={112}
        rx={18}
        fill="white"
        stroke={stroke}
        strokeWidth={5}
      />
      <text
        x={-w / 2 + 28}
        y={sub ? -4 : 10}
        fontFamily={MONO}
        fontSize={30}
        fontWeight={600}
        fill={colors.ink}
      >
        {label}
      </text>
      <text x={-w / 2 + 28} y={32} fontFamily={MONO} fontSize={22} fill="#6B6B76">
        {sub}
      </text>
      {children}
    </Appear>
  );
}

/** 呼び出し ID の札。中心が (x, y)。 */
export function IdTag({
  x,
  y,
  text,
  color,
  amount = 1,
  dashed = false,
  w = 230,
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  amount?: number;
  dashed?: boolean;
  w?: number;
}) {
  return (
    <g opacity={amount}>
      <rect
        x={x - w / 2}
        y={y - 30}
        width={w}
        height={60}
        rx={12}
        fill={dashed ? "white" : color}
        stroke={color}
        strokeWidth={4}
        strokeDasharray={dashed ? "9 7" : undefined}
      />
      <text
        x={x}
        y={y + 10}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={28}
        fontWeight={600}
        fill={dashed ? color : "white"}
      >
        {text}
      </text>
    </g>
  );
}

/** 行と行の間の下向きの矢印。 */
export function Down({ x, y, amount = 1 }: { x: number; y: number; amount?: number }) {
  return (
    <g
      opacity={amount}
      fill="none"
      stroke={colors.ink}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${x} ${y} L ${x} ${y + 30}`} />
      <path d={`M ${x - 14} ${y + 16} L ${x} ${y + 32} L ${x + 14} ${y + 16}`} />
    </g>
  );
}
