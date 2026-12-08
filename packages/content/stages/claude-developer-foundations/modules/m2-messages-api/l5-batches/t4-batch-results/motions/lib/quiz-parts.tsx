import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import type { Choice } from "./quiz-kit";
import { colors } from "./parts";
import { Appear } from "./shared";

export const choices: readonly Choice[] = [
  { id: "A", lines: ["ticket-2・3・5 の", "3 件"] },
  { id: "B", lines: ["ticket-2 だけ。", "期限切れの行"] },
  { id: "C", lines: ["ticket-1・4 の", "2 件"] },
];

export const records = [
  "ticket-1  succeeded",
  "ticket-2  expired",
  "ticket-3  errored",
  "ticket-4  succeeded",
  "ticket-5  canceled",
];

/** 左半分。結果の記録。`lit` で明るくする行を指定する。 */
export function Records({
  amount = 1,
  time,
  lit,
  frame = 0,
}: {
  amount?: number;
  time: number;
  lit?: { at: number; lines: number[] }[];
  frame?: number;
}) {
  return (
    <Appear x={100} y={0} amount={amount}>
      <text y={290} fontSize={30} fill={colors.ink}>
        バッチの結果 (1 行が 1 件)
      </text>
      <CodePane lines={records} x={0} y={320} width={860} fontSize={40} time={time} lit={lit} />
      <rect
        x={-6}
        y={314}
        width={872}
        height={372}
        rx={16}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}
