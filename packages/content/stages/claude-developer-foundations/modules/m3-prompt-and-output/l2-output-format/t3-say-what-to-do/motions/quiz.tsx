// 文と動きの対応 (問題)
// 0 「配送の遅れの案内が、語句の断片で読み上げられました。」問いの文と状況の札が出る。
// 1 「現在の指示は、マークダウンを使わないという禁止だけです。」状況の札を保つ。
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
