// 文と動きの対応 (左に状況、右に選択肢)
// 0 「注文サポートの応答の stop_reason が、tool_use でした。」応答の札が出る。
// 1 「アプリは、応答の content を、そのまま画面に出しています。」いまのアプリの処理の札が出る。
// 2 「最も適切な対応は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView, choiceItems } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.6, 1.8]);
  return (
    <Stage>
      <CaseView sheet={progress(at(0), 0, 0.45)} app={progress(at(1), 0, 0.45)} />
      <Choices items={choiceItems} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
