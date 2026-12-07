// 文と動きの対応 (左に状況、右に選択肢)
// 0 「注文サポートで、返品の相談は、注文の確認、規約の検索、返信の順に処理します。」順番の札が出る。
// 1 「この順番は、コードに書かれていて、各段でツールを使います。」「各段で、ツールを使う」の札が出る。
// 2 「この作りを表すものとして、最も適切なのは、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView, choiceItems } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [6.4, 4.6, 3.6]);
  return (
    <Stage>
      <CaseView slip={progress(at(0), 0.2, 0.45)} note={progress(at(1), 0, 0.45)} />
      <Choices items={choiceItems} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
