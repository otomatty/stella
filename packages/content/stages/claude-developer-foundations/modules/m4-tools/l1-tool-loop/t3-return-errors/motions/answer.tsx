// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 「失敗しても、tool_result を、同じ id で返します。」いまのアプリの処理の札をピンクの枠で囲む。
// 2 「結果を返さないと、Claude は失敗が分からないので、B は違います。」B に赤の✕。
// 3 「通常の結果では、Claude が失敗に気づけないので、C は違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView, choiceItems } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.6, 3.2, 3.8]);
  return (
    <Stage>
      <CaseView frame={progress(at(1), 0.3, 0.4)} />
      <Choices
        items={choiceItems}
        answer={progress(at(0), 0, 0.4)}
        rejectB={progress(at(2), 1.0, 0.3)}
        rejectC={progress(at(3), 1.0, 0.3)}
      />
    </Stage>
  );
}
