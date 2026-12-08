// 文と動きの対応 (答え)
// 0 「答えは C です。」C に緑の ○。
// 1 「問題なしと判定された入力だけが、本処理に進みます。」C 以外を薄くする。
// 2 「A は、問題ありなので、渡しません。」A に赤の ✕。
// 3 「B は、拒否された呼び出しなので、問題ありとして扱います。」B に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case-view";
import { choices, CORRECT, QUESTION } from "./lib/quiz-data";
import { progress, Stage, useBeats } from "./lib/shared";
import { Choices, Question } from "./lib/ui";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.6, 2.8, 4.0]);
  return (
    <Stage>
      <CaseView />
      <Question lines={QUESTION} />
      <Choices
        items={choices}
        correct={CORRECT}
        answer={progress(at(0))}
        rejects={[progress(at(2), 0.8, 0.3), progress(at(3), 0.8, 0.3), 0]}
        dims={[
          progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3)),
          progress(at(1), 0, 0.4) * (1 - progress(at(3), 0, 0.3)),
          0,
        ]}
      />
    </Stage>
  );
}
