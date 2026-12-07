// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の ○。
// 1 「Skill の本文は、使うときだけ読み込まれます。」B に「使うときだけ」の札。A・C を薄くする。
// 2 「A は、毎回の作業で読み込まれるので、違います。」A に赤の ✕と「毎回読み込まれる」の札。
// 3 「C は、貼る手間が残るので、違います。」C に赤の ✕と「貼る手間が残る」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES } from "./lib/choices";
import { QuizChoices, QuizHeading } from "./lib/quiz";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 3.0, 3.2, 2.8]);
  return (
    <Stage>
      <QuizHeading text="返品の点検の手順を置く場所は？" />
      <QuizChoices
        items={CHOICES}
        mark={[progress(at(2), 0.1, 0.3), progress(at(0), 0, 0.4), progress(at(3), 0.1, 0.3)]}
        tagText={["毎回読み込まれる", "使うときだけ", "貼る手間が残る"]}
        tags={[progress(at(2), 0.3, 0.4), progress(at(1), 0.2, 0.4), progress(at(3), 0.3, 0.4)]}
        dim={[
          progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3)),
          0,
          progress(at(1), 0, 0.4) * (1 - progress(at(3), 0, 0.3)),
        ]}
      />
    </Stage>
  );
}
