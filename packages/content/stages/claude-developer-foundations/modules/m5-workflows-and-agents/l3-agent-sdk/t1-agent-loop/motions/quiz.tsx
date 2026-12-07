// 文と動きの対応 (左に ResultMessage と画面、右に選択肢)
// 0 「注文の調査で、画面に何も出ないまま、処理が終わりました。」空の「調査の画面」が出る。
// 1 「届いた ResultMessage の subtype は、error_max_turns でした。」ResultMessage の札が出る。
// 2 「最も適切な対応は、どれでしょうか。」選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case";
import { Choices } from "./lib/choices";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.8, 2.0]);
  return (
    <Stage>
      <CaseView screen={progress(at(0), 0, 0.4)} card={progress(at(1), 0, 0.4)} />
      <Choices amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.5, 0.4))} />
    </Stage>
  );
}
