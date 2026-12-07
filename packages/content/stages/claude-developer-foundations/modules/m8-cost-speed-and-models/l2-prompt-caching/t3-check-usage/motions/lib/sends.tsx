import { colors, MONO, Tile } from "./parts";
import { Appear } from "./shared";

// 左半分 (x=60..1000)。1 回目 (y=330) と 2 回目 (y=630) の送信。
export const SEND_Y = [330, 630];
const X = { fixed: 420, vary: 720 };

export function Send({
  y,
  time,
  question,
  amount,
  tag,
}: {
  y: number;
  time: string;
  question: string;
  amount: number;
  tag?: { text: string; amount: number };
}) {
  return (
    <g>
      <Appear x={0} y={0} amount={amount}>
        <text x={70} y={y + 11} fontFamily={MONO} fontSize={32} fontWeight={600} fill={colors.ink}>
          {time}
        </text>
        <rect
          x={X.fixed - 186}
          y={y - 61}
          width={372}
          height={122}
          rx={20}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="14 10"
        />
      </Appear>
      <Tile
        x={X.fixed}
        y={y}
        w={360}
        h={110}
        fill={colors.fixed}
        lines={["規則"]}
        font={32}
        amount={amount}
      />
      <Tile
        x={X.vary}
        y={y}
        w={200}
        h={110}
        fill={colors.varying}
        lines={[question]}
        font={28}
        amount={amount}
      />
      {tag ? (
        <Tile
          x={X.vary + 250}
          y={y}
          w={200}
          h={64}
          fill={colors.gray}
          lines={[tag.text]}
          font={26}
          color={colors.ink}
          amount={tag.amount}
        />
      ) : null}
    </g>
  );
}
