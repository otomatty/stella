// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは B です。」B に緑の○。
// 1 「管理は Admin キー、Claude の呼び出しは別のキーです。」状況の枠をピンクの枠で囲む。
// 2 「A は、要約のサーバーに、組織を管理できる力まで渡します。」A に赤の ✕。
// 3 「C は、Admin キーでは Claude を呼べないので違います。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, QuizChoices, QuizLeft, Stage, useBeats, useSeconds } from "./lib/kit";
import { quiz } from "./lib/quiz-data";

export default function Answer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [1.0, 3.6, 3.0, 3.0]);
  return (
    <Stage>
      <QuizLeft quiz={quiz} time={time} frame={progress(at(1), 0.3, 0.4)} />
      <QuizChoices
        quiz={quiz}
        answer={progress(at(0), 0, 0.4)}
        reject={[progress(at(2), 0.3, 0.4), 0, progress(at(3), 0.3, 0.4)]}
      />
    </Stage>
  );
}
