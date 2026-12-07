// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の○。
// 1 「番号が重なったのが原因なので、番号を付ける所を直します。」A を強調。
// 2 「B は、表示を遅らせるだけで、原因が残ります。」B に赤の✕。
// 3 「C は、回答を選ぶ機能を失うので、違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, OPTIONS, Question } from "./lib/case";
import { OptionList } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 4.4, 3.6, 3.8]);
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
        right={[progress(at(0), 0, 0.3), 0, 0]}
        wrong={[0, progress(at(2), 0.2, 0.3), progress(at(3), 0.2, 0.3)]}
        dim={[0, progress(at(2), 0.3, 0.4), progress(at(3), 0.3, 0.4)]}
      />
    </Stage>
  );
}
