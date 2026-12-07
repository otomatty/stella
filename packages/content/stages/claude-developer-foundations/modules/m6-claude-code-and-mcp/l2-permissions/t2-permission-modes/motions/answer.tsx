// 文と動きの対応 (quiz の続き)
// 0 「答えは B です。」B に緑の ○。
// 1 「dontAsk は、事前に許した操作だけを動かし、残りを拒否します。」「それ以外 止めたい」の行をピンクの枠で囲む。
// 2 「default は、操作のたびに確認が出るので、A は違います。」A に赤の ✕。
// 3 「plan は、編集せずに計画を出すモードなので、C は違います。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CiCard } from "./lib/ci-card";
import { Choices } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { ITEMS } from "./lib/quiz-items";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [0.9, 3.6, 3.2, 3.2]);
  return (
    <Stage>
      <CiCard focus={progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.3))} />
      <Choices
        items={ITEMS}
        answerIndex={1}
        answer={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0.5, 0.4), 0, progress(at(3), 0.5, 0.4)]}
      />
    </Stage>
  );
}
