// 文と動きの対応 (左に親の会話とサブエージェント、右に選択肢)
// 0 「答えは A です。」A に緑の○。
// 1 「サブエージェントは、親の会話を受け取りません。」会話の札をピンクの枠で囲み、灰色の矢印に赤い ✕ が付く。
// 2 「B は、親の会話が渡らないことが原因なので違います。」B に ✕。
// 3 「C は、親の system を受け取らないので違います。」C に ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.4, 3.6, 3.4]);
  return (
    <Stage>
      <CaseView frame={progress(at(1), 0, 0.3)} block={progress(at(1), 0.3, 0.5)} />
      <Choices
        answer={progress(at(0))}
        rejectB={progress(at(2), 1.2, 0.3)}
        rejectC={progress(at(3), 1.2, 0.3)}
      />
    </Stage>
  );
}
