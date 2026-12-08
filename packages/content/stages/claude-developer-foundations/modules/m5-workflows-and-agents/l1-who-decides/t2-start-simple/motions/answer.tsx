// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 「正確さが足りているので、単純な作りを選びます。」上の札をピンクの枠で囲む。
// 2 「3 つの作りは、待ち時間と費用だけ増えるので、B は違います。」B に赤の✕。
// 3 「中の動きを見ないまま複雑にしても、効果は確かめられないので、C は違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView, choiceItems } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.8, 4.2, 5.0]);
  return (
    <Stage>
      <CaseView frame={progress(at(1), 0.3, 0.4)} />
      <Choices
        items={choiceItems}
        answer={progress(at(0), 0, 0.4)}
        rejectB={progress(at(2), 1.2, 0.3)}
        rejectC={progress(at(3), 1.4, 0.3)}
      />
    </Stage>
  );
}
