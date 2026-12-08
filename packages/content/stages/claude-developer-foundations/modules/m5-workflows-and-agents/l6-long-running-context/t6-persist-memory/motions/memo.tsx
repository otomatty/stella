// 文と動きの対応 (メモに 3 つの行が増える)
// 0 「次の会話が、続きから始められるようにします。」上に紫の「次の会話が読むメモ」。
// 1 「まず、済んだ範囲を書きます。」「済んだ範囲 / 資料 1〜20」の行。
// 2 「次に、これからやることを書きます。」「次にやること / 資料 21 から」の行。
// 3 「セッションの終わりに、このメモを更新します。」「更新するとき / セッションの終わり」の行。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Blk, colors, progress, Stage, useBeats } from "./lib/kit";

const ROWS = [
  { label: "済んだ範囲", value: "資料 1〜20", mono: false },
  { label: "次にやること", value: "資料 21 から", mono: false },
  { label: "更新するとき", value: "セッションの終わり", mono: false },
];

export default function Memo({ beats }: MotionProps) {
  const at = useBeats(beats);
  const head = progress(at(0), 0, 0.5);
  return (
    <Stage>
      <Blk
        x={260}
        y={170}
        w={1400}
        h={100}
        lines={["次の会話が読むメモ"]}
        fill={colors.violet}
        ink="white"
        amount={head}
      />
      {ROWS.map((r, i) => {
        const a = progress(at(i + 1), 0, 0.5);
        return (
          <g key={r.label}>
            <Blk x={260} y={320 + i * 150} w={520} h={110} lines={[r.label]} amount={a} />
            <Blk
              x={800}
              y={320 + i * 150}
              w={860}
              h={110}
              lines={[r.value]}
              fill={colors.soft}
              mono={r.mono}
              amount={a}
            />
          </g>
        );
      })}
    </Stage>
  );
}
