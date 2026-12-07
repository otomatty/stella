// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の ○。
// 1 「外の文章は、tool_result の中に、出どころと一緒に JSON にして入れます。」B 以外を薄くする。
// 2 「A は、system に外の文章を入れるので違います。」A に赤の ✕。
// 3 「C は、書き足しても、本文は user の文のままなので違います。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case-view";
import { choices, CORRECT, QUESTION } from "./lib/quiz-data";
import { progress, Stage, useBeats } from "./lib/shared";
import { Choices, Question } from "./lib/ui";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 4.0, 3.4, 3.8]);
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
