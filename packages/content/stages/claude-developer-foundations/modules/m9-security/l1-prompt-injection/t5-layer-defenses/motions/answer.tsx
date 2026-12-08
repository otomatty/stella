// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の ○。
// 1 「出口の許可リストが、許可していない宛先への送信を止めます。」A・C を薄くする。
// 2 「A は、入口はすでにすり抜けたので、ここでは働きません。」A に赤の ✕。
// 3 「C は、外の文章をデータとして扱う守りで、送信そのものは止めません。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case-view";
import { choices, CORRECT, QUESTION } from "./lib/quiz-data";
import { progress, Stage, useBeats } from "./lib/shared";
import { Choices, Question } from "./lib/ui";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 5.0, 3.8, 5.4]);
  return (
    <Stage>
      <CaseView />
      <Question lines={QUESTION} />
      <Choices
        items={choices}
        correct={CORRECT}
        answer={progress(at(0))}
        rejects={[progress(at(2), 0.8, 0.3), 0, progress(at(3), 0.8, 0.3)]}
        dims={[
          progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3)),
          0,
          progress(at(1), 0, 0.4) * (1 - progress(at(3), 0, 0.3)),
        ]}
      />
    </Stage>
  );
}
