// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは C です。」C に緑の○。
// 1 「プロキシが付け足せば、エージェントはキーを見ません。」いまの設定の行をピンクの枠で囲む。
// 2 「A は、キーがエージェントから見えたままなので違います。」A に赤の✕。
// 3 「B は、キーをエージェントの環境に置くので違います。」B に赤の✕。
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
        reject={[progress(at(2), 0.3, 0.4), progress(at(3), 0.3, 0.4), 0]}
      />
    </Stage>
  );
}
