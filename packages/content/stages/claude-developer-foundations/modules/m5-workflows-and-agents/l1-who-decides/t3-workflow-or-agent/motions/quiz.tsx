// 文と動きの対応 (左に状況、右に選択肢)
// 0 「返品の相談を調べて、手続きを進める仕事があります。」上の札が出る。
// 1 「依頼ごとに、調べる場所も、確認する書類の数も変わります。」下の札が出る。
// 2 「作りとして、最も適切なものは、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView, choiceItems } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 5.0, 3.4]);
  return (
    <Stage>
      <CaseView first={progress(at(0), 0.2, 0.45)} second={progress(at(1), 0.2, 0.45)} />
      <Choices items={choiceItems} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
