// 文と動きの対応 (問題)
// 0 「注文サポートで、ほかの人の注文の回答が表示されました。」場面の札 (1 行目)。
// 1 「問い合わせの番号に受付日を使い、同じ日の番号が重なっていました。」場面の札 (2〜3 行目)。
// 2 「どこを直すのが、最も適切でしょうか。」上に問いの文。右に A・B・C。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, OPTIONS, Question } from "./lib/case";
import { OptionList } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 5.0, 3.0]);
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
