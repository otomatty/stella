// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 「応答があるのは、succeeded の 2 件だけです。」1・4 行目を明るくする。
// 2 「残りの 3 件は、応答が作られていません。」2・3・5 行目を明るくし、枠をピンクにする。
// 3 「B は、expired しか見ていないので、違います。」B に赤の✕。
// 4 「C は、成功した行を選んでいるので、違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/quiz-kit";
import { choices, Records } from "./lib/quiz-parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [1.0, 4.0, 3.2, 3.4, 3.4]);
  return (
    <Stage>
      <Records
        time={time}
        lit={[
          { at: beats[1].start, lines: [0, 3] },
          { at: beats[2].start, lines: [1, 2, 4] },
        ]}
        frame={0}
      />
      <Choices
        choices={choices}
        correct={0}
        amounts={[1, 1, 1]}
        answer={progress(at(0))}
        rejects={[0, progress(at(3), 1.2, 0.3), progress(at(4), 1.2, 0.3)]}
      />
    </Stage>
  );
}
