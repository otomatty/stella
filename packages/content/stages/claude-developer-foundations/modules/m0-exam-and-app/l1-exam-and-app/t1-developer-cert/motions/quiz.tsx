// 文と動きの対応 (問題)
// 0 「注文サポートの開発を担当する人がいます。」左に場面の札。
// 1 「この人が受ける資格は、どれでしょうか。」上に問いの文。右に A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, NAMES, OptionList, Question } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 2.8]);
  return (
    <Stage>
      <CaseCard amount={progress(at(0), 0, 0.5)} />
      <Question amount={progress(at(1), 0, 0.4)} />
      <OptionList
        x={1480}
        y={520}
        w={760}
        rowH={170}
        items={NAMES}
        amounts={[0, 1, 2].map((i) => progress(at(1), 0.3 + i * 0.5, 0.4))}
      />
    </Stage>
  );
}
