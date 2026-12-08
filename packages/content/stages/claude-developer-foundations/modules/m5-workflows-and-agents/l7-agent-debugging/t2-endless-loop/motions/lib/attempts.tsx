import { Chip, colors, Cross, Frame } from "./parts";
import { Appear } from "./shared";
import { TraceRow } from "./trace";

export const AX = 1270;
export const AW = 520;
export const AY = [200, 380, 560, 740];

/** 照会の n 回目。tool_use を出し、失敗 (is_error) の結果が返る。 */
export function AttemptRow({
  n,
  y,
  x = AX,
  amount = 1,
  err = 1,
  opacity = 1,
  ghost = false,
}: {
  n: number;
  y: number;
  x?: number;
  amount?: number;
  err?: number;
  opacity?: number;
  ghost?: boolean;
}) {
  return (
    <TraceRow x={x} y={y} w={AW} label={`${n} 回目`} sub="P-12" amount={amount} opacity={opacity}>
      <g opacity={ghost ? 0.4 : 1}>
        <Chip x={-20} y={0} text="tool_use" color={colors.ink} font={24} mono />
        <g opacity={err}>
          <Chip x={150} y={0} text="is_error" color={colors.error} solid font={24} mono />
        </g>
      </g>
    </TraceRow>
  );
}

export function Dots({ x, y, amount = 1 }: { x: number; y: number; amount?: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <text textAnchor="middle" fontSize={56} fontWeight={700} fill={colors.ink}>
        ⋮
      </text>
    </Appear>
  );
}

export { Cross, Frame };

/** 利用者に品番の確認を頼む箱 (青)。中心が (x, y)。 */
export function AskUserBox({ x, y, amount = 1 }: { x: number; y: number; amount?: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-120}
        y={-76}
        width={240}
        height={152}
        rx={18}
        fill="white"
        stroke={colors.a}
        strokeWidth={6}
      />
      <text y={-6} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
        利用者に
      </text>
      <text y={36} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
        品番を確認
      </text>
    </Appear>
  );
}

/** 左から右への矢印。 */
export function Right({
  x1,
  x2,
  y,
  amount = 1,
  color = colors.ink,
}: {
  x1: number;
  x2: number;
  y: number;
  amount?: number;
  color?: string;
}) {
  return (
    <g
      opacity={amount}
      fill="none"
      stroke={color}
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={`M ${x1} ${y} L ${x2} ${y}`} />
      <path d={`M ${x2 - 16} ${y - 14} L ${x2} ${y} L ${x2 - 16} ${y + 14}`} />
    </g>
  );
}
