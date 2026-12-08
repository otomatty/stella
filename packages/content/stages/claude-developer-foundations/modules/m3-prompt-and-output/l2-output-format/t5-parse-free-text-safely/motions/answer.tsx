// 文と動きの対応 (答え)
// 0 「答えは C です。」C に緑の○。
// 1 「どちらが担当か決められないので、転送を保留します。」C に「保留して作り直す」の札。
// 2 「A は、先頭を担当と決めつけるので、違います。」A に赤の✕と「推測で選ぶ」の札。
// 3 「B は、末尾を担当と決めつけるので、違います。」B に赤の✕と「推測で選ぶ」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Stage, progress, useBeats } from "./lib/kit";
import { QuizBoard } from "./lib/quiz-board";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.4, 3, 3]);
  return (
    <Stage>
      <QuizBoard
        marks={[progress(at(2), 0.2, 0.3), progress(at(3), 0.2, 0.3), progress(at(0), 0, 0.4)]}
        tags={["推測で選ぶ", "推測で選ぶ", "保留して作り直す"]}
        tagAmounts={[
          progress(at(2), 0.5, 0.4),
          progress(at(3), 0.5, 0.4),
          progress(at(1), 0.3, 0.4),
        ]}
        dim={[progress(at(1), 0, 0.4), progress(at(1), 0, 0.4), 0]}
      />
    </Stage>
  );
}
