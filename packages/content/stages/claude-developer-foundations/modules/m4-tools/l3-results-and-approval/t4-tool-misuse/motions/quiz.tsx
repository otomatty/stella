// 文と動きの対応 (左に状況、右に選択肢)
// 0 「…」 状況の 1 枚目の札。1 「…」 2 枚目の札。2 問いの文。選択肢が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView, choiceItems } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.6, 1.8]);
  return (
    <Stage>
      <CaseView sheet={progress(at(1), 0, 0.45)} />
      <Choices items={choiceItems} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
