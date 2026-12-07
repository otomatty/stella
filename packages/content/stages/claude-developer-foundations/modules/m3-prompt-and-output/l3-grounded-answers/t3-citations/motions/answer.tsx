// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 A に緑の○。
// 1 コードの 2 行目 (document_index) を明るくしてピンクの枠で囲む。
// 2 B に赤の✕。
// 3 C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { QuizBoard } from "./lib/kit";
import { quiz, quizExtra } from "./lib/quiz-data";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [0.9, 3.0, 2.6, 3.0]);
  return (
    <Stage>
      <QuizBoard
        data={quiz}
        extra={quizExtra}
        time={time}
        ringAt={beats[1].start}
        ring={progress(at(1), 0.3, 0.4)}
        answerAmount={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(2), 0.3, 0.4), progress(at(3), 0.3, 0.4)]}
      />
    </Stage>
  );
}
