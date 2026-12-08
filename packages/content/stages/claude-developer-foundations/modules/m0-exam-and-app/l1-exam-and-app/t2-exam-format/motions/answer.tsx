// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の○。
// 1 「合否はスケールスコアで決まり、正答率は復習に使います。」B を強調。
// 2 「A は、スケールスコアを正答率として読んでおり、違います。」A に赤の✕。
// 3 「C は、正答率では合否が決まらないので、違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, OPTIONS, Question } from "./lib/case";
import { OptionList } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 4.2, 4.0, 3.6]);
  return (
    <Stage>
      <CaseCard />
      <Question />
      <OptionList
        x={1480}
        y={520}
        w={780}
        rowH={170}
        size={32}
        items={OPTIONS}
        amounts={[1, 1, 1]}
        right={[0, progress(at(0), 0, 0.3), 0]}
        wrong={[progress(at(2), 0.2, 0.3), 0, progress(at(3), 0.2, 0.3)]}
        dim={[progress(at(2), 0.3, 0.4), 0, progress(at(3), 0.3, 0.4)]}
      />
    </Stage>
  );
}
