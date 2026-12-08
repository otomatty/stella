// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の○。
// 1 「台帳と照らせば、決まりに合わない値を止められます。」A に「照合して止める」の札。
// 2 「B は、お客様の意図を確かめず、値を書き換えてしまいます。」B に赤の✕と「勝手に直す」の札。
// 3 「C は、個数の上限をスキーマに書けないので、違います。」C に赤の✕と「指定できない」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Stage, progress, useBeats } from "./lib/kit";
import { QuizBoard } from "./lib/quiz-board";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.2, 3.4, 3.4]);
  return (
    <Stage>
      <QuizBoard
        marks={[progress(at(0), 0, 0.4), progress(at(2), 0.2, 0.3), progress(at(3), 0.2, 0.3)]}
        tags={["照合して止める", "勝手に直す", "指定できない"]}
        tagAmounts={[
          progress(at(1), 0.3, 0.4),
          progress(at(2), 0.5, 0.4),
          progress(at(3), 0.5, 0.4),
        ]}
        dim={[0, progress(at(1), 0, 0.4), progress(at(1), 0, 0.4)]}
      />
    </Stage>
  );
}
