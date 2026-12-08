// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の ○。
// 1 「disallowedTools に書いたツールは、Claude から見えなくなります。」B 以外を薄くする。
// 2 「A は、Write の呼び出しを確認なしで通す設定なので、違います。」A に赤の ✕。
// 3 「C は、確認を外すモードなので、Write も通ります。」C に赤の ✕。
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseView } from "./lib/case-view";
import { choices, CORRECT, QUESTION } from "./lib/quiz-data";
import { progress, Stage, useBeats } from "./lib/shared";
import { Choices, Question } from "./lib/ui";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 4.0, 4.4, 3.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <CaseView time={frame / fps} stage={[1, 1, 1]} />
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
