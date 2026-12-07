// 文と動きの対応 (左に評価の結果、右に選択肢)
// 0 「返品の質問を評価のセットで確かめました。」上の札 (1 回の呼び出し) が出る。
// 1 「1 回の呼び出しで、必要な正確さを満たしました。」上の札をピンクの枠で囲む。
// 2 「3 つの Claude の作りは、正確さが同じで、待ち時間と費用が増えました。」下の札が出る。
// 3 「どちらの作りを選ぶのが、最も適切でしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView, choiceItems } from "./lib/case";
import { pulseOf } from "./lib/pulse";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.6, 5.2, 3.6]);
  return (
    <Stage>
      <CaseView
        first={progress(at(0), 0.2, 0.45)}
        frame={pulseOf(at, 1)}
        second={progress(at(2), 0.2, 0.45)}
      />
      <Choices items={choiceItems} amounts={[0, 1, 2].map((i) => progress(at(3), i * 0.5, 0.4))} />
    </Stage>
  );
}
