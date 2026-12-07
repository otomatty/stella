// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の○。
// 1 「上限に届いた応答は、読む前に気づいて送り直せます。」A に「先に確認」の札。
// 2 「B は、欠けた応答を空として進めてしまうので、違います。」B に赤の✕と「欠けを隠す」の札。
// 3 「C は、欠けた中身を推測で補ってしまうので、違います。」C に赤の✕と「推測で補う」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Stage, progress, useBeats } from "./lib/kit";
import { QuizBoard } from "./lib/quiz-board";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.2, 3.4, 3.4]);
  return (
    <Stage>
      <QuizBoard
        marks={[progress(at(0), 0, 0.4), progress(at(2), 0.2, 0.3), progress(at(3), 0.2, 0.3)]}
        tags={["先に確認", "欠けを隠す", "推測で補う"]}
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
