// 文と動きの対応 (左に状況、右に選択肢)
// 0 「注文番号が見つからず、getOrderStatus が例外を投げ、処理が終わりました。」いまのアプリの処理の札が出る。
// 1 「Claude は、tool_use の結果を待ったままです。」Claude の状態の札が出る。
// 2 「最も適切な対応は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView, choiceItems } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.6, 1.8]);
  return (
    <Stage>
      <CaseView app={progress(at(0), 0, 0.45)} sheet={progress(at(1), 0, 0.45)} />
      <Choices items={choiceItems} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
