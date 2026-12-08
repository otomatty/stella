// 文と動きの対応 (問題)
// 0 「注文サポートの開発で、リクエストの形を確かめたい場面です。」左に場面の札。
// 1 「開く資料として、最も適切なのは、どれでしょうか。」上に問いの文。右に A・B・C。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, OPTIONS, Question } from "./lib/case";
import { OptionList } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.4]);
  return (
    <Stage>
      <CaseCard amount={progress(at(0), 0, 0.5)} />
      <Question amount={progress(at(1), 0, 0.4)} />
      <OptionList
        x={1480}
        y={520}
        w={780}
        rowH={170}
        size={32}
        items={OPTIONS}
        amounts={[0, 1, 2].map((i) => progress(at(1), 0.3 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
