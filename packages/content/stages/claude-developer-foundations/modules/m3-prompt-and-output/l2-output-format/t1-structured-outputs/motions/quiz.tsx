// 文と動きの対応 (問題)
// 0 「JSON で答えるよう頼んでいますが、項目が欠けた応答が混ざります。」問いの文と状況の札が出る。
// 1 「注文番号と用件を、毎回そろえて受け取りたい場面です。」状況の札を保つ。
// 2 「最も適切な直し方は、どれでしょうか。」A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Stage, progress, useBeats } from "./lib/kit";
import { QuizBoard } from "./lib/quiz-board";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3, 2]);
  return (
    <Stage>
      <QuizBoard
        head={progress(at(0), 0, 0.4)}
        caseAmount={progress(at(0), 0.3, 0.4)}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.1 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
