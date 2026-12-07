// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 「キーは、画面のコードではなく、サーバーに置きます。」コードの 2 行目 (キー) をピンクの枠で囲む。
// 2 「B は、入れ替えても、画面のコードにキーが残るので違います。」B に赤の✕。
// 3 「C は、分けて書いても、画面のコードは読めるので違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, QuizChoices, QuizLeft, Stage, useBeats, useSeconds } from "./lib/kit";
import { quiz } from "./lib/quiz-data";

export default function Answer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [1.0, 3.2, 3.0, 3.0]);
  return (
    <Stage>
      <QuizLeft quiz={quiz} time={time} frame={progress(at(1), 0.3, 0.4)} />
      <QuizChoices
        quiz={quiz}
        answer={progress(at(0), 0, 0.4)}
        reject={[0, progress(at(2), 0.3, 0.4), progress(at(3), 0.3, 0.4)]}
      />
    </Stage>
  );
}
