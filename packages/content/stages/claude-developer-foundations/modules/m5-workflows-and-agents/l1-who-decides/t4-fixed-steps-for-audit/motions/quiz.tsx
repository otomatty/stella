// 文と動きの対応 (左に状況、右に選択肢)
// 0 「書店の返品の受け入れは、検品、在庫登録、返金の順に処理します。」上の札 (規程の順番) が出る。
// 1 「監査では、規程の順に進み、検品済みの本だけを登録したと、説明する必要があります。」下の札が出る。
// 2 「どの設計が、最も適切でしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView, choiceItems } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [5.0, 6.4, 2.6]);
  return (
    <Stage>
      <CaseView first={progress(at(0), 0.2, 0.45)} second={progress(at(1), 0.2, 0.45)} />
      <Choices items={choiceItems} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
