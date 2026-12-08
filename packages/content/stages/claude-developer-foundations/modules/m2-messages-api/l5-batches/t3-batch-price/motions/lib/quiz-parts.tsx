import type { Choice } from "./quiz-kit";
import { colors } from "./parts";
import { Invoice } from "./invoice";
import { Appear } from "./shared";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["120 ドル"] },
  { id: "B", lines: ["165 ドル"] },
  { id: "C", lines: ["195 ドル"] },
];

/** 左半分。別の処理の請求。`batch` が 0 でなければ、バッチの欄を並べる。 */
export function Bill({
  bill = 1,
  arrow = 0,
  batch = [0, 0, 0],
  frame = 0,
}: {
  bill?: number;
  arrow?: number;
  batch?: readonly [number, number, number];
  frame?: number;
}) {
  const shown = batch.some((v) => v > 0);
  return (
    <g>
      <Invoice
        x={shown ? 330 : 560}
        y={560}
        title="通常の料金"
        color={colors.blue}
        input="150 ドル"
        output="90 ドル"
        total="240 ドル"
        amount={bill}
      />
      <Appear x={shown ? 330 : 560} y={870} amount={arrow}>
        <rect x={-190} y={-36} width={380} height={72} rx={14} fill={colors.violet} />
        <text y={13} textAnchor="middle" fontSize={34} fontWeight={700} fill="white">
          バッチに切り替える
        </text>
      </Appear>
      {shown ? (
        <Invoice
          x={940}
          y={560}
          title="バッチ"
          color={colors.violet}
          input="75 ドル"
          output="45 ドル"
          total="120 ドル"
          rows={[batch[0], batch[1]]}
          totalAmount={batch[2]}
          frame={frame}
        />
      ) : null}
    </g>
  );
}
