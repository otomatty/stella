// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の○。
// 1 「してほしい文章の形を、そのまま頼んでいるからです。」A に「形を指定」の札。
// 2 「B は、行を分けるだけで、文章の形になりません。」B に赤の✕と「断片のまま」の札。
// 3 「C は、見出しを足すだけで、文章の形になりません。」C に赤の✕と「文章にならない」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Stage, progress, useBeats } from "./lib/kit";
import { QuizBoard } from "./lib/quiz-board";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.2, 3.4, 3.4]);
  return (
    <Stage>
      <QuizBoard
        marks={[progress(at(0), 0, 0.4), progress(at(2), 0.2, 0.3), progress(at(3), 0.2, 0.3)]}
        tags={["形を指定", "断片のまま", "文章にならない"]}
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
