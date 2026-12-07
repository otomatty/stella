import { Check, Chip, colors, Frame, MONO } from "./parts";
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

const CX = 1480;
export const ROW_Y = [200, 380, 560, 740];
const TAG_A = -100;
const TAG_B = 100;
const TEXT_X = 300;

/** 在庫の照会 (toolu_01・青) と価格の照会 (toolu_02・紫) の、4 行のトレース。 */
export function TraceFigure({
  row1 = 1,
  tags1 = 1,
  row2 = 0,
  ticks = 0,
  row3 = 0,
  tagA3 = 0,
  slot = 0,
  slotFrame = 0,
  filled = 0,
  text = 0,
  textFrame = 0,
  pairFrame = 0,
  row4 = 0,
  fixed = 0,
}: {
  row1?: number;
  tags1?: number;
  row2?: number;
  ticks?: number;
  row3?: number;
  tagA3?: number;
  slot?: number;
  slotFrame?: number;
  filled?: number;
  text?: number;
  textFrame?: number;
  pairFrame?: number;
  row4?: number;
  fixed?: number;
}) {
  const [y1, y2, y3, y4] = ROW_Y;
  return (
    <g>
      <TraceRow x={CX} y={y1} label="assistant" sub="tool_use" amount={row1}>
        <IdTag x={TAG_A} y={0} text="toolu_01" color={colors.a} amount={tags1} w={170} />
        <IdTag x={TAG_B} y={0} text="toolu_02" color={colors.b} amount={tags1} w={170} />
      </TraceRow>
      <Down x={CX} y={y1 + 62} amount={row2} />
      <TraceRow x={CX} y={y2} label="ツール" sub="実行の結果" amount={row2}>
        <IdTag x={TAG_A} y={0} text="toolu_01" color={colors.a} w={170} />
        <IdTag x={TAG_B} y={0} text="toolu_02" color={colors.b} w={170} />
        <Check x={TAG_A + 85} y={-30} amount={ticks} />
        <Check x={TAG_B + 85} y={-30} amount={ticks} />
      </TraceRow>
      <Down x={CX} y={y2 + 62} amount={row3} />
      <TraceRow x={CX} y={y3} label="user" sub="tool_result" amount={row3}>
        <IdTag x={TAG_A} y={0} text="toolu_01" color={colors.a} amount={tagA3} w={170} />
        <g opacity={slot * (1 - filled)}>
          <IdTag x={TAG_B} y={0} text="toolu_02" color={colors.b} dashed w={170} />
        </g>
        <IdTag x={TAG_B} y={0} text="toolu_02" color={colors.b} amount={filled} w={170} />
        <Chip x={TEXT_X} y={0} text="テキスト" color={colors.ink} font={24} amount={text} />
        <Frame x={TAG_B - 100} y={-44} width={200} height={88} amount={slotFrame} />
        <Frame x={TEXT_X - 84} y={-44} width={168} height={88} amount={textFrame} />
        <Frame x={TAG_A - 98} y={-44} width={TAG_B - TAG_A + 196} height={88} amount={pairFrame} />
      </TraceRow>
      <Down x={CX} y={y3 + 62} amount={row4} />
      <TraceRow
        x={CX}
        y={y4}
        label="API"
        amount={row4}
        stroke={fixed > 0.5 ? colors.ok : colors.error}
      >
        <g opacity={1 - fixed}>
          <Chip x={180} y={0} text="400" color={colors.error} solid font={34} />
        </g>
        <g opacity={fixed}>
          <Chip x={180} y={0} text="次の応答へ" color={colors.ok} solid font={30} />
        </g>
      </TraceRow>
    </g>
  );
}
