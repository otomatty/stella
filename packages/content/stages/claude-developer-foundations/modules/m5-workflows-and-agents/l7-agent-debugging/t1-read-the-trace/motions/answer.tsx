// 文と動きの対応 (左に記録、右に選択肢)
// 0 「答えは A です。」A に緑の ○。
// 1 「tool_result を先に並べ、テキストはそのあとに置きます。」テキストが tool_result のあとへ移り、API が緑の「次の応答へ」に変わる。
// 2 「B は、同じ形のまま送るので、同じ原因で失敗します。」B に ✕。
// 3 「C は、結果を一つの発言にまとめる決まりに反します。」C に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.6, 3.4, 3.6]);
  return (
    <Stage>
      <CaseView fixedOrder={progress(at(1), 0.5, 0.6)} />
      <Choices
        answer={progress(at(0))}
        rejectB={progress(at(2), 1.2, 0.3)}
        rejectC={progress(at(3), 1.2, 0.3)}
      />
    </Stage>
  );
}
