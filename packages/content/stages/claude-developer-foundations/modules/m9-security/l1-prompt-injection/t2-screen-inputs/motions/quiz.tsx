// 文と動きの対応 (問題)
// 0 「注文サポートでは、入力を小さいモデルでふるい分けてから、本処理に渡します。」左の流れの図が出る。
// 1 「判定の記録が三つ残っています。」(選択肢が出る前の間)
// 2 「本処理に渡してよい入力は、どれでしょうか。」問いの文と A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case-view";
import { choices, QUESTION } from "./lib/quiz-data";
import { progress, Stage, useBeats } from "./lib/shared";
import { Choices, Question } from "./lib/ui";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.6, 2.4, 3.0]);
  return (
    <Stage>
      <CaseView amount={progress(at(0), 0, 0.5)} />
      <Question lines={QUESTION} amount={progress(at(2), 0, 0.4)} />
      <Choices
        items={choices}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.8 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
