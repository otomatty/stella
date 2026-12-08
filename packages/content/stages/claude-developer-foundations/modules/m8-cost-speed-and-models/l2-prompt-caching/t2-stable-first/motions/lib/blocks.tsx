import { colors, Focus, MONO, Tile } from "./parts";
import { Appear } from "./shared";

// 左半分 (x=100..700)。system の 3 ブロックと messages の 1 ブロック。
export const BLOCK = { x: 450, w: 420, h: 92 };
export const SYSTEM_Y = [320, 430, 540];
export const MESSAGES_Y = 730;
const NAMES = ["返品の規則", "配送の規則", "今の受付状況"];

export function Blocks({
  amount = 1,
  focus = [0, 0, 0],
  fixedFocus = 0,
}: {
  amount?: number;
  focus?: readonly number[];
  fixedFocus?: number;
}) {
  return (
    <g>
      <Appear x={0} y={0} amount={amount}>
        <text
          x={BLOCK.x - BLOCK.w / 2}
          y={SYSTEM_Y[0] - 78}
          fontFamily={MONO}
          fontSize={28}
          fontWeight={600}
          fill={colors.muted}
        >
          system
        </text>
        <text
          x={BLOCK.x - BLOCK.w / 2}
          y={MESSAGES_Y - 78}
          fontFamily={MONO}
          fontSize={28}
          fontWeight={600}
          fill={colors.muted}
        >
          messages
        </text>
      </Appear>
      {NAMES.map((name, i) => (
        <Tile
          key={name}
          x={BLOCK.x}
          y={SYSTEM_Y[i]}
          w={BLOCK.w}
          h={BLOCK.h}
          fill={i < 2 ? colors.fixed : colors.varying}
          lines={[name]}
          font={30}
          amount={amount}
          focus={
            focus[i] + (i < 2 ? fixedFocus : 0) > 0
              ? Math.min(1, focus[i] + (i < 2 ? fixedFocus : 0))
              : 0
          }
        />
      ))}
      <Tile
        x={BLOCK.x}
        y={MESSAGES_Y}
        w={BLOCK.w}
        h={BLOCK.h}
        fill={colors.varying}
        lines={["質問"]}
        font={30}
        amount={amount}
      />
    </g>
  );
}

/** 3 つのブロックの前半を囲む破線。bottom は囲む最後のブロック (0〜2)、amount は濃さ。 */
export function PrefixFrame({ bottom, amount }: { bottom: number; amount: number }) {
  const top = SYSTEM_Y[0] - BLOCK.h / 2;
  const end = SYSTEM_Y[bottom] + BLOCK.h / 2;
  return (
    <Focus
      x={BLOCK.x - BLOCK.w / 2}
      y={top}
      width={BLOCK.w}
      height={end - top}
      amount={amount}
      dashed
      radius={20}
    />
  );
}
