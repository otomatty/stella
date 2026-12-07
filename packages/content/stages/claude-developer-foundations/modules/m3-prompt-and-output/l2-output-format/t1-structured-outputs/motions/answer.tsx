// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の○。
// 1 「output_config.format にスキーマを渡せば、形が決まります。」A に「形が決まる」の札。
// 2 「B は、指示を足すだけなので、形は保証されません。」B に赤の✕と「形は不定」の札。
// 3 「C は、止める文字列を決める設定で、形は決まりません。」C に赤の✕と「別の設定」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Stage, progress, useBeats } from "./lib/kit";
import { QuizBoard } from "./lib/quiz-board";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3, 3, 3.2]);
  return (
    <Stage>
      <QuizBoard
        marks={[progress(at(0), 0, 0.4), progress(at(2), 0.2, 0.3), progress(at(3), 0.2, 0.3)]}
        tags={["形が決まる", "形は不定", "別の設定"]}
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
