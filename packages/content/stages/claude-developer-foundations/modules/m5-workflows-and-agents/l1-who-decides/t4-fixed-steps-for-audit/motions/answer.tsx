// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは B です。」B に緑の○。
// 1 「コードが順番を決め、各段の入力と結果を残すので、あとから説明できます。」下の札をピンクの枠で囲む。
// 2 「指示や報告だけでは、実際の順番を保証できないので、A は違います。」A に赤の✕。
// 3 「時刻の記録だけでは、何を使ったか分からないので、C は違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView, choiceItems } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 5.4, 4.6, 4.4]);
  return (
    <Stage>
      <CaseView frame={progress(at(1), 0.3, 0.4)} />
      <Choices
        items={choiceItems}
        correct={1}
        answer={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 1.2, 0.3), 0, progress(at(3), 1.2, 0.3)]}
      />
    </Stage>
  );
}
