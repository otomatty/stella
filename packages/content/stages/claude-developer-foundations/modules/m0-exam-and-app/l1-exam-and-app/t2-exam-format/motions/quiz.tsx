// 文と動きの対応 (問題)
// 0 「合格で、スケールスコアは 735 でした。」左に場面の札。
// 1 「分野ごとの正答率は、評価が 60%、ツールが 80% です。」(札の続きが見える)
// 2 「結果の使い方として、最も適切なのは、どれでしょうか。」上に問いの文。右に A・B・C。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, OPTIONS, Question } from "./lib/case";
import { OptionList } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 4.0, 3.4]);
  return (
    <Stage>
      <CaseCard amount={progress(at(0), 0, 0.5)} />
      <Question amount={progress(at(2), 0, 0.4)} />
      <OptionList
        x={1480}
        y={520}
        w={780}
        rowH={170}
        size={32}
        items={OPTIONS}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.3 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
