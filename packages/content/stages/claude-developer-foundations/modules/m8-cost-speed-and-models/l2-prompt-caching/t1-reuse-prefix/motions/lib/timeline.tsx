import { colors, MONO, Tile } from "./parts";
import { Appear } from "./shared";

// 左半分 (x=60..1000)。1 回目 (y=330) と 2 回目 (y=690) の送信。
export const SEND_Y = [330, 690];
export const SEND_X = { fixed: 420, vary: 720 };

export function Send({
  y,
  time,
  question,
  amount,
  frame = 1,
}: {
  y: number;
  time: string;
  question: string;
  amount: number;
  frame?: number;
}) {
  return (
    <g>
      <Appear x={0} y={0} amount={amount}>
        <text x={70} y={y + 11} fontFamily={MONO} fontSize={32} fontWeight={600} fill={colors.ink}>
          {time}
        </text>
      </Appear>
      <Tile
        x={SEND_X.fixed}
        y={y}
        w={360}
        h={110}
        fill={colors.fixed}
        lines={["規則"]}
        font={32}
        amount={amount}
      />
      <Tile
        x={SEND_X.vary}
        y={y}
        w={200}
        h={110}
        fill={colors.varying}
        lines={[question]}
        font={28}
        amount={amount}
      />
      <rect
        x={SEND_X.fixed - 186}
        y={y - 61}
        width={372}
        height={122}
        rx={20}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        strokeDasharray="14 10"
        opacity={amount * frame}
      />
    </g>
  );
}

/** 2 つの送信の間の時間。 */
export function Gap({ amount }: { amount: number }) {
  return (
    <Appear x={0} y={0} amount={amount}>
      <line
        x1={SEND_X.fixed}
        y1={410}
        x2={SEND_X.fixed}
        y2={610}
        stroke={colors.muted}
        strokeWidth={5}
        strokeDasharray="10 12"
      />
      <text x={SEND_X.fixed + 30} y={522} fontSize={32} fontWeight={600} fill={colors.ink}>
        10 分
      </text>
    </Appear>
  );
}
