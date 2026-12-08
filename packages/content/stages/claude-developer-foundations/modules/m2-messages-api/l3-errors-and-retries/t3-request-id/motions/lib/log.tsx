import { colors, Label, MONO, Pill } from "./parts";
import { Appear } from "./shared";

export const LOG = { x: 110, top: 300, width: 800, row: 110 };

/** ログの 1 行。左上が (LOG.x, y)。`tag` が 1 に近いほど、request ID の札が出る。 */
export function LogRow({
  y,
  text,
  amount = 1,
  tag = 0,
  error = false,
  frame = 0,
}: {
  y: number;
  text: string;
  amount?: number;
  tag?: number;
  error?: boolean;
  frame?: number;
}) {
  return (
    <Appear x={LOG.x + LOG.width / 2} y={y + 45} amount={amount}>
      <rect x={-LOG.width / 2} y={-45} width={LOG.width} height={90} rx={14} fill={colors.gray} />
      <text
        x={-LOG.width / 2 + 30}
        y={12}
        fontSize={34}
        fontWeight={600}
        fontFamily={MONO}
        fill={error ? colors.red : colors.ink}
      >
        {text}
      </text>
      <Pill
        x={250}
        y={0}
        text="req_018E…"
        font={30}
        fill={colors.violet}
        color="white"
        mono
        amount={tag}
      />
      <rect
        x={-LOG.width / 2 - 6}
        y={-51}
        width={LOG.width + 12}
        height={102}
        rx={18}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
    </Appear>
  );
}

export function LogTitle({ amount = 1 }: { amount?: number }) {
  return (
    <Appear x={LOG.x} y={250} amount={amount}>
      <Label text="ログ" size={36} anchor="start" />
    </Appear>
  );
}
