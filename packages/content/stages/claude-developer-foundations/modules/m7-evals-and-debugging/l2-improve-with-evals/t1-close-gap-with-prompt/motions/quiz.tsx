// 文と動きの対応 (左に S12 の記録 3 枚、右に選択肢 3 枚)
// 0 「S12 は、配送先の変更に「変更しました」と答えました。」回答の札が出る。
// 1 「規約では、配送先を変えられるのは発送前だけです。」規約の札が出る。
// 2 「指示には、配送先の変更を案内する、とだけあります。」指示の札が出る。
// 3 「最も直接に直せる変更は、どれでしょうか。」選択肢 3 枚が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseRecord, Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <CaseRecord
        amounts={[progress(at(0), 0, 0.45), progress(at(1), 0, 0.45), progress(at(2), 0, 0.45)]}
      />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(3), i * 0.55, 0.4))} />
    </Stage>
  );
}
