// 文と動きの対応 (問題)
// 0 「返品の返事が、店員向けの画面に出ません。」 コード 1 行と、画面 (✕) が出る。
// 1 「応答の content は、thinking、text の順です。」 2 つのブロックが出る。
// 2 「最も適切な直し方は、どれでしょうか。」 選択肢 A〜C が順に出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Diagram, useBeatProgress, useSeconds } from "./lib/parts";
import { CODE_LINE, Choices, QuizLeft } from "./lib/quiz";

export default function Quiz({ beats }: MotionProps) {
  const time = useSeconds();
  const progress = useBeatProgress(beats);
  return (
    <Diagram>
      <g opacity={progress(0)}>
        <CodePane lines={[CODE_LINE]} x={40} y={270} width={940} time={time} />
      </g>
      <QuizLeft cards={progress(1)} />
      <Choices amounts={[0, 1, 2].map((i) => progress(2, 0.4, i * 0.5))} />
    </Diagram>
  );
}
