// 文と動きの対応 (答え)
// 0 「答えは C です。」C に緑の ○。
// 1 「PreToolUse フックは、ツールの実行前に、決めた条件で止められます。」C に「実行前に止める」の札。A・B を薄くする。
// 2 「A は、CLAUDE.md が強制される設定ではないので、違います。」A に赤の ✕と「強制されない」の札。
// 3 「B は、実行のあとでは、もう消えているので、違います。」B に赤の ✕と「実行のあと」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES } from "./lib/choices";
import { QuizChoices, QuizHeading } from "./lib/quiz";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 4.0, 3.4, 3.4]);
  return (
    <Stage>
      <QuizHeading text="実行の前に、必ず止める置き場所は？" />
      <QuizChoices
        items={CHOICES}
        correct={2}
        mark={[progress(at(2), 0.1, 0.3), progress(at(3), 0.1, 0.3), progress(at(0), 0, 0.4)]}
        tagText={["強制されない", "実行のあと", "実行前に止める"]}
        tags={[progress(at(2), 0.3, 0.4), progress(at(3), 0.3, 0.4), progress(at(1), 0.2, 0.4)]}
        dim={[
          progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3)),
          progress(at(1), 0, 0.4) * (1 - progress(at(3), 0, 0.3)),
          0,
        ]}
      />
    </Stage>
  );
}
